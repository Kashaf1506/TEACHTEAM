import 'reflect-metadata';
import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
dotenv.config();

import { Applicant } from '../entities/Applicant';
import { Lecturer } from '../entities/Lecturer';
import { Course } from '../entities/Course';
import { Application } from '../entities/Application';
import { Skill } from '../entities/Skill';
import { ApplicationSkill } from '../entities/ApplicationSkill';
import { LecturerCourse } from '../entities/LecturerCourse';
import { TutorSelection } from '../entities/TutorSelection';  

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '3306'),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [
    Applicant,
    Lecturer,
    Course,
    Application,
    Skill,
    ApplicationSkill,
    LecturerCourse,
    TutorSelection,  
  ],
  synchronize: true,
  logging: true,
});
