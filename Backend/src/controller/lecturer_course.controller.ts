import { Request, Response } from "express";
import { AppDataSource } from "../migrations/data-source";
import { LecturerCourse } from "../entities/LecturerCourse";
import { Lecturer } from "../entities/Lecturer";
import { Course } from "../entities/Course";

export class LecturerCourseController {
  private lecturerCourseRepository = AppDataSource.getRepository(LecturerCourse);
  private lecturerRepository = AppDataSource.getRepository(Lecturer);
  private courseRepository = AppDataSource.getRepository(Course);

  async save(request: Request, response: Response) {
    const { lecturerId, courseId } = request.body;

    if (!lecturerId || !courseId) {
      return response.status(400).json({ message: "Lecturer ID and Course ID are required" });
    }

    try {
      const lecturer = await this.lecturerRepository.findOne({ where: { id: lecturerId } });
      const course = await this.courseRepository.findOne({ where: { id: courseId } });

      if (!lecturer || !course) {
        return response.status(404).json({ message: "Lecturer or Course not found" });
      }

      // Check if assignment already exists
      const existingAssignment = await this.lecturerCourseRepository.findOne({
        where: { lecturer: { id: lecturerId }, course: { id: courseId } },
      });

      if (existingAssignment) {
        return response.status(400).json({ message: "Lecturer is already assigned to this course" });
      }

      const lecturerCourse = Object.assign(new LecturerCourse(), {
        lecturer,
        course,
        assignedAt: new Date().toISOString(),
      });

      const savedAssignment = await this.lecturerCourseRepository.save(lecturerCourse);
      return response.status(201).json(savedAssignment);
    } catch (error) {
      return response.status(400).json({ message: "Error assigning lecturer to course", error });
    }
  }

  async remove(request: Request, response: Response) {
    const { lecturerId, courseId } = request.body;

    if (!lecturerId || !courseId) {
      return response.status(400).json({ message: "Lecturer ID and Course ID are required" });
    }

    try {
      const assignment = await this.lecturerCourseRepository.findOne({
        where: { lecturer: { id: lecturerId }, course: { id: courseId } },
      });

      if (!assignment) {
        return response.status(404).json({ message: "Assignment not found" });
      }

      await this.lecturerCourseRepository.remove(assignment);
      return response.json({ message: "Lecturer removed from course successfully" });
    } catch (error) {
      return response.status(500).json({ message: "Error removing lecturer from course", error });
    }
  }
}