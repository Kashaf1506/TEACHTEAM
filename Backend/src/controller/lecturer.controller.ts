import { Request, Response } from "express";
import { AppDataSource } from "../migrations/data-source";
import { Lecturer } from "../entities/Lecturer";
import bcrypt from 'bcrypt';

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
      select: ['id', 'firstName', 'lastName', 'email', 'joinDate'] // Include joinDate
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

      // Hash password before saving
      const hashedPassword = await bcrypt.hash(password, 10);

      const lecturer = Object.assign(new Lecturer(), {
        email,
        password: hashedPassword, // hashed password
        firstName,
        lastName,
        joinDate: new Date()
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
    
    console.log('\n=== LECTURER SIGNIN PROCESS START ===');
    console.log('⏱️ Timestamp:', new Date().toISOString());
    console.log('📩 Request body:', { email, password: password ? '*****' : 'MISSING' });

    if (!email || !password) {
      console.log('❌ Validation failed - email or password missing');
      return response.status(400).json({ message: "Email and password are required" });
    }

    try {
      console.log('🔍 Searching for lecturer with email:', email);
      const lecturer = await this.lecturerRepository.findOne({ where: { email } });

      if (!lecturer) {
        console.log('❌ No lecturer found with email:', email);
        return response.status(404).json({ 
          message: "Lecturer not found. Please check your email or sign up.",
          debug: { attemptedEmail: email }
        });
      }

      console.log('🔑 Lecturer found, verifying password...');
      // In production, you would compare hashed passwords
      if (lecturer.password !== password) {
        console.log('❌ Password verification failed');
        return response.status(401).json({ 
          message: "Invalid credentials",
          debug: { emailExists: true }
        });
      }

      console.log('✅ Authentication successful for lecturer:', lecturer.id);
      // Generate token (placeholder)
      const token = "generated-jwt-token";
      
      console.log('📤 Sending success response');
      return response.json({
        token,
        user: {
          id: lecturer.id,
          firstName: lecturer.firstName,
          lastName: lecturer.lastName,
          email: lecturer.email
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
      console.log('=== LECTURER SIGNIN PROCESS END ===\n');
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