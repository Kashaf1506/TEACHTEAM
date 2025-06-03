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
      skillIds?: number[];
    };

    if (!applicantId || !courseId || !role || !availability || !academicCreds) {
      return res.status(400).json({ message: 'Required fields missing' });
    }

    try {
      // 1) validate foreign keys
      const [applicant, course] = await Promise.all([
        this.applRepo.findOne({ where: { id: applicantId } }),
        this.courseRepo.findOne({ where: { id: courseId } }),
      ]);
      if (!applicant || !course) {
        return res.status(404).json({ message: 'Applicant or Course not found' });
      }

      // 2) create & save Application
      const application = this.appRepo.create({
        applicant,
        course,
        role,
        availability,
        academicCreds,
      });
      const saved = await this.appRepo.save(application);

      // 3) link each skill
      if (skillIds.length) {
        // ensure skills exist
        const skills = await this.skillRepo.findByIds(skillIds);
        const links = skills.map((skill) =>
          this.appSkillRepo.create({ application: saved, skill })
        );
        await this.appSkillRepo.save(links);
      }

      // 4) return full object
      const full = await this.appRepo.findOneOrFail({
        where: { id: saved.id },
        relations: ['applicant', 'course', 'skills', 'skills.skill'],
      });
      return res.status(201).json(full);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ message: 'Error creating application', error });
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
      relations: ['skills'],
    });
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    if (role !== undefined)        application.role = role;
    if (availability !== undefined) application.availability = availability;
    if (academicCreds !== undefined) application.academicCreds = academicCreds;

    try {
      // 1) re-link skills if provided
      if (Array.isArray(skillIds)) {
        await this.appSkillRepo.delete({ application: { id } });
        const skills = await this.skillRepo.findByIds(skillIds);
        const links = skills.map((skill) =>
          this.appSkillRepo.create({ application, skill })
        );
        await this.appSkillRepo.save(links);
      }

      // 2) save updated application
      await this.appRepo.save(application);

      // 3) return full object
      const full = await this.appRepo.findOneOrFail({
        where: { id },
        relations: ['applicant', 'course', 'skills', 'skills.skill'],
      });
      return res.json(full);
    } catch (error) {
      console.error(error);
      return res
        .status(500)
        .json({ message: 'Error updating application', error });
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

  // GET /applications/filter?applicantId=1&courseId=2
async filter(req: Request, res: Response) {
  const { applicantId, courseId } = req.query;

  const where: any = {};
  if (applicantId) where.applicant = { id: Number(applicantId) };
  if (courseId) where.course = { id: Number(courseId) };

  try {
    const filtered = await this.appRepo.find({
      where,
      relations: ['applicant', 'course', 'skills', 'skills.skill'],
    });
    return res.json(filtered);
  } catch (error) {
    console.error('❌ Filter error:', error);
    return res.status(500).json({
      message: 'Error filtering applications',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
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
