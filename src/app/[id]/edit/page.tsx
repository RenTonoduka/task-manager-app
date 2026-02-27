import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import TaskForm from "@/components/TaskForm";

type Params = Promise<{ id: string }>;

export default async function EditTaskPage({ params }: { params: Params }) {
  const { id } = await params;
  const task = await prisma.task.findUnique({ where: { id } });

  if (!task) notFound();

  return (
    <>
      <h1 className="text-xl font-bold text-gray-900 mb-6">タスク編集</h1>
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
        <TaskForm task={task} />
      </div>
    </>
  );
}
