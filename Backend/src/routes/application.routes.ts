

import { Router } from "express";
import { ApplicationController } from "../controller/application.controller";

const router = Router();
const controller = new ApplicationController();

// GET  /applications
router.get("/", controller.all.bind(controller));
// GET  /applications/:id
router.get("/:id", controller.one.bind(controller));
// POST /applications
router.post("/", controller.save.bind(controller));
// PUT  /applications/:id
router.put("/:id", controller.update.bind(controller));
// DELETE /applications/:id
router.delete("/:id", controller.remove.bind(controller));
// GET  /applications/course/:courseId
router.get("/course/:courseId", controller.courseApplications.bind(controller));
// GET /applications/filter  → filtered by lecturerId, name, course, availability, skills, sortBy
router.get('/filter', controller.filter.bind(controller));

export default router;

