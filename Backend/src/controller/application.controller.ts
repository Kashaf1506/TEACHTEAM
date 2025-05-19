import { Request, Response } from "express";
import { AppDataSource } from "../migrations/data-source";
import { Application } from "../entities/Application";
import { Applicant } from "../entities/Applicant";
import { Course } from "../entities/Course";
import { Skill } from "../entities/Skill";
import { ApplicationSkill } from "../entities/ApplicationSkill";

export class ApplicationController {
  private applicationRepository = AppDataSource.getRepository(Application);
  private applicantRepository = AppDataSource.getRepository(Applicant);
  private courseRepository = AppDataSource.getRepository(Course);
  private skillRepository = AppDataSource.getRepository(Skill);
  private applicationSkillRepository = AppDataSource.getRepository(ApplicationSkill);

  async all(request: Request, response: Response) {
    const applications = await this.applicationRepository.find({
      relations: ["applicant", "course", "skills"],
    });
    return response.json(applications);
  }

  async one(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const application = await this.applicationRepository.findOne({
      where: { id },
      relations: ["applicant", "course", "skills"],
    });

    if (!application) {
      return response.status(404).json({ message: "Application not found" });
    }
    return response.json(application);
  }

  async save(request: Request, response: Response) {
    const { courseId, applicantId, role, availability, academicCreds, skillIds } = request.body;

    if (!courseId || !applicantId || !role || !availability || !academicCreds) {
      return response.status(400).json({ message: "Required fields are missing" });
    }

    try {
      const applicant = await this.applicantRepository.findOne({ where: { id: applicantId } });
      const course = await this.courseRepository.findOne({ where: { id: courseId } });

      if (!applicant || !course) {
        return response.status(404).json({ message: "Applicant or Course not found" });
      }

      const application = Object.assign(new Application(), {
        role,
        availability,
        academicCreds,
        appliedAt: new Date().toISOString(),
        applicant,
        course,
      });

      const savedApplication = await this.applicationRepository.save(application);

      // Add skills if provided
      if (skillIds && skillIds.length > 0) {
        const skills = await this.skillRepository.findByIds(skillIds);
        const applicationSkills = skills.map(skill => {
          return this.applicationSkillRepository.create({
            application: savedApplication,
            skill,
          });
        });

        await this.applicationSkillRepository.save(applicationSkills);
      }

      return response.status(201).json(savedApplication);
    } catch (error) {
      return response.status(400).json({ message: "Error creating application", error });
    }
  }

  async update(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const { role, availability, academicCreds, skillIds } = request.body;

    let applicationToUpdate = await this.applicationRepository.findOne({
      where: { id },
      relations: ["skills"],
    });

    if (!applicationToUpdate) {
      return response.status(404).json({ message: "Application not found" });
    }

    applicationToUpdate = Object.assign(applicationToUpdate, {
      role,
      availability,
      academicCreds,
    });

    try {
      const updatedApplication = await this.applicationRepository.save(applicationToUpdate);

      // Update skills if provided
      if (skillIds) {
        // Remove existing skills
        await this.applicationSkillRepository.delete({ application: { id } });

        // Add new skills
        if (skillIds.length > 0) {
          const skills = await this.skillRepository.findByIds(skillIds);
          const applicationSkills = skills.map(skill => {
            return this.applicationSkillRepository.create({
              application: updatedApplication,
              skill,
            });
          });

          await this.applicationSkillRepository.save(applicationSkills);
        }
      }

      return response.json(updatedApplication);
    } catch (error) {
      return response.status(400).json({ message: "Error updating application", error });
    }
  }

  async remove(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const applicationToRemove = await this.applicationRepository.findOne({
      where: { id },
    });

    if (!applicationToRemove) {
      return response.status(404).json({ message: "Application not found" });
    }

    await this.applicationRepository.remove(applicationToRemove);
    return response.json({ message: "Application removed successfully" });
  }

  async courseApplications(request: Request, response: Response) {
    const courseId = parseInt(request.params.courseId);
    
    try {
      const applications = await this.applicationRepository.find({
        where: { course: { id: courseId } },
        relations: ["applicant", "skills"],
      });
      
      return response.json(applications);
    } catch (error) {
      return response.status(500).json({ message: "Error fetching course applications", error });
    }
  }
}