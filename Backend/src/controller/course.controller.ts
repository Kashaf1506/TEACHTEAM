import { Request, Response } from "express";
import { AppDataSource } from "../migrations/data-source";
import { Course } from "../entities/Course";
import { LecturerCourse } from "../entities/LecturerCourse";

export class CourseController {
  private courseRepo = AppDataSource.getRepository(Course);
  private lcRepo     = AppDataSource.getRepository(LecturerCourse);

  async all(req: Request, res: Response) {
    const courses = await this.courseRepo.find({
      relations: ["lecturerCourses", "applications"],
    });
    return res.json(courses);
  }


  async one(req: Request, res: Response) {
    const id = parseInt(req.params.id, 10);
    const course = await this.courseRepo.findOne({
      where: { id },
      relations: ["lecturerCourses", "applications"],
    });
    if (!course) return res.status(404).json({ message: "Course not found" });
    return res.json(course);
  }


  async save(req: Request, res: Response) {
    const { name, code } = req.body as { name: string; code: string };
    if (!name || !code) {
      return res.status(400).json({ message: "Name and code are required" });
    }


    const codePattern = /^COSC\d{4}$/;
    if (!codePattern.test(code)) {
      return res
        .status(400)
        .json({ message: "Course code must match COSCxxxx format." });
    }

    try {
      const course = this.courseRepo.create({ name, code });
      const saved = await this.courseRepo.save(course);
      return res.status(201).json(saved);
    } catch (error) {
      return res
        .status(400)
        .json({ message: "Error creating course", error });
    }
  }


  async update(req: Request, res: Response) {
    const id = parseInt(req.params.id, 10);
    const { name, code } = req.body as { name?: string; code?: string };

    if (code) {
      const codePattern = /^COSC\d{4}$/;
      if (!codePattern.test(code)) {
        return res
          .status(400)
          .json({ message: "Course code must match COSCxxxx format." });
      }
    }

    const course = await this.courseRepo.findOne({ where: { id } });
    if (!course) return res.status(404).json({ message: "Course not found" });

    if (name !== undefined) course.name = name;
    if (code !== undefined) course.code = code;

    try {
      const updated = await this.courseRepo.save(course);
      return res.json(updated);
    } catch (error) {
      return res
        .status(400)
        .json({ message: "Error updating course", error });
    }
  }


  async remove(req: Request, res: Response) {
    const id = parseInt(req.params.id, 10);
    const course = await this.courseRepo.findOne({ where: { id } });
    if (!course) return res.status(404).json({ message: "Course not found" });

    await this.courseRepo.remove(course);
    return res.json({ message: "Course removed successfully" });
  }

  async lecturerCourses(req: Request, res: Response) {
    const lecturerId = parseInt(req.params.lecturerId, 10);
    try {
      const lcs = await this.lcRepo.find({
        where: { lecturer: { id: lecturerId } },
        relations: ["course"],
      });
      return res.json(lcs.map(lc => lc.course));
    } catch (error) {
      return res
        .status(500)
        .json({ message: "Error fetching lecturer courses", error });
    }
  }
}
