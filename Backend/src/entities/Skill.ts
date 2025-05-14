import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ApplicationSkill } from './ApplicationSkill';

@Entity()
export class Skill {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  name!: string; // e.g., "HTML", "Python"

  @OneToMany(() => ApplicationSkill, (appSkill) => appSkill.skill)
  applicationSkills!: ApplicationSkill[];
}
