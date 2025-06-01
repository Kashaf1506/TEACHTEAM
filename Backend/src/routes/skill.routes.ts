import { Router } from "express";
import { SkillController } from "../controller/skill.controller";

const router = Router();
const controller = new SkillController();

// GET  /skills
router.get("/", controller.all.bind(controller));
// GET  /skills/:id
router.get("/:id", controller.one.bind(controller));
// POST /skills
router.post("/", controller.save.bind(controller));
// PUT  /skills/:id
router.put("/:id", controller.update.bind(controller));
// DELETE /skills/:id
router.delete("/:id", controller.remove.bind(controller));

export default router;
