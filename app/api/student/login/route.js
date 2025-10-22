import mongoose from "mongoose";
import { cookies } from "next/headers";
import { info } from "@/app/models/student";
import { NextResponse } from "next/server";


export async function POST(request) {
    let data = await request.json()

    const exist = await info.exists({
        Username: data.User,
        password: data.password
    })
    if (exist) {
        const cookiestore = cookies();
         cookiestore.set("sloggedIn", "true", { httpOnly: false });
       
        // console.log("move to dashboard")

    } else {
        // console.log("no user found")

    }
    // console.log(data)
    return NextResponse.json(exist)
}

