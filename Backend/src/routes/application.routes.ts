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

export default router;
