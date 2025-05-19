import { Router } from "express";
import { LecturerController } from "../controller/lecturer.controller";

const router = Router();
const lecturerController = new LecturerController();

router.get("/lecturers", async (req, res) => {
  await lecturerController.all(req, res);
});

router.get("/lecturers/:id", async (req, res) => {
  await lecturerController.one(req, res);
});

router.post("/lecturers/signup", async (req, res) => {
  await lecturerController.signUp(req, res);
});

router.post("/lecturers/signin", async (req, res) => {
  await lecturerController.signIn(req, res);
});

router.put("/lecturers/:id", async (req, res) => {
  await lecturerController.update(req, res);
});

router.delete("/lecturers/:id", async (req, res) => {
  await lecturerController.remove(req, res);
});

export default router;