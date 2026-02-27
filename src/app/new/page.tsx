import TaskForm from "@/components/TaskForm";

export default function NewTaskPage() {
  return (
    <>
      <h1 className="text-xl font-bold text-gray-900 mb-6">新規タスク作成</h1>
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
        <TaskForm />
      </div>
    </>
  );
}
