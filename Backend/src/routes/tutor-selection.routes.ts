import { Router } from "express";
import { TutorSelectionController } from "../controller/tutor_selection.controller";

const router = Router();
const ctrl = new TutorSelectionController();

router.post("/", (req, res) => ctrl.createBulk(req, res));


router.get("/:lecturerId", (req, res) => ctrl.getByLecturer(req, res));

export default router;
