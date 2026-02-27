"use client";

import { toggleStatus } from "@/actions/task";
import { Status } from "@prisma/client";

const icons: Record<Status, { color: string; icon: React.ReactNode }> = {
  TODO: {
    color: "text-gray-300 hover:text-blue-400",
    icon: <circle cx="12" cy="12" r="9" strokeWidth={2} fill="none" />,
  },
  IN_PROGRESS: {
    color: "text-blue-400 hover:text-green-500",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" strokeWidth={2} fill="none" />
        <path d="M12 7v5l3 3" strokeWidth={2} strokeLinecap="round" />
      </>
    ),
  },
  DONE: {
    color: "text-green-500 hover:text-gray-400",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" strokeWidth={2} fill="currentColor" fillOpacity={0.1} />
        <path d="M9 12l2 2 4-4" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </>
    ),
  },
};

export default function StatusButton({ id, status }: { id: string; status: Status }) {
  const { color, icon } = icons[status];
  return (
    <button
      onClick={() => toggleStatus(id)}
      className={`shrink-0 ${color} transition-colors`}
      title="ステータス切替"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" stroke="currentColor">
        {icon}
      </svg>
    </button>
  );
}
