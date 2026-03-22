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

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const userId = parseInt(id);

    const userIndex = users.findIndex((u) => u.id === userId);

    if (userIndex === -1) {
      return NextResponse.json(
        { success: false, error: "User Not Found :(" },
        { status: 404 }
      );
    }

    const { name, email, age } = await request.json();

    if (!name || !email || !age) {
      return NextResponse.json(
        { success: false, error: "All fields required" },
        { status: 400 }
      );
    }

    // Fix: exclude current user from email check
    const emailExists = users.find(
      (u) => u.email === email && u.id !== userId
    );

    if (emailExists) {
      return NextResponse.json(
        { success: false, error: "Email already exists" },
        { status: 409 }
      );
    }

    users[userIndex] = {
      id: userId,
      name,
      email,
      age,
    };

    return NextResponse.json(
      { success: true, message: "User updated successfully" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}