import { Router } from "express";
import { ApplicantController } from "../controller/applicant.controller";

const router = Router();
const applicantController = new ApplicantController();

router.get("/applicants", async (req, res) => {
  await applicantController.all(req, res);
});

router.get("/applicants/:id", async (req, res) => {
  await applicantController.one(req, res);
});

router.post("/applicants/signup", async (req, res) => {
  await applicantController.signUp(req, res);
});

router.post("/applicants/signin", async (req, res) => {
  await applicantController.signIn(req, res);
});

router.put("/applicants/:id", async (req, res) => {
  await applicantController.update(req, res);
});

router.delete("/applicants/:id", async (req, res) => {
  await applicantController.remove(req, res);
});

export default router;