import { Request, Response } from 'express';
import { AppDataSource } from '../migrations/data-source';
import { Application, ApplicationRole } from '../entities/Application';
import { Applicant } from '../entities/Applicant';
import { Course } from '../entities/Course';
import { Skill } from '../entities/Skill';
import { ApplicationSkill } from '../entities/ApplicationSkill';

export class ApplicationController {
  private appRepo      = AppDataSource.getRepository(Application);
  private applRepo     = AppDataSource.getRepository(Applicant);
  private courseRepo   = AppDataSource.getRepository(Course);
  private skillRepo    = AppDataSource.getRepository(Skill);
  private appSkillRepo = AppDataSource.getRepository(ApplicationSkill);

  // GET /applications
  async all(_req: Request, res: Response) {
    const apps = await this.appRepo.find({
      relations: ['applicant', 'course', 'skills', 'skills.skill'],
    });
    return res.json(apps);
  }

  // GET /applications/:id
  async one(req: Request, res: Response) {
    const id = Number(req.params.id);
    const app = await this.appRepo.findOne({
      where: { id },
      relations: ['applicant', 'course', 'skills', 'skills.skill'],
    });
    if (!app) {
      return res.status(404).json({ message: 'Application not found' });
    }
    return res.json(app);
  }

  // GET /applications/filter
  // Query parameters: lecturerId (required), name, course, availability, skills, sortBy
  async filter(req: Request, res: Response) {
    try {
      const lecturerId    = Number(req.query.lecturerId);
      const name          = (req.query.name as string) || '';
      const courseCode    = (req.query.course as string) || '';
      const availability  = (req.query.availability as string) || '';
      const skillsTerm    = (req.query.skills as string) || '';
      const sortBy        = (req.query.sortBy as string) || '';

      if (!lecturerId || !Number.isInteger(lecturerId) || lecturerId <= 0) {
        return res.status(400).json({ message: 'Valid lecturerId is required' });
      }

      // 1) Find all courses taught by this lecturer
      const lecturerCourses = await AppDataSource.getRepository('LecturerCourse').find({
        where: { lecturer: { id: lecturerId } },
        relations: ['course'],
      });
      const taughtCourseIds = lecturerCourses.map((lc: any) => lc.course.id);
      if (taughtCourseIds.length === 0) {
        return res.json([]);
      }

      // 2) Build QueryBuilder with joins + filters
      const qb = this.appRepo
        .createQueryBuilder('application')
        .leftJoinAndSelect('application.applicant', 'applicant')
        .leftJoinAndSelect('application.course', 'course')
        .leftJoinAndSelect('application.skills', 'appSkills')
        .leftJoinAndSelect('appSkills.skill', 'skill')
        .where('application.courseId IN (:...taughtCourseIds)', { taughtCourseIds });

      if (name.trim()) {
        qb.andWhere(
          `CONCAT(applicant.firstName, ' ', applicant.lastName) ILIKE :name`,
          { name: `%${name.trim()}%` }
        );
      }

      if (courseCode.trim()) {
        qb.andWhere('course.code ILIKE :courseCode', {
          courseCode: `%${courseCode.trim()}%`,
        });
      }

      if (availability.trim()) {
        qb.andWhere('application.availability ILIKE :availability', {
          availability: `%${availability.trim()}%`,
        });
      }

      if (skillsTerm.trim()) {
        qb.andWhere((qb) => {
          const sub = qb
            .subQuery()
            .select('appSkill.applicationId')
            .from(ApplicationSkill, 'appSkill')
            .innerJoin(Skill, 's', 's.id = appSkill.skillId')
            .where('s.name ILIKE :skillsTerm')
            .getQuery();
          return 'application.id IN ' + sub;
        })
        .setParameter('skillsTerm', `%${skillsTerm.trim()}%`);
      }

      if (sortBy === 'course') {
        qb.orderBy('course.code', 'ASC');
      } else if (sortBy === 'availability') {
        qb.orderBy('application.availability', 'ASC');
      }

      const filteredApps = await qb.getMany();

      // 3) Map each result into the DTO shape expected by the front-end
      const result = filteredApps.map((a) => ({
        id: a.id,
        name: `${a.applicant.firstName} ${a.applicant.lastName}`,
        role:
          a.role === ApplicationRole.TUTOR
            ? 'Tutor'
            : 'Lab Assistant',
        course: a.course.code,
        availability: a.availability,
        skills: a.skills.map((as) => as.skill.name).join(', '),
        credentials: a.academicCreds,
      }));

      return res.json(result);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error filtering applications', error });
    }
  }

