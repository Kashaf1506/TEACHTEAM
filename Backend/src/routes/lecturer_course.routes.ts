import { Router } from "express";
import { LecturerCourseController } from "../controller/lecturer_course.controller";

const router = Router();
const lecturerCourseController = new LecturerCourseController();

router.post("/lecturer-courses", async (req, res) => {
  await lecturerCourseController.save(req, res);
});

router.delete("/lecturer-courses", async (req, res) => {
  await lecturerCourseController.remove(req, res);
});

export default router;