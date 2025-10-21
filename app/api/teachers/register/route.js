import mongoose from "mongoose";
import { info } from "@/app/models/teachers";
import { NextResponse } from "next/server";
// const conn = mongoose.createConnection("mongodb://localhost:27017/Teachers");


export async function POST(request) {

    const data = await request.json()
    const exists = await info.exists({
        Username: data.User,
        password: data.password
    })

    if (exists) {
        // console.log("Username already exist")

    } else {

        let new_data = new info({
            Username: data.User,
            password: data.password
        })

        await new_data.save()
        // console.log(new_data)

    }

    return NextResponse.json(exists)
}