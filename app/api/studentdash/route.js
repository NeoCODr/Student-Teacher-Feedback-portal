import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { info } from "@/app/models/teachers";

let a = mongoose.connect("mongodb+srv://feedbacks:feedbacks@feedbacks.axog5if.mongodb.net/")
export async function POST(request) {
    let data = await info.find({})
    console.log(data)
    let b = await request.json()
    // console.log(b)
    
    return NextResponse.json(data)
}