
import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3001",
});

export interface Applicant {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  joinDate: string;
}

export interface Lecturer {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  joinDate: string;
}

export interface Course {
  id: number;
  name: string;
  code: string;
}

export interface Application {
  id: number;
  role: string;
  availability: string;
  academicCreds: string;
  appliedAt: string;
  applicant: Applicant;
  course: Course;
  skills: { skill: { id: number; name: string } }[];
}

export interface Skill {
  id: number;
  name: string;
}

export interface FilteredApplication {
  id: number;
  name: string;
  role: string;
  course: string;
  availability: string;
  skills: string;
  credentials: string;
}

export const applicantApi = {
  getAllApplicants: async (): Promise<Applicant[]> => {
    const res = await api.get<Applicant[]>("/applicants");
    return res.data;
  },
  getApplicantById: async (id: number): Promise<Applicant> => {
    const res = await api.get<Applicant>(`/applicants/${id}`);
    return res.data;
  },
  signUpApplicant: async (input: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
  }) => {
    const res = await api.post("/applicants/signup", input);
    return res.data;
  },
  signInApplicant: async (creds: { email: string; password: string }) => {
    const res = await api.post("/applicants/signin", creds);
    return res.data;
  },
  updateApplicant: async (
    id: number,
    upd: Partial<Applicant>
  ): Promise<Applicant> => {
    const res = await api.put<Applicant>(`/applicants/${id}`, upd);
    return res.data;
  },
  deleteApplicant: async (id: number): Promise<void> => {
    await api.delete(`/applicants/${id}`);
  },
};

export const lecturerApi = {
  getAllLecturers: async (): Promise<Lecturer[]> => {
    const res = await api.get<Lecturer[]>("/lecturers");
    return res.data;
  },
  getLecturerById: async (id: number): Promise<Lecturer> => {
    const res = await api.get<Lecturer>(`/lecturers/${id}`);
    return res.data;
  },
  signUpLecturer: async (input: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
  }) => {
    const res = await api.post("/lecturers/signup", input);
    return res.data;
  },
  signInLecturer: async (creds: { email: string; password: string }) => {
    const res = await api.post("/lecturers/signin", creds);
    return res.data;
  },
  updateLecturer: async (
    id: number,
    upd: Partial<Lecturer>
  ): Promise<Lecturer> => {
    const res = await api.put<Lecturer>(`/lecturers/${id}`, upd);
    return res.data;
  },
  deleteLecturer: async (id: number): Promise<void> => {
    await api.delete(`/lecturers/${id}`);
  },
};

export const courseApi = {
  getAllCourses: async (): Promise<Course[]> => {
    const res = await api.get<Course[]>("/courses");
    return res.data;
  },
  getCourseById: async (id: number): Promise<Course> => {
    const res = await api.get<Course>(`/courses/${id}`);
    return res.data;
  },
  createCourse: async (input: Partial<Course>): Promise<Course> => {
    const res = await api.post<Course>("/courses", input);
    return res.data;
  },
  updateCourse: async (
    id: number,
    upd: Partial<Course>
  ): Promise<Course> => {
    const res = await api.put<Course>(`/courses/${id}`, upd);
    return res.data;
  },
  deleteCourse: async (id: number): Promise<void> => {
    await api.delete(`/courses/${id}`);
  },
};

export const applicationApi = {
  getAllApplications: async (): Promise<Application[]> => {
    const res = await api.get<Application[]>("/applications");
    return res.data;
  },
  getApplicationById: async (id: number): Promise<Application> => {
    const res = await api.get<Application>(`/applications/${id}`);
    return res.data;
  },
  createApplication: async (input: {
    applicantId: number;
    courseId: number;
    role: string;
    availability: string;
    academicCreds: string;
    skillIds?: number[];
  }): Promise<Application> => {
    const res = await api.post<Application>("/applications", input);
    return res.data;
  },
  updateApplication: async (
    id: number,
    input: {
      role?: string;
      availability?: string;
      academicCreds?: string;
      skillIds?: number[];
    }
  ): Promise<Application> => {
    const res = await api.put<Application>(`/applications/${id}`, input);
    return res.data;
  },
  deleteApplication: async (id: number): Promise<void> => {
    await api.delete(`/applications/${id}`);
  },
  getApplicationsByCourse: async (
    courseId: number
  ): Promise<Application[]> => {
    const res = await api.get<Application[]>(`/applications/course/${courseId}`);
    return res.data;
  },
  getFilteredApplications: async (params: {
    lecturerId: number;
    name?: string;
    course?: string;
    availability?: string;
    skills?: string;
    sortBy?: string;
  }): Promise<FilteredApplication[]> => {
    const res = await api.get<FilteredApplication[]>("/applications/filter", { params });
    return res.data;
  },
};

export const skillApi = {
  getAllSkills: async (): Promise<Skill[]> => {
    const res = await api.get<Skill[]>("/skills");
    return res.data;
  },
  getSkillById: async (id: number): Promise<Skill> => {
    const res = await api.get<Skill>(`/skills/${id}`);
    return res.data;
  },
  createSkill: async (input: Partial<Skill>): Promise<Skill> => {
    const res = await api.post<Skill>("/skills", input);
    return res.data;
  },
  updateSkill: async (
    id: number,
    upd: Partial<Skill>
  ): Promise<Skill> => {
    const res = await api.put<Skill>(`/skills/${id}`, upd);
    return res.data;
  },
  deleteSkill: async (id: number): Promise<void> => {
    await api.delete(`/skills/${id}`);
  },
};

export const relationshipApi = {
  getLecturerCourses: async (
    lecturerId: number
  ): Promise<Course[]> => {
    const res = await api.get<Course[]>(`/lecturer-courses/${lecturerId}`);
    return res.data;
  },

  assignLecturerToCourse: async (
    lecturerId: number,
    courseId: number
  ): Promise<void> => {
    await api.post("/lecturer-courses", { lecturerId, courseId });
  },

  removeLecturerFromCourse: async (
    lecturerId: number,
    courseId: number
  ): Promise<void> => {
    await api.delete(
      `/lecturer-courses?lecturerId=${lecturerId}&courseId=${courseId}`
    );
  },

  addSkillToApplication: async (
    applicationId: number,
    skillId: number
  ): Promise<void> => {
    await api.post("/application-skills", { applicationId, skillId });
  },

  removeSkillFromApplication: async (
    applicationId: number,
    skillId: number
  ): Promise<void> => {
    await api.delete(
      `/application-skills?applicationId=${applicationId}&skillId=${skillId}`
    );
  },
};

// ———————— NEW: tutorApi ————————
export const tutorApi = {
  /**
   * Save a batch of tutor selections
   * POST /tutor-selections
   * Body: { lecturerId: number, submissions: Array<{ applicationId: number; rank: number; comment: string }> }
   */
  createTutorSelections: async (payload: {
    lecturerId: number;
    submissions: Array<{ applicationId: number; rank: number; comment: string }>;
  }): Promise<{
    message: string;
    createdCount: number;
    selections: any[];
  }> => {
    // ← Here we explicitly tell Axios the expected return‐type:
    const res = await api.post<{
      message: string;
      createdCount: number;
      selections: any[];
    }>("/tutor-selections", payload);

    return res.data;
  },

  /**
   * (Optional) Retrieve all selections by a given lecturer
   * GET /tutor-selections/:lecturerId
   */
  getSelectionsByLecturer: async (lecturerId: number): Promise<any[]> => {
    const res = await api.get<any[]>(`/tutor-selections/${lecturerId}`);
    return res.data;
  },
};
