import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Applicant } from './Applicant';
import { Course } from './Course';
import { ApplicationSkill } from './ApplicationSkill';
import { TutorSelection } from './TutorSelection';  

export enum ApplicationRole {
  TUTOR = 'tutor',
  LAB_ASSISTANT = 'lab_assistant',
}

@Entity()
export class Application {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Applicant, (applicant) => applicant.applications)
  applicant!: Applicant;

  @ManyToOne(() => Course, (course) => course.applications)
  course!: Course;

  @Column({ type: 'enum', enum: ApplicationRole })
  role!: ApplicationRole;

  @Column()
  availability!: string;

  @Column()
  academicCreds!: string;

  @OneToMany(() => ApplicationSkill, (appSkill) => appSkill.application)
  skills!: ApplicationSkill[];

  @OneToMany(() => TutorSelection, (ts) => ts.application)
  tutorSelections!: TutorSelection[];
}
