import { Request, Response } from "express";
import { AppDataSource } from "../migrations/data-source";
import { Applicant } from "../entities/Applicant";

export class ApplicantController {
  private applicantRepository = AppDataSource.getRepository(Applicant);

  async all(request: Request, response: Response) {
    const applicants = await this.applicantRepository.find();
    return response.json(applicants);
  }

  async one(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const applicant = await this.applicantRepository.findOne({
      where: { id },
      relations: ["applications"],
    });

    if (!applicant) {
      return response.status(404).json({ message: "Applicant not found" });
    }
    return response.json(applicant);
  }

  async signUp(request: Request, response: Response) {
    console.log("Signup request received:", request.body);
    
    const { email, password, firstName, lastName } = request.body;
  
    // Enhanced validation
    if (!email || !password || !firstName || !lastName) {
      console.log("Validation failed - missing fields");
      return response.status(400).json({ 
        message: "All fields are required",
        received: request.body 
      });
    }
  
    try {
      console.log("Checking for existing applicant...");
      const existingApplicant = await this.applicantRepository.findOne({ 
        where: { email } 
      });
      
      if (existingApplicant) {
        console.log("Email already exists:", email);
        return response.status(400).json({ 
          message: "Email already in use" 
        });
      }
  
      console.log("Creating new applicant...");
      const applicant = this.applicantRepository.create({
        email,
        password, // Note: Should be hashed in production
        firstName,
        lastName
      });
  
      console.log("Saving applicant...");
      const savedApplicant = await this.applicantRepository.save(applicant);
      console.log("Applicant saved:", savedApplicant.id);
  
      return response.status(201).json({
        success: true,
        user: {
          id: savedApplicant.id,
          email: savedApplicant.email,
          firstName: savedApplicant.firstName,
          lastName: savedApplicant.lastName
        }
      });
  
    } catch (error: unknown) {
        console.error("Signup error:", error);
        return response.status(500).json({ 
          message: "Registration failed",
          error: error instanceof Error ? error.message : 'Unknown error'
        });
      }
    }


  async signIn(request: Request, response: Response) {
    const { email, password } = request.body;

    if (!email || !password) {
      return response.status(400).json({ message: "Email and password are required" });
    }

    try {
      const applicant = await this.applicantRepository.findOne({ where: { email } });
      
      if (!applicant) {
        return response.status(404).json({ message: "Applicant not found" });
      }

      // In production, you would compare hashed passwords
      if (applicant.password !== password) {
        return response.status(401).json({ message: "Invalid credentials" });
      }

      // Generate token (placeholder)
      const token = "generated-jwt-token";
      
      return response.json({
        token,
        user: applicant,
      });
    } catch (error) {
      return response.status(500).json({ message: "Error signing in", error });
    }
  }

  async update(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const { firstName, lastName, email } = request.body;

    let applicantToUpdate = await this.applicantRepository.findOne({
      where: { id },
    });

    if (!applicantToUpdate) {
      return response.status(404).json({ message: "Applicant not found" });
    }

    applicantToUpdate = Object.assign(applicantToUpdate, {
      firstName,
      lastName,
      email,
    });

    try {
      const updatedApplicant = await this.applicantRepository.save(applicantToUpdate);
      return response.json(updatedApplicant);
    } catch (error) {
      return response.status(400).json({ message: "Error updating applicant", error });
    }
  }

  async remove(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    const applicantToRemove = await this.applicantRepository.findOne({
      where: { id },
    });

    if (!applicantToRemove) {
      return response.status(404).json({ message: "Applicant not found" });
    }

    await this.applicantRepository.remove(applicantToRemove);
    return response.json({ message: "Applicant removed successfully" });
  }
}