import { NextResponse } from "next/server";
import {cookies} from "next/headers"
export async function GET(request) {

    // read cookie from request
    // const theme = request.cookies.get("theme")
    // console.log(theme)

    const cookieStore = await cookies()
    
    const resultsPerPage = cookieStore.get("resultsPerPage")
    console.log(resultsPerPage)

    cookieStore.set("score" , "100");

    const score = cookieStore.get("score")
    console.log(score)

    cookieStore.delete(score)

    return new Response("Setting Cookie!", {
        headers: {
            // "Set-Cookie": "theme=dark",
            "Set-Cookie" : "resultsPerPage=20"
        },
    })
}