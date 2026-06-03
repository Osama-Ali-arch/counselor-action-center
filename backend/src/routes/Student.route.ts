import { Router } from "express";
import * as studentController from "../controller/Student.controller";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

router.get(
  "/:id/action-center",
  asyncHandler(studentController.getActionCenter),
);

export default router;
