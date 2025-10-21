import mongoose from "mongoose";


const conn = mongoose.createConnection("mongodb+srv://feedbacks:feedbacks@feedbacks.axog5if.mongodb.net/", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});


const StudentSchema = new mongoose.Schema({
  Username: String,
  password: String,
});


export const info = conn.models.Student || conn.model("Student", StudentSchema);