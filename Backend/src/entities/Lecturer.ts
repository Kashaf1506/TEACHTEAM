import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { LecturerCourse } from './LecturerCourse';
import { TutorSelection } from './TutorSelection';  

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

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  joinDate!: Date;

  @OneToMany(() => LecturerCourse, (lc) => lc.lecturer)
  lecturerCourses!: LecturerCourse[];

  @OneToMany(() => TutorSelection, (ts) => ts.lecturer)
  tutorSelections!: TutorSelection[];
}
