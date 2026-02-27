"use server";

import { prisma } from "@/lib/prisma";
import { Priority, Status } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createTask(formData: FormData) {
  const title = formData.get("title") as string;
  const description = (formData.get("description") as string) || null;
  const priority = (formData.get("priority") as Priority) || "MEDIUM";
  const category = (formData.get("category") as string) || null;
  const dueDateStr = formData.get("dueDate") as string;
  const dueDate = dueDateStr ? new Date(dueDateStr) : null;

  await prisma.task.create({
    data: { title, description, priority, category, dueDate },
  });

  redirect("/");
}

export async function updateTask(id: string, formData: FormData) {
  const title = formData.get("title") as string;
  const description = (formData.get("description") as string) || null;
  const priority = (formData.get("priority") as Priority) || "MEDIUM";
  const status = (formData.get("status") as Status) || "TODO";
  const category = (formData.get("category") as string) || null;
  const dueDateStr = formData.get("dueDate") as string;
  const dueDate = dueDateStr ? new Date(dueDateStr) : null;

  await prisma.task.update({
    where: { id },
    data: { title, description, priority, status, category, dueDate },
  });

  redirect("/");
}

export async function deleteTask(id: string) {
  await prisma.task.delete({ where: { id } });
  revalidatePath("/");
}

export async function toggleStatus(id: string) {
  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) return;

  const nextStatus: Record<Status, Status> = {
    TODO: "IN_PROGRESS",
    IN_PROGRESS: "DONE",
    DONE: "TODO",
  };

  await prisma.task.update({
    where: { id },
    data: { status: nextStatus[task.status] },
  });

  revalidatePath("/");
}
