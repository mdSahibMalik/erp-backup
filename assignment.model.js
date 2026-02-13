import mongoose from "mongoose";

const assignmentsSchema = new mongoose.Schema(
  {
    subjectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subject",
      required: true,
    },
    // Assignment for which subject

    teacherId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // Uploaded by which teacher

    fileUrl: {
      type: String,
      required: true,
    },
    publicId: {
      type: String,
    },
    // Cloudflare R2 / S3 URL

    title: {
      type: String,
    },
    description: {
      type: String,
    },
    totalMarks: {
      type: Number,
      required: true,
    },
    deadline: {
      type: Date,
      required: true,
    },
    isActive:{
      type: Boolean,
      default: true,
    }
    // Display name
  },
  { timestamps: true }
);

export const Assignments = mongoose.model("Assignments", assignmentsSchema);


// {
//   _id: ObjectId,
//   title: "DBMS Assignment 1",
//   description: "Normalization questions",
//   subjectId: ObjectId,
//   teacherId: ObjectId,
//   fileUrl: "/uploads/assignment1.pdf",
//   totalMarks: 20,
//   deadline: Date,
//   status: "Active"
// }