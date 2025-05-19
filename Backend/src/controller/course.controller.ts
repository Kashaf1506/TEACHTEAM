import { Request, Response } from "express";
import { AppDataSource } from "../migrations/data-source";
import { Course } from "../entities/Course";
import { Lecturer } from "../entities/Lecturer";
import { LecturerCourse } from "../entities/LecturerCourse";

export class CourseController {
  private courseRepository = AppDataSource.getRepository(Course);
  private lecturerRepository = AppDataSource.getRepository(Lecturer);
  private lecturerCourseRepository = AppDataSource.getRepository(LecturerCourse);

  async all(request: Request, response: Response) {
    const courses = await this.courseRepository.find({
      relations: ["lecturers", "applications"],
    });
    return response.json(courses);
  }

  async one(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const course = await this.courseRepository.findOne({
      where: { id },
      relations: ["lecturers", "applications"],
    });

    if (!course) {
      return response.status(404).json({ message: "Course not found" });
    }
    return response.json(course);
  }

  async save(request: Request, response: Response) {
    const { name, code } = request.body;

    if (!name || !code) {
      return response.status(400).json({ message: "Name and code are required" });
    }

    try {
      const course = Object.assign(new Course(), {
        name,
        code,
      });

      const savedCourse = await this.courseRepository.save(course);
      return response.status(201).json(savedCourse);
    } catch (error) {
      return response.status(400).json({ message: "Error creating course", error });
    }
  }

  async update(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const { name, code } = request.body;

    let courseToUpdate = await this.courseRepository.findOne({
      where: { id },
    });

    if (!courseToUpdate) {
      return response.status(404).json({ message: "Course not found" });
    }

    courseToUpdate = Object.assign(courseToUpdate, {
      name,
      code,
    });

    try {
      const updatedCourse = await this.courseRepository.save(courseToUpdate);
      return response.json(updatedCourse);
    } catch (error) {
      return response.status(400).json({ message: "Error updating course", error });
    }
  }

  async remove(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const courseToRemove = await this.courseRepository.findOne({
      where: { id },
    });

    if (!courseToRemove) {
      return response.status(404).json({ message: "Course not found" });
    }

    await this.courseRepository.remove(courseToRemove);
    return response.json({ message: "Course removed successfully" });
  }

  async lecturerCourses(request: Request, response: Response) {
    const lecturerId = parseInt(request.params.lecturerId);
    
    try {
      const lecturerCourses = await this.lecturerCourseRepository.find({
        where: { lecturer: { id: lecturerId } },
        relations: ["course"],
      });

      const courses = lecturerCourses.map(lc => lc.course);
      return response.json(courses);
    } catch (error) {
      return response.status(500).json({ message: "Error fetching lecturer courses", error });
    }
  }
}