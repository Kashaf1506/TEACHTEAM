import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3001", // Removed /api to match your backend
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
}

export interface Skill {
  id: number;
  name: string;
}

export interface ApplicantProfile {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  joinDate: string;
  applications?: any[]; // Add this if needed
}

export interface LecturerProfile {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  joinDate: string;
  courses?: any[]; // Add this if needed
}

export const applicantApi = {
  getAllApplicants: async () => {
    const response = await api.get("/applicants");
    return response.data;
  },


  getApplicantById: async (id: number) => {
    const response = await api.get(`/applicants/${id}`);
    return response.data;
  },

  signUpApplicant: async (applicant: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
  }) => {
    const response = await api.post("/applicants/signup", applicant);
    return response.data;
  },

  signInApplicant: async (credentials: { email: string; password: string }) => {
    const response = await api.post("/applicants/signin", credentials);
    return response.data;
  },

  updateApplicant: async (id: number, applicant: Partial<Applicant>) => {
    const response = await api.put(`/applicants/${id}`, applicant);
    return response.data;
  },

  deleteApplicant: async (id: number) => {
    const response = await api.delete(`/applicants/${id}`);
    return response.data;
  },

  getApplicantProfile: async (id: number): Promise<ApplicantProfile> => {
    const response = await api.get(`/applicants/${id}`);
    return {
      id: response.data.id,
      firstName: response.data.firstName,
      lastName: response.data.lastName,
      email: response.data.email,
      joinDate: response.data.joinDate
    };
  },
  
  
  
};

export const lecturerApi = {
  getAllLecturers: async () => {
    const response = await api.get("/lecturers");
    return response.data;
  },

  getLecturerById: async (id: number) => {
    const response = await api.get(`/lecturers/${id}`);
    return response.data;
  },

  signUpLecturer: async (lecturer: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
  }) => {
    const response = await api.post("/lecturers/signup", lecturer);
    return response.data;
  },

  signInLecturer: async (credentials: { email: string; password: string }) => {
    const response = await api.post("/lecturers/signin", credentials);
    return response.data;
  },

  updateLecturer: async (id: number, lecturer: Partial<Lecturer>) => {
    const response = await api.put(`/lecturers/${id}`, lecturer);
    return response.data;
  },

  deleteLecturer: async (id: number) => {
    const response = await api.delete(`/lecturers/${id}`);
    return response.data;
  },

  // For lecturers
getLecturerProfile: async (id: number): Promise<LecturerProfile> => {
  const response = await api.get<LecturerProfile>(`/lecturers/${id}`);
  return response.data; // Return the data property from the response
},
  

};

export const courseApi = {
  getAllCourses: async () => {
    const response = await api.get("/courses");
    return response.data;
  },

  getCourseById: async (id: number) => {
    const response = await api.get(`/courses/${id}`);
    return response.data;
  },

  createCourse: async (course: Partial<Course>) => {
    const response = await api.post("/courses", course);
    return response.data;
  },

  updateCourse: async (id: number, course: Partial<Course>) => {
    const response = await api.put(`/courses/${id}`, course);
    return response.data;
  },

  deleteCourse: async (id: number) => {
    const response = await api.delete(`/courses/${id}`);
    return response.data;
  },
};

export const applicationApi = {
  getAllApplications: async () => {
    const response = await api.get("/applications");
    return response.data;
  },

  getApplicationById: async (id: number) => {
    const response = await api.get(`/applications/${id}`);
    return response.data;
  },

  createApplication: async (application: Partial<Application>) => {
    const response = await api.post("/applications", application);
    return response.data;
  },

  updateApplication: async (id: number, application: Partial<Application>) => {
    const response = await api.put(`/applications/${id}`, application);
    return response.data;
  },

  deleteApplication: async (id: number) => {
    const response = await api.delete(`/applications/${id}`);
    return response.data;
  },
};

export const skillApi = {
  getAllSkills: async () => {
    const response = await api.get("/skills");
    return response.data;
  },

  getSkillById: async (id: number) => {
    const response = await api.get(`/skills/${id}`);
    return response.data;
  },

  createSkill: async (skill: Partial<Skill>) => {
    const response = await api.post("/skills", skill);
    return response.data;
  },

  updateSkill: async (id: number, skill: Partial<Skill>) => {
    const response = await api.put(`/skills/${id}`, skill);
    return response.data;
  },

  deleteSkill: async (id: number) => {
    const response = await api.delete(`/skills/${id}`);
    return response.data;
  },
};

export const relationshipApi = {
  assignLecturerToCourse: async (lecturerId: number, courseId: number) => {
    const response = await api.post("/lecturer-courses", { lecturerId, courseId });
    return response.data;
  },

  removeLecturerFromCourse: async (lecturerId: number, courseId: number) => {
    const response = await api.delete(
      `/lecturer-courses?lecturerId=${lecturerId}&courseId=${courseId}`
    );
    return response.data;
  },

  addSkillToApplication: async (applicationId: number, skillId: number) => {
    const response = await api.post("/application-skills", { applicationId, skillId });
    return response.data;
  },

  removeSkillFromApplication: async (applicationId: number, skillId: number) => {
    const response = await api.delete(
      `/application-skills?applicationId=${applicationId}&skillId=${skillId}`
    );
    return response.data;
  },
};