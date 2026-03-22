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

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const userId = parseInt(id);

    // Find correct index
    const userIndex = users.findIndex((u) => u.id === userId);

    if (userIndex === -1) {
      return NextResponse.json(
        { success: false, error: "User not found" },
        { status: 404 }
      );
    }

    const body = await request.json();

    if (body.id) {
      return NextResponse.json(
        { success: false, error: "Cannot update user ID" },
        { status: 400 }
      );
    }

    // Optional: email uniqueness check
    if (body.email) {
      const emailExists = users.find(
        (u) => u.email === body.email && u.id !== userId
      );

      if (emailExists) {
        return NextResponse.json(
          { success: false, error: "Email already exists" },
          { status: 409 }
        );
      }
    }

    // Update user partially
    users[userIndex] = {
      ...users[userIndex],
      ...body,
    };

    return NextResponse.json(
      {
        success: true,
        message: "User updated successfully",
        data: users[userIndex],
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}