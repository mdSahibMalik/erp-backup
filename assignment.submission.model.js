import mongoose from "mongoose";

const assignmentSubmissionSchema = new mongoose.Schema(
  {
    assignmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Assignments",
      required: true,
    },
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    fileUrl: {
      type: String,
      required: true,
    },
    publicId: {
      type: String,
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
    marksAwarded: {
      type: Number,
    },
    feedback: {
      type: String,
    },
    status: {
      type: String,
      enum: ["Submitted", "Evaluated", "Late", "Resubmitted"],
      default: "Submitted",
    },
  },
  { timestamps: true }
);
assignmentSubmissionSchema.index(
  { studentId: 1, assignmentId: 1 },
  { unique: true }
);
export const AssignmentSubmission = mongoose.model(
  "AssignmentSubmission",
  assignmentSubmissionSchema
);