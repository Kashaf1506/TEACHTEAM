import { Request, Response } from "express";
import { AppDataSource } from "../migrations/data-source";
import { ApplicationSkill } from "../entities/ApplicationSkill";
import { Application } from "../entities/Application";
import { Skill } from "../entities/Skill";

export class ApplicationSkillController {
  private applicationSkillRepository = AppDataSource.getRepository(ApplicationSkill);
  private applicationRepository = AppDataSource.getRepository(Application);
  private skillRepository = AppDataSource.getRepository(Skill);

  async all(request: Request, response: Response) {
    const applicationSkills = await this.applicationSkillRepository.find({
      relations: ["application", "skill"],
    });
    return response.json(applicationSkills);
  }

  async one(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const applicationSkill = await this.applicationSkillRepository.findOne({
      where: { id },
      relations: ["application", "skill"],
    });

    if (!applicationSkill) {
      return response.status(404).json({ message: "ApplicationSkill not found" });
    }
    return response.json(applicationSkill);
  }

  async save(request: Request, response: Response) {
    const { applicationId, skillId } = request.body;

    if (!applicationId || !skillId) {
      return response.status(400).json({ message: "Application ID and Skill ID are required" });
    }

    try {
      const application = await this.applicationRepository.findOne({ where: { id: applicationId } });
      const skill = await this.skillRepository.findOne({ where: { id: skillId } });

      if (!application || !skill) {
        return response.status(404).json({ message: "Application or Skill not found" });
      }

      // Check if this relationship already exists
      const existingRelation = await this.applicationSkillRepository.findOne({
        where: { application: { id: applicationId }, skill: { id: skillId } },
      });

      if (existingRelation) {
        return response.status(400).json({ message: "This skill is already associated with the application" });
      }

      const applicationSkill = Object.assign(new ApplicationSkill(), {
        application,
        skill,
      });

      const savedApplicationSkill = await this.applicationSkillRepository.save(applicationSkill);
      return response.status(201).json(savedApplicationSkill);
    } catch (error) {
      return response.status(400).json({ message: "Error creating application-skill relationship", error });
    }
  }

  async remove(request: Request, response: Response) {
    const { applicationId, skillId } = request.body;

    if (!applicationId || !skillId) {
      return response.status(400).json({ message: "Application ID and Skill ID are required" });
    }

    try {
      const applicationSkill = await this.applicationSkillRepository.findOne({
        where: { application: { id: applicationId }, skill: { id: skillId } },
      });

      if (!applicationSkill) {
        return response.status(404).json({ message: "Application-skill relationship not found" });
      }

      await this.applicationSkillRepository.remove(applicationSkill);
      return response.json({ message: "Application-skill relationship removed successfully" });
    } catch (error) {
      return response.status(500).json({ message: "Error removing application-skill relationship", error });
    }
  }
}