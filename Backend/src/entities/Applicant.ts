import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Application } from "./Application";

@Entity()
export class Applicant {
  @PrimaryGeneratedColumn()
  id!: number; // Note the "!" definite assignment assertion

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

  @OneToMany(() => Application, (app) => app.applicant)
  applications!: Application[];
}