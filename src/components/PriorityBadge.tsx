import { Priority } from "@prisma/client";

const config: Record<Priority, { label: string; className: string }> = {
  HIGH: { label: "高", className: "bg-red-50 text-red-700 ring-red-200" },
  MEDIUM: { label: "中", className: "bg-yellow-50 text-yellow-700 ring-yellow-200" },
  LOW: { label: "低", className: "bg-blue-50 text-blue-700 ring-blue-200" },
};

export default function PriorityBadge({ priority }: { priority: Priority }) {
  const { label, className } = config[priority];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ring-1 ring-inset ${className}`}>
      {label}
    </span>
  );
}
