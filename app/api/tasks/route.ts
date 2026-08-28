import { NextResponse } from "next/server";
import { tasks } from "@/data/tasks";

export async function GET() {
  return NextResponse.json(
    {
      tasks,
      message: "Get all tasks",
    },
    {
      status: 200,
    },
  );
}

export async function POST(request: Request) {
  const body = await request.json();

  if (
    !body.title &&   
    typeof body.completed !== "boolean"
  ) {
    return NextResponse.json({ message: "Invalid task data" }, { status: 400 });
  }

  const newTask = {
    id: tasks.length + 1,
    title: body.title,
    completed: body.completed,
  };

  tasks.push(newTask);

  return NextResponse.json(
    { newTask, message: "Task created successfully" },
    { status: 201 },
  );
}
