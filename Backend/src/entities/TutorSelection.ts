import {
    Entity,
    PrimaryGeneratedColumn,
    ManyToOne,
    Column,
    CreateDateColumn,
    JoinColumn,
  } from "typeorm";
  import { Lecturer } from "./Lecturer";
  import { Application } from "./Application";
  
  @Entity({ name: "tutor_selection" })
  export class TutorSelection {
    @PrimaryGeneratedColumn()
    id!: number;
  
    // Which lecturer (tutor) made this selection
    @ManyToOne(() => Lecturer, (lect) => lect.tutorSelections, { nullable: false })
    @JoinColumn({ name: "lecturerId" })
    lecturer!: Lecturer;
  
    // Which application was selected
    @ManyToOne(() => Application, (app) => app.tutorSelections, { nullable: false })
    @JoinColumn({ name: "applicationId" })
    application!: Application;
  
    // The rank that tutor gave to this application
    @Column("int")
    rank!: number;
  
    // The comment that tutor gave to this application
    @Column("varchar", { length: 500 })
    comment!: string;
  
    // When the tutor hit “submit”
    @CreateDateColumn({ type: "timestamp" })
    submittedAt!: Date;
  }