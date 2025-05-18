import gql from "graphql-tag";

export const typeDefs = gql`
  type Applicant {
    id: ID!
    email: String!
    firstName: String!
    lastName: String!
    createdAt: String!
    applications: [Application!]!
  }

  type Lecturer {
    id: ID!
    email: String!
    firstName: String!
    lastName: String!
    createdAt: String!
    courses: [Course!]!
  }

  type Course {
    id: ID!
    name: String!
    code: String!
    applications: [Application!]!
    lecturers: [Lecturer!]!
  }

  type Application {
    id: ID!
    role: ApplicationRole!
    availability: String!
    academicCreds: String!
    appliedAt: String!
    applicant: Applicant!
    course: Course!
    skills: [Skill!]!
  }

  type Skill {
    id: ID!
    name: String!
    applications: [Application!]!
  }

  type LecturerCourse {
    id: ID!
    lecturer: Lecturer!
    course: Course!
    assignedAt: String!
  }

  type ApplicationSkill {
    id: ID!
    application: Application!
    skill: Skill!
  }

  enum ApplicationRole {
    TUTOR
    LAB_ASSISTANT
  }

  type AuthPayload {
    token: String!
    user: ApplicantOrLecturer!
  }

  union ApplicantOrLecturer = Applicant | Lecturer

  input ApplicantSignUpInput {
    email: String!
    password: String!
    firstName: String!
    lastName: String!
  }

  input LecturerSignUpInput {
    email: String!
    password: String!
    firstName: String!
    lastName: String!
  }

  input ApplicationInput {
    courseId: ID!
    role: ApplicationRole!
    availability: String!
    academicCreds: String!
    skillIds: [ID!]
  }

  input ApplicationUpdateInput {
    role: ApplicationRole
    availability: String
    academicCreds: String
    skillIds: [ID!]
  }

  type Query {
    # Applicants
    applicant(id: ID!): Applicant
    currentApplicant: Applicant

    # Lecturers
    lecturer(id: ID!): Lecturer
    currentLecturer: Lecturer

    # Courses
    courses: [Course!]!
    course(id: ID!): Course
    lecturerCourses(lecturerId: ID!): [Course!]!

    # Applications
    applications: [Application!]!
    application(id: ID!): Application
    courseApplications(courseId: ID!): [Application!]!

    # Skills
    skills: [Skill!]!
    skill(id: ID!): Skill
  }

  type Mutation {
    # Authentication
    applicantSignUp(input: ApplicantSignUpInput!): AuthPayload!
    lecturerSignUp(input: LecturerSignUpInput!): AuthPayload!
    signIn(email: String!, password: String!): AuthPayload!
    logout: Boolean!

    # Applications
    createApplication(input: ApplicationInput!): Application!
    updateApplication(id: ID!, updates: ApplicationUpdateInput!): Application!
    deleteApplication(id: ID!): Boolean!

    # Course Management
    assignLecturerToCourse(lecturerId: ID!, courseId: ID!): LecturerCourse!
    removeLecturerFromCourse(lecturerId: ID!, courseId: ID!): Boolean!
  }
`;