import { Request, Response } from "express";
import { AppDataSource } from "../migrations/data-source";
import { Application } from "../entities/Application";
import { Skill } from "../entities/Skill";
import { ApplicationSkill } from "../entities/ApplicationSkill";

export class ApplicationSkillController {
  private applicationRepo = AppDataSource.getRepository(Application);
  private skillRepo = AppDataSource.getRepository(Skill);
  private appSkillRepo = AppDataSource.getRepository(ApplicationSkill);

  // GET /application-skills
  async all(_req: Request, res: Response) {
    const all = await this.appSkillRepo.find({ relations: ["application", "skill"] });
    return res.json(all);
  }

  // POST /application-skills
  async save(req: Request, res: Response) {
    const { applicationId, skillId } = req.body as {
      applicationId: number;
      skillId: number;
    };
    if (!applicationId || !skillId) {
      return res.status(400).json({ message: "applicationId and skillId required" });
    }

    // verify existence
    const [app, skill] = await Promise.all([
      this.applicationRepo.findOneBy({ id: applicationId }),
      this.skillRepo.findOneBy({ id: skillId }),
    ]);
    if (!app || !skill) {
      return res.status(404).json({ message: "Application or Skill not found" });
    }

    // create link
    const link = this.appSkillRepo.create({ application: app, skill });
    const saved = await this.appSkillRepo.save(link);
    return res.status(201).json(saved);
  }

  // DELETE /application-skills
  async remove(req: Request, res: Response) {
    const { applicationId, skillId } = req.body as {
      applicationId: number;
      skillId: number;
    };
    if (!applicationId || !skillId) {
      return res.status(400).json({ message: "applicationId and skillId required" });
    }

    const rel = await this.appSkillRepo.findOne({
      where: {
        application: { id: applicationId },
        skill: { id: skillId },
      },
    });
    if (!rel) {
      return res.status(404).json({ message: "Relationship not found" });
    }

    await this.appSkillRepo.remove(rel);
    return res.json({ message: "Link removed successfully" });
  }
}
