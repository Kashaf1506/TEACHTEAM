import { Entity, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Lecturer } from './Lecturer';
import { Course } from './Course';

@Entity()
export class LecturerCourse {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Lecturer, (lecturer) => lecturer.lecturerCourses)
  lecturer!: Lecturer;

  @ManyToOne(() => Course, (course) => course.lecturerCourses)
  course!: Course;
}