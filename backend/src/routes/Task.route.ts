import { Router } from "express";
import * as taskController from "../controller/Task.controller";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

router.patch(
  "/:taskId/status",
  asyncHandler(taskController.updateTaskStatus),
);

export default router;
