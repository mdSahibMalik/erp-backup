import expres from "express";
import {
  markAttendance,
  uploadNotes,
  viewStudentAttendanceDetails,
  viewClassSubjectStats,
  uploadAssignments,
} from "../controllers/teachers.controllers.js";
import { isAuthenticate } from "../../middleware/isAuthenticate.js";
import roleBaseAuthenticate from "../../middleware/roleBaseAuthenticate.js";
import { upload } from "../../middleware/multer.js";

const teacherRouter = expres.Router();
teacherRouter.post(
  "/mark-attendance",
  isAuthenticate,
  roleBaseAuthenticate("teacher", "hod", "admin"),
  markAttendance,
);


teacherRouter.post(
  "/view-student-attendance-stats",
  isAuthenticate,
  roleBaseAuthenticate("teacher", "hod", "admin"),
  viewStudentAttendanceDetails,
);
teacherRouter.post(
  "/view-subject-full-attendance",
  isAuthenticate,
  roleBaseAuthenticate("teacher", "hod", "admin"),
  viewClassSubjectStats,
);
teacherRouter.post(
  "/upload-notes",
  isAuthenticate,
  roleBaseAuthenticate("teacher", "hod", "admin"),
  upload.single("notes"),
  uploadNotes,
);
//! assignments uploads and verify and view submission

teacherRouter.post(
  "/upload-assignments",
  isAuthenticate,
  roleBaseAuthenticate("teacher", "hod", "admin"),
  upload.single("assignment"),
  uploadAssignments,
);

export default teacherRouter;
