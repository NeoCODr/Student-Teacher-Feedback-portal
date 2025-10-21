import mongoose from "mongoose";


const conn = mongoose.createConnection("mongodb+srv://feedbacks:feedbacks@feedbacks.axog5if.mongodb.net/", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});


const teacherSchema = new mongoose.Schema({
  Username: String,
  password: String,
  quaries: [String],
});


export const info = conn.models.Teacher || conn.model("Teacher", teacherSchema);