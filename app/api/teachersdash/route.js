import { info } from "@/app/models/teachers";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

let a = mongoose.connect("mongodb+srv://feedbacks:feedbacks@feedbacks.axog5if.mongodb.net/")
export async function POST(request) {
    let data =  await request.json()
    // console.log(data.username)
    
 let k = await info.findOne({Username: data.username})
//  console.log(k.quaries)
 return NextResponse.json([k])
}