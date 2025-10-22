import { info } from "@/app/models/teachers";
import { cookies } from "next/headers";
import mongoose from "mongoose";
import { NextResponse } from "next/server";


export async function POST(request) {
    let data = await request.json()

    const exist = await info.exists({
        Username: data.User,
        password: data.password
    })
    if (exist) {
        cookies().set("loggedIn", "true", { httpOnly: false });
        
        // console.log("move to dashboard")
    } else {
        // console.log("no user found")

    }
    // console.log(data)
    return NextResponse.json(exist)
}