  // POST /applications
  async save(req: Request, res: Response) {
    const {
      applicantId,
      courseId,
      role,
      availability,
      academicCreds,
      skillIds = [],
    } = req.body as {
      applicantId: number;
      courseId: number;
      role: ApplicationRole;
      availability: string;
      academicCreds: string;
      skillIds?: unknown;
    };

    // 1) Required-field check
    if (!applicantId || !courseId || !role || !availability || !academicCreds) {
      return res.status(400).json({ message: 'Required fields missing' });
    }

    // 2) Validate types & allowed values
    if (!Number.isInteger(applicantId) || applicantId <= 0) {
      return res.status(400).json({ message: 'Invalid applicantId' });
    }
    if (!Number.isInteger(courseId) || courseId <= 0) {
      return res.status(400).json({ message: 'Invalid courseId' });
    }

    const allowedRoles = Object.values(ApplicationRole);
    if (!allowedRoles.includes(role)) {
      return res.status(400).json({ message: "Invalid role. Must be 'TUTOR' or 'LAB_ASSISTANT'." });
    }

    const allowedAvail = ['Full-time', 'Part-time'];
    if (!allowedAvail.includes(availability)) {
      return res.status(400).json({ message: "Invalid availability. Must be 'Full-time' or 'Part-time'." });
    }

    if (typeof academicCreds !== 'string' || academicCreds.trim().length === 0) {
      return res.status(400).json({ message: 'Academic credentials cannot be empty.' });
    }

    if (!Array.isArray(skillIds)) {
      return res.status(400).json({ message: 'skillIds must be an array of numbers.' });
    }
    for (const sid of skillIds as any[]) {
      if (!Number.isInteger(sid) || sid <= 0) {
        return res.status(400).json({ message: `Invalid skillId: ${sid}` });
      }
    }

    try {
      // 3) Ensure the applicant & course exist
      const [applicant, course] = await Promise.all([
        this.applRepo.findOne({ where: { id: applicantId } }),
        this.courseRepo.findOne({ where: { id: courseId } }),
      ]);
      if (!applicant || !course) {
        return res.status(404).json({ message: 'Applicant or Course not found' });
      }

      // 4) Prevent duplicate (applicantId, courseId, role)
      const duplicate = await this.appRepo.findOne({
        where: {
          applicant: { id: applicantId },
          course: { id: courseId },
          role,
        },
      });
      if (duplicate) {
        return res
          .status(409)
          .json({ message: 'You have already applied for this course/role combination' });
      }

      // 5) Create & save the new Application
      const application = this.appRepo.create({
        applicant,
        course,
        role,
        availability,
        academicCreds,
      });
      const saved = await this.appRepo.save(application);

      // 6) Link each skill
      if ((skillIds as number[]).length > 0) {
        const skillsFound = await this.skillRepo.findByIds(skillIds as number[]);
        const links = skillsFound.map((skill) =>
          this.appSkillRepo.create({ application: saved, skill })
        );
        await this.appSkillRepo.save(links);
      }

      // 7) Return the newly‐created application (with relations)
      const full = await this.appRepo.findOne({
        where: { id: saved.id },
        relations: ['applicant', 'course', 'skills', 'skills.skill'],
      });
      return res.status(201).json(full);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error creating application', error });
    }
  }

  // PUT /applications/:id
  async update(req: Request, res: Response) {
    const id = Number(req.params.id);
    const {
      role,
      availability,
      academicCreds,
      skillIds,
    } = req.body as {
      role?: ApplicationRole;
      availability?: string;
      academicCreds?: string;
      skillIds?: number[];
    };

    const application = await this.appRepo.findOne({
      where: { id },
      relations: ['applicant', 'course', 'skills'],
    });
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // 1) If role is changing, ensure no duplicate (applicantId, courseId, newRole)
    if (role !== undefined && role !== application.role) {
      const allowedRoles = Object.values(ApplicationRole);
      if (!allowedRoles.includes(role)) {
        return res.status(400).json({ message: "Invalid role. Must be 'TUTOR' or 'LAB_ASSISTANT'." });
      }
      const duplicate = await this.appRepo.findOne({
        where: {
          applicant: { id: application.applicant.id },
          course: { id: application.course.id },
          role,
        },
      });
      if (duplicate) {
        return res
          .status(409)
          .json({ message: 'Another application with that course/role already exists' });
      }
      application.role = role;
    }

    if (availability !== undefined) {
      const allowedAvail = ['Full-time', 'Part-time'];
      if (!allowedAvail.includes(availability)) {
        return res.status(400).json({ message: "Invalid availability. Must be 'Full-time' or 'Part-time'." });
      }
      application.availability = availability;
    }
    if (academicCreds !== undefined) {
      if (typeof academicCreds !== 'string' || academicCreds.trim().length === 0) {
        return res.status(400).json({ message: 'Academic credentials cannot be empty.' });
      }
      application.academicCreds = academicCreds;
    }

    try {
      // 2) Re-link skills if provided
      if (Array.isArray(skillIds)) {
        for (const sid of skillIds) {
          if (!Number.isInteger(sid) || sid <= 0) {
            return res.status(400).json({ message: `Invalid skillId: ${sid}` });
          }
        }
        await this.appSkillRepo.delete({ application: { id } });
        const skillsFound = await this.skillRepo.findByIds(skillIds);
        const links = skillsFound.map((skill) =>
          this.appSkillRepo.create({ application, skill })
        );
        await this.appSkillRepo.save(links);
      }

      // 3) Save the updated application
      await this.appRepo.save(application);

      // 4) Return the updated full object
      const full = await this.appRepo.findOne({
        where: { id },
        relations: ['applicant', 'course', 'skills', 'skills.skill'],
      });
      return res.json(full);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error updating application', error });
    }
  }

  // DELETE /applications/:id
  async remove(req: Request, res: Response) {
    const id = Number(req.params.id);
    const app = await this.appRepo.findOne({ where: { id } });
    if (!app) {
      return res.status(404).json({ message: 'Application not found' });
    }
    await this.appRepo.remove(app);
    return res.json({ message: 'Application removed successfully' });
  }

  // GET /applications/course/:courseId
  async courseApplications(req: Request, res: Response) {
    const courseId = Number(req.params.courseId);
    try {
      const apps = await this.appRepo.find({
        where: { course: { id: courseId } },
        relations: ['applicant', 'course', 'skills', 'skills.skill'],
      });
      return res.json(apps);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ message: 'Error fetching course applications', error });
    }
  }
}
