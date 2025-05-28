// import { Router } from "express";
// import { CourseController } from "../controller/course.controller";

// const router = Router();
// const courseController = new CourseController();

// router.get("/courses", async (req, res) => {
//   await courseController.all(req, res);
// });

// router.get("/courses/:id", async (req, res) => {
//   await courseController.one(req, res);
// });

// router.post("/courses", async (req, res) => {
//   await courseController.save(req, res);
// });

// router.put("/courses/:id", async (req, res) => {
//   await courseController.update(req, res);
// });

// router.delete("/courses/:id", async (req, res) => {
//   await courseController.remove(req, res);
// });

// router.get("/lecturer-courses/:lecturerId", async (req, res) => {
//   await courseController.lecturerCourses(req, res);
// });

// export default router;

// import { Router } from "express";
// import { CourseController } from "../controller/course.controller";

// const router = Router();
// const controller = new CourseController();

// // GET  /courses
// router.get("/", controller.all.bind(controller));
// // GET  /courses/:id
// router.get("/:id", controller.one.bind(controller));
// // POST /courses
// router.post("/", controller.save.bind(controller));
// // PUT  /courses/:id
// router.put("/:id", controller.update.bind(controller));
// // DELETE /courses/:id
// router.delete("/:id", controller.remove.bind(controller));
// // GET  /courses/lecturer-courses/:lecturerId
// router.get(
//   "/lecturer-courses/:lecturerId",
//   controller.lecturerCourses.bind(controller)
// );

// export default router;

import { Router } from 'express';
import { CourseController } from '../controller/course.controller';

const router = Router();
const controller = new CourseController();

// Debug: log all course routes
router.use((req, _res, next) => {
  console.log(`[COURSE ROUTE] ${req.method} ${req.originalUrl}`);
  next();
});

// GET  /courses
router.get('/', controller.all.bind(controller));

// GET  /courses/:id
router.get('/:id', controller.one.bind(controller));

// POST /courses
router.post('/', controller.save.bind(controller));

// PUT  /courses/:id
router.put('/:id', controller.update.bind(controller));

// DELETE /courses/:id
router.delete('/:id', controller.remove.bind(controller));

// — no more lecturer-courses here! —

export default router;
