import {
  CircleCheckBig,
  CircleDashed,
  Clock,
  Files,
  ListTodo,
} from "lucide-react";
import { PageName } from "../ui/PageName";
import { BearCatch } from "./BearCatch";
import "./ProductivityPage.css";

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
      tone: "todo",
      icon: CircleDashed,
    },
    {
      label: "In progress",
      count: statusCounts.inProgress,
      tone: "progress",
      icon: Clock,
    },
    {
      label: "Completed",
      count: statusCounts.completed,
      tone: "done",
      icon: CircleCheckBig,
    },
  ];

  const metrics = [
    {
      number: "01",
      label: "Total tasks",
      value: totalTasks,
      note: "on the desk",
      icon: Files,
      tone: "butter",
    },
    {
      number: "02",
      label: "Completed",
      value: completedTasks,
      note: "closed out",
      icon: CircleCheckBig,
      tone: "sage",
    },
    {
      number: "03",
      label: "Remaining",
      value: remainingTasks,
      note: "still in motion",
      icon: ListTodo,
      tone: "sky",
    },
  ];

  return (
    <div className="page page--productivity">
      <PageName
        eyebrow="Desk / Productivity"
        title={
          <>
            The progress <em>ledger.</em>
          </>
        }
        description="A plain-spoken tally of what is finished, what is still moving and what has barely been started."
        aside={
          <div className="paper-stamp" aria-hidden="true">
            <span className="paper-stamp__inner">
              <span>desk</span>
              <strong>Tally</strong>
              <span>snapshot</span>
            </span>
          </div>
        }
      />

      {/* Summary ledger */}
      <section className="ledger-stats" aria-label="Task totals">
        {metrics.map(({ number, label, value, note, icon, tone }, index) => {
          const Icon = icon;

          return (
            <article
              key={label}
              className="ledger-stat"
              data-tone={tone}
              style={{ "--stat-order": index }}
            >
              <div className="ledger-stat__top">
                <span className="ledger-stat__number" aria-hidden="true">
                  {number}
                </span>
                <span className="ledger-stat__icon" aria-hidden="true">
                  <Icon size={18} />
                </span>
              </div>

              <p className="ledger-stat__value">{value}</p>

              <div className="ledger-stat__bottom">
                <h2>{label}</h2>
                <span>{note}</span>
              </div>
            </article>
          );
        })}
      </section>

      <BearCatch completedTasks={completedTasks} totalTasks={totalTasks} />

      <div className="ledger-grid">
        {/* Overall progress */}
        <section className="ledger-panel" aria-labelledby="progress-title">
          <div className="ledger-panel__head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow__rule" aria-hidden="true" />
                Tally / 01
              </p>
              <h2 id="progress-title">Overall progress</h2>
            </div>
            <span className="ledger-panel__tag">Completion</span>
          </div>

          <div className="score-body">
            <div
              className="score-dial"
              style={{ "--score": `${productivity * 3.6}deg` }}
              role="img"
              aria-label={`${productivity}% of tasks are completed`}
            >
              <div className="score-dial__inner">
                <span className="score-dial__value">
                  {productivity}
                  <sup>%</sup>
                </span>
                <span className="score-dial__caption">
                  {completedTasks} of {totalTasks} finished
                </span>
              </div>
            </div>

            <div className="score-details">
              <div className="score-details__head">
                <strong>Completed tasks</strong>
                <span>{productivity}%</span>
              </div>

              <div
                className="score-bar"
                role="progressbar"
                aria-label="Overall completion"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={productivity}
              >
                <span style={{ width: `${productivity}%` }} />
              </div>

              <div className="score-legend">
                <span>
                  <i className="score-legend__dot score-legend__dot--done" />
                  {completedTasks} completed
                </span>
                <span>
                  <i className="score-legend__dot score-legend__dot--left" />
                  {remainingTasks} remaining
                </span>
              </div>

              <p className="score-note">
                A little every day fills the page.
              </p>
            </div>
          </div>
        </section>

        {/* Task distribution */}
        <section
          className="ledger-panel ledger-panel--split"
          aria-labelledby="distribution-title"
        >
          <div className="ledger-panel__head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow__rule" aria-hidden="true" />
                Tally / 02
              </p>
              <h2 id="distribution-title">Task distribution</h2>
            </div>
            <span className="ledger-panel__tag">By status</span>
          </div>

          <div className="split-list">
            {statuses.map((status) => {
              const Icon = status.icon;
              const percentage = getPercentage(status.count);

              return (
                <div
                  key={status.label}
                  className="split-row"
                  data-tone={status.tone}
                >
                  <div className="split-row__head">
                    <span className="split-row__label">
                      <span className="split-row__icon" aria-hidden="true">
                        <Icon size={14} />
                      </span>
                      {status.label}
                    </span>

                    <span className="split-row__figure">
                      {status.count}
                      <small>{percentage}%</small>
                    </span>
                  </div>

                  <div
                    className="split-track"
                    role="progressbar"
                    aria-label={`${status.label}: ${status.count} of ${totalTasks}, ${percentage}%`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={percentage}
                  >
                    <span
                      className="split-track__fill"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <p className="ledger-panel__foot">
            Counts are rounded to the nearest percent, so the three bars may
            not quite add up to 100.
          </p>
        </section>
      </div>
    </div>
  );
};
