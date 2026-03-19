import { NextResponse } from "next/server";

// TEMP in-memory DB (same file)
let users = [
  {
    id: 1,
    name: "Harshith Murali",
    age: 20,
    email: "harshith@example.com",
  },
];

export async function POST(request) {
  try {
    const { name, email, age } = await request.json();

    // validation
    if (!name || !email || !age) {
      return NextResponse.json(
        {
          success: false,
          error: "Name, email, age are required",
        },
        { status: 400 }
      );
    }

    // check duplicate email
    const emailExists = users.find((user) => user.email === email);

    if (emailExists) {
      return NextResponse.json(
        {
          success: false,
          error: "User with this email already exists",
        },
        { status: 409 }
      );
    }

    // create user
    const newUser = {
      id: users.length + 1,
      name,
      email,
      age,
    };

    users.push(newUser);

    return NextResponse.json(
      {
        success: true,
        data: newUser,
        message: "User added",
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 }
    );
  }
}