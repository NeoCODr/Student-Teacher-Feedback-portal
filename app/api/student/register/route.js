import mongoose from "mongoose";
import { info } from "@/app/models/student";

import { NextResponse } from "next/server";



// let a = mongoose.connect("mongodb://localhost:27017/Students");


export async function POST(request) {
    let data = await request.json()
    const exists = await info.exists({ 
        Username : data.User,
        password: data.password})

    if (exists) {
        // console.log("username exist")
    } else {
        
        let new_data = new info({
            Username: data.User ,
            password: data.password})
    
            await new_data.save()
            // console.log(new_data)
        
    }

    return NextResponse.json( exists)
}