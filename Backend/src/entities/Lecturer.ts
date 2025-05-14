import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { LecturerCourse } from './LecturerCourse';

@Entity()
export class Lecturer {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  @Column()
  firstName!: string;

  @Column()
  lastName!: string;

  @OneToMany(() => LecturerCourse, (lc) => lc.lecturer)
  lecturerCourses!: LecturerCourse[];
}