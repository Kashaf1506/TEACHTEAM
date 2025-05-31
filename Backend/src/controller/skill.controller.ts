// src/controller/skill.controller.ts
import { Request, Response } from "express";
import { AppDataSource } from "../migrations/data-source";
import { Skill } from "../entities/Skill";

export class SkillController {
  private skillRepo = AppDataSource.getRepository(Skill);

  async all(req: Request, res: Response) {
    const skills = await this.skillRepo.find();
    return res.json(skills);
  }

  async one(req: Request, res: Response) {
    const id = parseInt(req.params.id, 10);
    const skill = await this.skillRepo.findOne({ where: { id } });
    if (!skill) return res.status(404).json({ message: "Skill not found" });
    return res.json(skill);
  }

  async save(req: Request, res: Response) {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }
    try {
      const skill = this.skillRepo.create({ name });
      const saved = await this.skillRepo.save(skill);
      return res.status(201).json(saved);
    } catch (error) {
      return res.status(400).json({ message: "Error creating skill", error });
    }
  }

  async update(req: Request, res: Response) {
    const id = parseInt(req.params.id, 10);
    const { name } = req.body;
    const skill = await this.skillRepo.findOne({ where: { id } });
    if (!skill) return res.status(404).json({ message: "Skill not found" });
    Object.assign(skill, { name });
    try {
      const updated = await this.skillRepo.save(skill);
      return res.json(updated);
    } catch (error) {
      return res.status(400).json({ message: "Error updating skill", error });
    }
  }

  async remove(req: Request, res: Response) {
    const id = parseInt(req.params.id, 10);
    const skill = await this.skillRepo.findOne({ where: { id } });
    if (!skill) return res.status(404).json({ message: "Skill not found" });
    await this.skillRepo.remove(skill);
    return res.json({ message: "Skill removed successfully" });
  }
}
