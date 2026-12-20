import React from "react";
import { PageName } from "../ui/PageName";

export const ProductivityPage = ({ tasks }) => {
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "completed",
  ).length;

  const remainingTasks = totalTasks - completedTasks;

  const productivity =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const statusCounts = {
    todo: tasks.filter((task) => (task.status || "todo") === "todo").length,

    inProgress: tasks.filter((task) => task.status === "in-progress").length,

    completed: completedTasks,
  };

  const getPercentage = (count) =>
    totalTasks === 0 ? 0 : Math.round((count / totalTasks) * 100);

  const statuses = [
    {
      label: "To do",
      count: statusCounts.todo,
      color: "bg-slate-400",
    },
    {
      label: "In progress",
      count: statusCounts.inProgress,
      color: "bg-blue-500",
    },
    {
      label: "Completed",
      count: statusCounts.completed,
      color: "bg-green-500",
    },
  ];

  const card = "rounded-xl border border-base-300 bg-base-100 p-5";
  return (
    <div className="w-full flex flex-col gap-6">
      <PageName
        title="Productivity"
        description="Track how your tasks are progressing."
      />
      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="{card} rounded-xl p-5">
          <p className="text-sm opacity-70">Total tasks</p>
          <p className="text-3xl font-bold mt-2">{totalTasks}</p>
        </div>

        <div className="{card} rounded-xl p-5">
          <p className="text-sm opacity-70">Completed</p>
          <p className="text-3xl font-bold mt-2">{completedTasks}</p>
        </div>

        <div className="{card} rounded-xl p-5">
          <p className="text-sm opacity-70">Remaining</p>
          <p className="text-3xl font-bold mt-2">{remainingTasks}</p>
        </div>
      </div>
      {/* Overall progress */}
      <div className="{card} rounded-xl p-5 mt-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="font-semibold">Overall progress</h3>
            <p className="text-sm opacity-60 mt-1">Completed tasks</p>
          </div>

          <span className="text-2xl font-bold text-indigo-600">
            {productivity}%
          </span>
        </div>

        <div className="w-full h-4 bg-base-300 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-600 rounded-full transition-all duration-500"
            style={{ width: `${productivity}%` }}
          />
        </div>

        <div className="flex justify-between text-xs opacity-60 mt-3">
          <span>{completedTasks} completed</span>
          <span>{remainingTasks} remaining</span>
        </div>
      </div>
      {/* Task distribution */}
      <div className="{card} rounded-xl p-5 mt-6">
        <h3 className="font-semibold mb-5">Task distribution</h3>

        {statuses.map((status) => (
          <div key={status.label} className="mb-5 last:mb-0">
            <div className="flex justify-between text-sm mb-2">
              <span className="font-medium">{status.label}</span>

              <span className="opacity-70">
                {status.count} ({getPercentage(status.count)}%)
              </span>
            </div>

            <div className="w-full h-3 bg-base-300 rounded-full overflow-hidden">
              <div
                className={`${status.color} h-full rounded-full transition-all duration-300`}
                style={{
                  width: `${getPercentage(status.count)}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
