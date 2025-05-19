import { Router } from "express";
import { CourseController } from "../controller/course.controller";

const router = Router();
const courseController = new CourseController();

router.get("/courses", async (req, res) => {
  await courseController.all(req, res);
});

router.get("/courses/:id", async (req, res) => {
  await courseController.one(req, res);
});

router.post("/courses", async (req, res) => {
  await courseController.save(req, res);
});

router.put("/courses/:id", async (req, res) => {
  await courseController.update(req, res);
});

router.delete("/courses/:id", async (req, res) => {
  await courseController.remove(req, res);
});

router.get("/lecturer-courses/:lecturerId", async (req, res) => {
  await courseController.lecturerCourses(req, res);
});

export default router;