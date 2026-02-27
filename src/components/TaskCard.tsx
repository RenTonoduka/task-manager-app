import Link from "next/link";
import { Task } from "@prisma/client";
import PriorityBadge from "./PriorityBadge";
import CategoryBadge from "./CategoryBadge";
import DeleteButton from "./DeleteButton";
import StatusButton from "./StatusButton";

const statusConfig = {
  TODO: { label: "未着手", className: "bg-gray-100 text-gray-600" },
  IN_PROGRESS: { label: "進行中", className: "bg-blue-100 text-blue-700" },
  DONE: { label: "完了", className: "bg-green-100 text-green-700" },
} as const;

function formatDate(date: Date | null) {
  if (!date) return null;
  const d = new Date(date);
  return d.toLocaleDateString("ja-JP", { month: "short", day: "numeric" });
}

function isOverdue(date: Date | null, status: string) {
  if (!date || status === "DONE") return false;
  return new Date(date) < new Date(new Date().toDateString());
}

export default function TaskCard({ task }: { task: Task }) {
  const status = statusConfig[task.status];
  const overdue = isOverdue(task.dueDate, task.status);

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-100 p-4 hover:shadow-md transition-shadow ${task.status === "DONE" ? "opacity-60" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <StatusButton id={task.id} status={task.status} />
            <Link
              href={`/${task.id}/edit`}
              className={`font-medium text-gray-900 hover:text-blue-600 transition-colors truncate ${task.status === "DONE" ? "line-through" : ""}`}
            >
              {task.title}
            </Link>
          </div>

          {task.description && (
            <p className="text-sm text-gray-500 mt-1 line-clamp-2 ml-8">
              {task.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2 mt-2 ml-8">
            <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${status.className}`}>
              {status.label}
            </span>
            <PriorityBadge priority={task.priority} />
            <CategoryBadge category={task.category} />
            {task.dueDate && (
              <span className={`text-xs ${overdue ? "text-red-600 font-medium" : "text-gray-500"}`}>
                {overdue && "⚠ "}期限: {formatDate(task.dueDate)}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <Link
            href={`/${task.id}/edit`}
            className="text-gray-400 hover:text-blue-500 transition-colors"
            title="編集"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </Link>
          <DeleteButton id={task.id} />
        </div>
      </div>
    </div>
  );
}
