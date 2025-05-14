import { Entity, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Application } from './Application';
import { Skill } from './Skill';

@Entity()
export class ApplicationSkill {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Application, (app) => app.skills)
  application!: Application;

  @ManyToOne(() => Skill, (skill) => skill.applicationSkills)
  skill!: Skill;
}