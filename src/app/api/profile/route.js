import { NextResponse } from "next/server";
import { headers } from "next/headers";
export async function GET(request) {
  //   const requestHeaders = new Headers(request.headers);
  //   const authHeader = requestHeaders.get("Authorization");

  //   console.log("Auth Header: ", authHeader);

  const headersList = await headers();
  const authHeader = headersList.get("Authorization");

  console.log("Auth Header: ", authHeader);

    return new Response("<h1>Hello, World!</h1>", {
      headers: {
        "Content-Type": "text/html",
      },
    });

  // const response = NextResponse.json(
  //   {
  //     message: "Hello, World!",
  //   },
  //   {
  //     headers: {
  //       "Content-Type": "application/json",
  //     },
  //   },
  // );

  // return response;
}
