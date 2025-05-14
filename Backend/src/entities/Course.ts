import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Application } from './Application';
import { LecturerCourse } from './LecturerCourse';

@Entity()
export class Course {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ unique: true })
  code!: string; // e.g., "COMPSCI101"

  @OneToMany(() => Application, (app) => app.course)
  applications!: Application[];

  @OneToMany(() => LecturerCourse, (lc) => lc.course)
  lecturerCourses!: LecturerCourse[];
}