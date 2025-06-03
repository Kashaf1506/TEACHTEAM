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
