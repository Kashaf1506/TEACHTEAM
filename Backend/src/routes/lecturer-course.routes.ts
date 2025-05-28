// import { Router } from 'express';
// import { LecturerCourseController } from '../controller/lecturer_course.controller';

// const router = Router();
// const controller = new LecturerCourseController();

// // Assign a lecturer to a course
// router.post('/lecturer-courses', (req, res) => controller.assign(req, res));

// // Remove an assignment
// router.delete('/lecturer-courses', (req, res) => controller.remove(req, res));

// // Get only this lecturer’s courses
// router.get('/lecturer-courses/:lecturerId', (req, res) => controller.getByLecturer(req, res));

// export default router;

import { Router } from 'express';
import { LecturerCourseController } from '../controller/lecturer_course.controller';

const router = Router();
const ctrl = new LecturerCourseController();

// Debug: log any hit to this router
router.use('/lecturer-courses', (req, _res, next) => {
  console.log(
    `[LECT-COURSE ROUTE] ${req.method} ${req.originalUrl} → query:${JSON.stringify(
      req.query
    )} body:${JSON.stringify(req.body)}`
  );
  next();
});

// Assign a lecturer to a course
// POST /lecturer-courses
router.post('/lecturer-courses', ctrl.assign.bind(ctrl));

// Remove an assignment
// DELETE /lecturer-courses?lecturerId=…&courseId=…
router.delete('/lecturer-courses', ctrl.remove.bind(ctrl));

// Get only this lecturer’s courses
// GET /lecturer-courses/:lecturerId
router.get('/lecturer-courses/:lecturerId', ctrl.getByLecturer.bind(ctrl));

export default router;
