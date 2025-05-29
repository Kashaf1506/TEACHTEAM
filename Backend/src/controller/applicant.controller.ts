import { Request, Response } from "express";
import { AppDataSource } from "../migrations/data-source";
import { Applicant } from "../entities/Applicant";
import bcrypt from 'bcrypt';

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
      select: ['id', 'firstName', 'lastName', 'email', 'joinDate'] // Include joinDate
    });
  
    if (!applicant) {
      return response.status(404).json({ message: "Applicant not found" });
    }
    return response.json(applicant);
  }

  async signUp(request: Request, response: Response) {
    console.log("Signup request received:", request.body);
    
    const { email, password, firstName, lastName} = request.body;
  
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

      // Hash password before saving
      const hashedPassword = await bcrypt.hash(password, 10);

      const applicant = this.applicantRepository.create({
        email,
        password: hashedPassword, // hashed password
        firstName,
        lastName,
        joinDate: new Date() // Explicitly set join date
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
        
        console.log('\n=== APPLICANT SIGNIN PROCESS START ===');
        console.log('⏱️ Timestamp:', new Date().toISOString());
        console.log('📩 Request body:', { email, password: password ? '*****' : 'MISSING' });
    
        if (!email || !password) {
          console.log('❌ Validation failed - email or password missing');
          return response.status(400).json({ message: "Email and password are required" });
        }
    
        try {
          console.log('🔍 Searching for applicant with email:', email);
          const applicant = await this.applicantRepository.findOne({ where: { email } });
    
          if (!applicant) {
            console.log('❌ No applicant found with email:', email);
            return response.status(404).json({ 
              message: "Applicant not found",
              debug: { attemptedEmail: email }
            });
          }
    
          console.log('🔑 Applicant found, verifying password...');
          // In production, you would compare hashed passwords
          if (applicant.password !== password) {
            console.log('❌ Password verification failed');
            return response.status(401).json({ 
              message: "Invalid credentials",
              debug: { emailExists: true }
            });
          }
    
          console.log('✅ Authentication successful for applicant:', applicant.id);
          // Generate token (placeholder)
          const token = "generated-jwt-token";
          
          console.log('📤 Sending success response');
          return response.json({
            token,
            user: {
              id: applicant.id,
              firstName: applicant.firstName,
              lastName: applicant.lastName,
              email: applicant.email,
              joinDate: applicant.joinDate.toISOString() // Ensure this is included
            },
            debug: { authSuccessful: true }
          });
        } catch (error) {
          console.error('🔥 SIGNIN ERROR:', error);
          return response.status(500).json({ 
            message: "Error signing in", 
            error: error instanceof Error ? error.message : 'Unknown error',
            debug: { errorOccurred: true }
          });
        } finally {
          console.log('=== APPLICANT SIGNIN PROCESS END ===\n');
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
    return response.json({ message: "Applicant deleted" });
  }
}