import { Router } from "express";
import {
  getAllStudents,
  getStudentById,
  createStudent,
  deleteStudent,
  updateStudent,
} from "../controllers/studentController.js";
import { celebrate } from "celebrate";
import {
  createStudentSchema,
  getAllStudentSchema,
  studentParamIdSchema,
  updateStudentSchema,
} from "../validations/studentsValidation.js";
import { authenticate } from "../middleware/authenticate.js";

const router = Router();

router.use("/students", authenticate);

router.get("/students", celebrate(getAllStudentSchema), getAllStudents);
router.get(
  "/students/:studentId",
  celebrate(studentParamIdSchema),
  getStudentById,
);
router.post("/students", celebrate(createStudentSchema), createStudent);
router.delete(
  "/students/:studentId",
  celebrate(studentParamIdSchema),
  deleteStudent,
);
router.patch(
  "/students/:studentId",
  celebrate(updateStudentSchema),
  updateStudent,
);

export default router;
