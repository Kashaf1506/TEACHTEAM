// src/entities/Applicant.ts
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Application } from "./Application"; // Ensure this path is correct

@Entity()
export class Applicant {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @OneToMany(() => Application, (app) => app.applicant)
  applications: Application[];
}