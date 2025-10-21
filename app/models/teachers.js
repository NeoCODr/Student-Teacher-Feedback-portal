import mongoose from "mongoose";


const conn = mongoose.createConnection("mongodb+srv://Feedback:feedback@cluster.c2zhxcs.mongodb.net/", {
});


const teacherSchema = new mongoose.Schema({
  Username: String,
  password: String,
  quaries: [String],
});


export const info = conn.models.Teacher || conn.model("Teacher", teacherSchema);