import { DataSource } from 'typeorm';
import "reflect-metadata";
import { Applicant } from '../entities/Applicant';
import { Lecturer } from '../entities/Lecturer';
import { Course } from '../entities/Course';
import { Application } from '../entities/Application';
import { Skill } from '../entities/Skill';
import { ApplicationSkill } from '../entities/ApplicationSkill';
import { LecturerCourse } from '../entities/LecturerCourse';

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: '209.38.26.237',
  port: 3306,
  username: 'S4104802',
  password: 'S4104802',
  database: 'S4104802',
  entities: [
    Applicant,
    Lecturer,
    Course,
    Application,
    Skill,
    ApplicationSkill,
    LecturerCourse,
  ],
  synchronize: true, // Auto-creates tables (disable in production)
  logging: true,
});