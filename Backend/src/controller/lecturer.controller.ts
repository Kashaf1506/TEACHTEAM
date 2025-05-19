import { Request, Response } from "express";
import { AppDataSource } from "../migrations/data-source";
import { Lecturer } from "../entities/Lecturer";

export class LecturerController {
  private lecturerRepository = AppDataSource.getRepository(Lecturer);

  async all(request: Request, response: Response) {
    const lecturers = await this.lecturerRepository.find({
      relations: ["courses"],
    });
    return response.json(lecturers);
  }

  async one(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const lecturer = await this.lecturerRepository.findOne({
      where: { id },
      relations: ["courses"],
    });

    if (!lecturer) {
      return response.status(404).json({ message: "Lecturer not found" });
    }
    return response.json(lecturer);
  }

  async signUp(request: Request, response: Response) {
    const { email, password, firstName, lastName } = request.body;

    // Basic validation
    if (!email || !password || !firstName || !lastName) {
      return response.status(400).json({ message: "All fields are required" });
    }

    if (password.length < 8) {
      return response.status(400).json({ message: "Password must be at least 8 characters" });
    }

    if (!email.includes("@")) {
      return response.status(400).json({ message: "Invalid email format" });
    }

    try {
      // Check if email already exists
      const existingLecturer = await this.lecturerRepository.findOne({ where: { email } });
      if (existingLecturer) {
        return response.status(400).json({ message: "Email already in use" });
      }

      const lecturer = Object.assign(new Lecturer(), {
        email,
        password, // Note: In production, you should hash the password
        firstName,
        lastName,
        createdAt: new Date().toISOString(),
      });

      const savedLecturer = await this.lecturerRepository.save(lecturer);
      
      // In a real app, you would generate a JWT token here
      const token = "generated-jwt-token"; // Placeholder
      
      return response.status(201).json({
        token,
        user: savedLecturer,
      });
    } catch (error) {
      return response.status(500).json({ message: "Error creating lecturer", error });
    }
  }

  async signIn(request: Request, response: Response) {
    const { email, password } = request.body;

    if (!email || !password) {
      return response.status(400).json({ message: "Email and password are required" });
    }

    try {
      const lecturer = await this.lecturerRepository.findOne({ where: { email } });
      
      if (!lecturer) {
        return response.status(404).json({ message: "Lecturer not found" });
      }

      // In production, you would compare hashed passwords
      if (lecturer.password !== password) {
        return response.status(401).json({ message: "Invalid credentials" });
      }

      // Generate token (placeholder)
      const token = "generated-jwt-token";
      
      return response.json({
        token,
        user: lecturer,
      });
    } catch (error) {
      return response.status(500).json({ message: "Error signing in", error });
    }
  }

  async update(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const { firstName, lastName, email } = request.body;

    let lecturerToUpdate = await this.lecturerRepository.findOne({
      where: { id },
    });

    if (!lecturerToUpdate) {
      return response.status(404).json({ message: "Lecturer not found" });
    }

    lecturerToUpdate = Object.assign(lecturerToUpdate, {
      firstName,
      lastName,
      email,
    });

    try {
      const updatedLecturer = await this.lecturerRepository.save(lecturerToUpdate);
      return response.json(updatedLecturer);
    } catch (error) {
      return response.status(400).json({ message: "Error updating lecturer", error });
    }
  }

  async remove(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const lecturerToRemove = await this.lecturerRepository.findOne({
      where: { id },
    });

    if (!lecturerToRemove) {
      return response.status(404).json({ message: "Lecturer not found" });
    }

    await this.lecturerRepository.remove(lecturerToRemove);
    return response.json({ message: "Lecturer removed successfully" });
  }
}