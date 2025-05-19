import { Router } from "express";
import { ApplicationSkillController } from "../controller/application_skill.controller";

const router = Router();
const applicationSkillController = new ApplicationSkillController();

router.get("/application-skills", async (req, res) => {
  await applicationSkillController.all(req, res);
});

router.get("/application-skills/:id", async (req, res) => {
  await applicationSkillController.one(req, res);
});

router.post("/application-skills", async (req, res) => {
  await applicationSkillController.save(req, res);
});

router.delete("/application-skills", async (req, res) => {
  await applicationSkillController.remove(req, res);
});

export default router;