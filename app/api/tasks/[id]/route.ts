import { NextResponse } from "next/server"
import { tasks } from "@/data/tasks";


export async function GET(request: Request,{ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const task = tasks.find((t) => t.id === parseInt(id));

    if (!task) {
        return NextResponse.json(
            { message: "Task not found" },
            { status: 404 }
        );
    }

    return NextResponse.json(
        { task, message: "Get task by ID" },
        { status: 200 }
    );
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const taskIndex = tasks.findIndex(
    (t) => t.id === parseInt(id)
  );

  if (taskIndex === -1) {
    return NextResponse.json(
      { message: "Task not found" },
      { status: 404 }
    );
  }

  tasks.splice(taskIndex, 1);

  return NextResponse.json(
    { message: "Task deleted successfully" },
    { status: 200 }
  );
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  
  const task = tasks.find((t) => t.id === parseInt(id));

  if (!task) {
    return NextResponse.json(
      { message: "Task not found" },
      { status: 404 }
    );
  }
  task.title = body.title ?? task.title;
  task.completed = body.completed ?? task.completed;
  return NextResponse.json(
    { task, message: "Task updated successfully" },
    { status: 200 }
  );
}