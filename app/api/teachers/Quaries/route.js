import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { info } from "@/app/models/teachers";

let a = mongoose.connect("mongodb+srv://feedbacks:feedbacks@feedbacks.axog5if.mongodb.net/")
export async function POST(request) {
    let data = await request.json()
    // console.log(data)
    let find = await info.findOneAndUpdate({Username: data.teachers} , { $push: { quaries: { $each: [data.query], $position: 0 } } } )
    // console.log(find)
    


    
    


return NextResponse.json( "exists")
}