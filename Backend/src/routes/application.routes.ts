// import { Router } from "express";
// import { ApplicationController } from "../controller/application.controller";

// const router = Router();
// const applicationController = new ApplicationController();

// router.get("/applications", async (req, res) => {
//   await applicationController.all(req, res);
// });

// router.get("/applications/:id", async (req, res) => {
//   await applicationController.one(req, res);
// });

// router.post("/applications", async (req, res) => {
//   await applicationController.save(req, res);
// });

// router.put("/applications/:id", async (req, res) => {
//   await applicationController.update(req, res);
// });

// router.delete("/applications/:id", async (req, res) => {
//   await applicationController.remove(req, res);
// });

// router.get("/course-applications/:courseId", async (req, res) => {
//   await applicationController.courseApplications(req, res);
// });

// export default router;

import { Router } from 'express';
import { ApplicationController } from '../controller/application.controller';

const router = Router();
const controller = new ApplicationController();

// GET  /applications               → all applications
router.get('/', controller.all.bind(controller));

// **NEW** GET /applications/filter  → filtered by lecturerId, name, course, availability, skills, sortBy
router.get('/filter', controller.filter.bind(controller));

// GET  /applications/:id          → get one application by ID
router.get('/:id', controller.one.bind(controller));

// POST /applications              → create new application (with duplicate‐check)
router.post('/', controller.save.bind(controller));

// PUT  /applications/:id          → update existing application (prevents duplicate if role changes)
router.put('/:id', controller.update.bind(controller));

// DELETE /applications/:id        → delete an application
router.delete('/:id', controller.remove.bind(controller));

// GET  /applications/course/:courseId  → all apps for a given course
router.get('/course/:courseId', controller.courseApplications.bind(controller));

export default router;
