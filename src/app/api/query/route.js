import { NextResponse } from "next/server";

export const users = [
  {
    id: 1,
    name: "Harshith Murali",
    age: 20,
    email: "harshith@example.com",
  },
  {
    id: 2,
    name: "Rohit Sharma",
    age: 28,
    email: "rohit@example.com",
  },
  {
    id: 3,
    name: "Ananya Singh",
    age: 24,
    email: "ananya@example.com",
  },
];

export async function GET(request) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const name = searchParams.get("name");

    if (name) {
      const filteredUsers = users.filter((u) =>
        u.name.toLowerCase().includes(name.toLowerCase())
      );

      return NextResponse.json({
        success: true,
        data: filteredUsers,
      });
    }

    // if no query param → return all users
    return NextResponse.json({
      success: true,
      data: users,
    });

  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to get users",
      },
      { status: 500 }
    );
  }
}