import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Prisma, Status, Priority } from "@prisma/client";
import TaskList from "@/components/TaskList";
import FilterBar from "@/components/FilterBar";
import { Suspense } from "react";

type SearchParams = Promise<{
  status?: string;
  priority?: string;
  category?: string;
  q?: string;
}>;

export default async function Home({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const { status, priority, category, q } = params;

  const where: Prisma.TaskWhereInput = {};

  if (status && Object.values(Status).includes(status as Status)) {
    where.status = status as Status;
  }
  if (priority && Object.values(Priority).includes(priority as Priority)) {
    where.priority = priority as Priority;
  }
  if (category) {
    where.category = category;
  }
  if (q) {
    where.OR = [
      { title: { contains: q, mode: "insensitive" } },
      { description: { contains: q, mode: "insensitive" } },
    ];
  }

  const [tasks, categories] = await Promise.all([
    prisma.task.findMany({
      where,
      orderBy: [
        { priority: "asc" },
        { dueDate: { sort: "asc", nulls: "last" } },
        { createdAt: "desc" },
      ],
    }),
    prisma.task
      .findMany({
        where: { category: { not: null } },
        select: { category: true },
        distinct: ["category"],
      })
      .then((rows) => rows.map((r) => r.category).filter(Boolean) as string[]),
  ]);

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-bold text-gray-900">タスク一覧</h1>
        <Link
          href="/new"
          className="inline-flex items-center gap-1 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          新規作成
        </Link>
      </div>

      <Suspense fallback={null}>
        <FilterBar categories={categories} />
      </Suspense>

      <TaskList tasks={tasks} />

      <div className="mt-4 text-center text-xs text-gray-400">
        {tasks.length} 件のタスク
      </div>
    </>
  );
}
