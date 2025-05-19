import { Router } from "express";
import { SkillController } from "../controller/skill.controller";

const router = Router();
const skillController = new SkillController();

router.get("/skills", async (req, res) => {
  await skillController.all(req, res);
});

router.get("/skills/:id", async (req, res) => {
  await skillController.one(req, res);
});

router.post("/skills", async (req, res) => {
  await skillController.save(req, res);
});

router.put("/skills/:id", async (req, res) => {
  await skillController.update(req, res);
});

router.delete("/skills/:id", async (req, res) => {
  await skillController.remove(req, res);
});

export default router;