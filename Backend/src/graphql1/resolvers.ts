import { AppDataSource } from "../migrations/data-source";
import { Applicant } from "../entities/Applicant";
import { Lecturer } from "../entities/Lecturer";
import { Course } from "../entities/Course";
import { Application, ApplicationRole } from "../entities/Application";
import { Skill } from "../entities/Skill";
import { LecturerCourse } from "../entities/LecturerCourse";
import { ApplicationSkill } from "../entities/ApplicationSkill";


const applicantRepository = AppDataSource.getRepository(Applicant);
const lecturerRepository = AppDataSource.getRepository(Lecturer);
const courseRepository = AppDataSource.getRepository(Course);
const applicationRepository = AppDataSource.getRepository(Application);
const skillRepository = AppDataSource.getRepository(Skill);
const lecturerCourseRepository = AppDataSource.getRepository(LecturerCourse);
const applicationSkillRepository = AppDataSource.getRepository(ApplicationSkill);

export const resolvers = {
  Query: {
    // Applicant queries
    applicant: async (_: any, { id }: { id: string }) => {
      return await applicantRepository.findOne({
        where: { id: parseInt(id) },
        relations: ["applications"]
      });
    },
    currentApplicant: async (_: any, __: any) => {
      // Simplified - would normally come from context
      return await applicantRepository.findOne({
        relations: ["applications"]
      });
    },

    // Lecturer queries
    lecturer: async (_: any, { id }: { id: string }) => {
      return await lecturerRepository.findOne({
        where: { id: parseInt(id) },
        relations: ["courses"]
      });
    },
    currentLecturer: async (_: any, __: any) => {
      // Simplified - would normally come from context
      return await lecturerRepository.findOne({
        relations: ["courses"]
      });
    },

    // Course queries
    courses: async () => {
      return await courseRepository.find({
        relations: ["applications", "lecturers"]
      });
    },
    course: async (_: any, { id }: { id: string }) => {
      return await courseRepository.findOne({
        where: { id: parseInt(id) },
        relations: ["applications", "lecturers"]
      });
    },
    lecturerCourses: async (_: any, { lecturerId }: { lecturerId: string }) => {
      const results = await lecturerCourseRepository.find({
        where: { lecturer: { id: parseInt(lecturerId) } },
        relations: ["course"]
      });
      return results.map(lc => lc.course);
    },

    // Application queries
    applications: async () => {
      return await applicationRepository.find({
        relations: ["applicant", "course", "skills"]
      });
    },
    application: async (_: any, { id }: { id: string }) => {
      return await applicationRepository.findOne({
        where: { id: parseInt(id) },
        relations: ["applicant", "course", "skills"]
      });
    },
    courseApplications: async (_: any, { courseId }: { courseId: string }) => {
      return await applicationRepository.find({
        where: { course: { id: parseInt(courseId) } },
        relations: ["applicant", "skills"]
      });
    },

    // Skill queries
    skills: async () => {
      return await skillRepository.find({
        relations: ["applications"]
      });
    },
    skill: async (_: any, { id }: { id: string }) => {
      return await skillRepository.findOne({
        where: { id: parseInt(id) },
        relations: ["applications"]
      });
    },
  },

  Mutation: {
    // Authentication mutations
    applicantSignUp: async (_: any, { input }: { input: any }) => {
      const applicant = applicantRepository.create(input);
      await applicantRepository.save(applicant);
      return {
        token: "simple-token", // Simplified token
        user: applicant
      };
    },
    lecturerSignUp: async (_: any, { input }: { input: any }) => {
      const lecturer = lecturerRepository.create(input);
      await lecturerRepository.save(lecturer);
      return {
        token: "simple-token", // Simplified token
        user: lecturer
      };
    },
    signIn: async (_: any, { email }: { email: string }) => {
      // Simplified authentication without password check
      const applicant = await applicantRepository.findOne({ where: { email } });
      if (applicant) {
        return {
          token: "simple-token",
          user: applicant
        };
      }

      const lecturer = await lecturerRepository.findOne({ where: { email } });
      if (lecturer) {
        return {
          token: "simple-token",
          user: lecturer
        };
      }

      throw new Error("User not found");
    },
    logout: async () => {
      return true;
    },

    // Application mutations
    createApplication: async (_: any, { input }: { input: any }) => {
      const application: Application = applicationRepository.create({
        role: input.role,
        availability: input.availability,
        academicCreds: input.academicCreds,
        applicant: { id: input.applicantId },
        course: { id: input.courseId }
      });
      
      const savedApp = await applicationRepository.save(application);
      
      if (input.skillIds && input.skillIds.length > 0) {
        const appSkills = input.skillIds.map((skillId: string) => ({
          application: { id: savedApp.id },
          skill: { id: parseInt(skillId) }
        }));
        await applicationSkillRepository.save(appSkills);
      }
      
      return await applicationRepository.findOne({
        where: { id: savedApp.id },
        relations: ["applicant", "course", "skills"]
      });
    },
    updateApplication: async (_: any, { id, updates }: { id: string, updates: any }) => {
      await applicationRepository.update(id, {
        role: updates.role,
        availability: updates.availability,
        academicCreds: updates.academicCreds
      });
      
      if (updates.skillIds) {
        await applicationSkillRepository.delete({ application: { id: parseInt(id) } });
        if (updates.skillIds.length > 0) {
          const appSkills = updates.skillIds.map((skillId: string) => ({
            application: { id: parseInt(id) },
            skill: { id: parseInt(skillId) }
          }));
          await applicationSkillRepository.save(appSkills);
        }
      }
      
      return await applicationRepository.findOne({
        where: { id: parseInt(id) },
        relations: ["applicant", "course", "skills"]
      });
    },
    deleteApplication: async (_: any, { id }: { id: string }) => {
      const result = await applicationRepository.delete(id);
      return result.affected !== 0;
    },

    // Course management mutations
    assignLecturerToCourse: async (_: any, { lecturerId, courseId }: { lecturerId: string, courseId: string }) => {
      const lc = lecturerCourseRepository.create({
        lecturer: { id: parseInt(lecturerId) },
        course: { id: parseInt(courseId) }
      });
      return await lecturerCourseRepository.save(lc);
    },
    removeLecturerFromCourse: async (_: any, { lecturerId, courseId }: { lecturerId: string, courseId: string }) => {
      const result = await lecturerCourseRepository.delete({
        lecturer: { id: parseInt(lecturerId) },
        course: { id: parseInt(courseId) }
      });
      return result.affected !== 0;
    },
  }
};