import { Request, Response } from "express";
import { AppDataSource } from "../migrations/data-source";
import { Skill } from "../entities/Skill";

export class SkillController {
  private skillRepository = AppDataSource.getRepository(Skill);

  async all(request: Request, response: Response) {
    const skills = await this.skillRepository.find({
      relations: ["applications"],
    });
    return response.json(skills);
  }

  async one(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const skill = await this.skillRepository.findOne({
      where: { id },
      relations: ["applications"],
    });

    if (!skill) {
      return response.status(404).json({ message: "Skill not found" });
    }
    return response.json(skill);
  }

  async save(request: Request, response: Response) {
    const { name } = request.body;

    if (!name) {
      return response.status(400).json({ message: "Name is required" });
    }

    try {
      const skill = Object.assign(new Skill(), {
        name,
      });

      const savedSkill = await this.skillRepository.save(skill);
      return response.status(201).json(savedSkill);
    } catch (error) {
      return response.status(400).json({ message: "Error creating skill", error });
    }
  }

  async update(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const { name } = request.body;

    let skillToUpdate = await this.skillRepository.findOne({
      where: { id },
    });

    if (!skillToUpdate) {
      return response.status(404).json({ message: "Skill not found" });
    }

    skillToUpdate = Object.assign(skillToUpdate, {
      name,
    });

    try {
      const updatedSkill = await this.skillRepository.save(skillToUpdate);
      return response.json(updatedSkill);
    } catch (error) {
      return response.status(400).json({ message: "Error updating skill", error });
    }
  }

  async remove(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const skillToRemove = await this.skillRepository.findOne({
      where: { id },
    });

    if (!skillToRemove) {
      return response.status(404).json({ message: "Skill not found" });
    }

    await this.skillRepository.remove(skillToRemove);
    return response.json({ message: "Skill removed successfully" });
  }
}