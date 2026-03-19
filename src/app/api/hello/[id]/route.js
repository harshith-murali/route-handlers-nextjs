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

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    const userId = parseInt(id)

    const user = users.find((u) => u.id === userId);

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: user,
      total: users.length,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to get user",
      },
      { status: 500 }
    );
  }
}