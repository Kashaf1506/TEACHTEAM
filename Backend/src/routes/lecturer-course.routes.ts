import { Router } from 'express';
import { LecturerCourseController } from '../controller/lecturer_course.controller';

const router = Router();
const controller = new LecturerCourseController();

// Assign a lecturer to a course
router.post('/lecturer-courses', (req, res) => controller.assign(req, res));

// Remove an assignment
router.delete('/lecturer-courses', (req, res) => controller.remove(req, res));

// Get only this lecturer’s courses
router.get('/lecturer-courses/:lecturerId', (req, res) => controller.getByLecturer(req, res));

export default router;
