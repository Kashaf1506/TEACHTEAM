import {
    Entity,
    PrimaryGeneratedColumn,
    ManyToOne,
    Column,
    CreateDateColumn,
    JoinColumn,
    Index,
  } from "typeorm";
  import { Lecturer } from "./Lecturer";
  import { Application } from "./Application";
  
  @Entity({ name: "tutor_selection" })
  @Index(["lecturer", "application"], { unique: true }) // ← ensure (lecturerId, applicationId) is unique
  export class TutorSelection {
    @PrimaryGeneratedColumn()
    id!: number;
  
    @ManyToOne(() => Lecturer, (lect) => lect.tutorSelections, { nullable: false })
    @JoinColumn({ name: "lecturerId" })
    lecturer!: Lecturer;
  
    @ManyToOne(() => Application, (app) => app.tutorSelections, { nullable: false })
    @JoinColumn({ name: "applicationId" })
    application!: Application;
  
    @Column("int")
    rank!: number;
  
    @Column("varchar", { length: 500 })
    comment!: string;
  
    @CreateDateColumn({ type: "timestamp" })
    submittedAt!: Date;
  }
  