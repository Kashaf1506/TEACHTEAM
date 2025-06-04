import { Request, Response } from "express";
import { AppDataSource } from "../migrations/data-source";
import { Lecturer } from "../entities/Lecturer";
import { Application } from "../entities/Application";
import { TutorSelection } from "../entities/TutorSelection";

export class TutorSelectionController {
  private tutorSelectionRepo = AppDataSource.getRepository(TutorSelection);
  private lecturerRepo = AppDataSource.getRepository(Lecturer);
  private applicationRepo = AppDataSource.getRepository(Application);


  async createBulk(request: Request, response: Response) {
    const { lecturerId, submissions } = request.body as {
      lecturerId: number;
      submissions: Array<{ applicationId: number; rank: number; comment: string }>;
    };


    if (!lecturerId || !Array.isArray(submissions) || submissions.length === 0) {
      return response
        .status(400)
        .json({ message: "lecturerId and at least one submission are required." });
    }

    try {

      const lecturer = await this.lecturerRepo.findOne({ where: { id: lecturerId } });
      if (!lecturer) {
        return response.status(404).json({ message: "Lecturer not found." });
      }

      for (const sub of submissions) {
        const { applicationId } = sub;

        const application = await this.applicationRepo.findOne({
          where: { id: applicationId },
        });
        if (!application) {
          return response
            .status(404)
            .json({ message: `Application ID ${applicationId} not found.` });
        }

        const existing = await this.tutorSelectionRepo.findOne({
          where: {
            lecturer: { id: lecturerId },
            application: { id: applicationId },
          },
        });
        if (existing) {

          return response
            .status(409)
            .json({
              message: `Duplicate submission not allowed: lecturer ${lecturerId} has already submitted for application ${applicationId}.`,
            });
        }
      }

      const toSave: TutorSelection[] = submissions.map((sub) => {
        const ts = new TutorSelection();
        ts.lecturer = lecturer; 
        ts.application = { id: sub.applicationId } as Application;
        ts.rank = sub.rank;
        ts.comment = sub.comment;

        return ts;
      });

      const savedRows = await this.tutorSelectionRepo.save(toSave);

      return response.status(201).json({
        message: "Tutor selections saved successfully.",
        createdCount: savedRows.length,
        selections: savedRows,
      });
    } catch (error) {
      console.error("Error in createBulk:", error);
      return response
        .status(500)
        .json({ message: "Error saving tutor selections.", error });
    }
  }


  async getByLecturer(request: Request, response: Response) {
    const lecturerId = Number(request.params.lecturerId);
    if (isNaN(lecturerId)) {
      return response.status(400).json({ message: "Invalid lecturerId." });
    }

    try {
      const selections = await this.tutorSelectionRepo.find({
        where: { lecturer: { id: lecturerId } },
        relations: ["application", "application.applicant", "application.course"],
      });
      return response.json(selections);
    } catch (error) {
      console.error("Error in getByLecturer:", error);
      return response
        .status(500)
        .json({ message: "Error retrieving selections.", error });
    }
  }
}
