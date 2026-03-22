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

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const userId = parseInt(id);

    const userIndex = users.findIndex((u) => u.id === userId);

    if (userIndex === -1) {
      return NextResponse.json({
        success: "false",
        error: "User doesnt exist",
        status: 404,
      });
    }

    const deletedUser = users[userIndex]
    users.splice(userIndex , 1)

    return NextResponse.json({
        success: "true",
        error: "Deleted user",
        status: 201,
      });

  } catch (error) {
    return NextResponse.json({
      success: "false",
      error: "server error",
      status: 500,
    });
  }
}
