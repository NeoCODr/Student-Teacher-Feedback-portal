import mongoose from "mongoose";


const conn = mongoose.createConnection("mongodb+srv://feedback:feedback@feedback.1ed54jv.mongodb.net/",);


const teacherSchema = new mongoose.Schema({
  Username: String,
  password: String,
  quaries: [String],
});


export const info = conn.models.Teacher || conn.model("Teacher", teacherSchema);