import mongoose from "mongoose";


const conn = mongoose.createConnection("mongodb+srv://Feedback:feedback@cluster.c2zhxcs.mongodb.net/", {
});


const StudentSchema = new mongoose.Schema({
  Username: String,
  password: String,
});


export const info = conn.models.Student || conn.model("Student", StudentSchema);