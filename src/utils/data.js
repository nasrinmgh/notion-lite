export const DEFAULT_LABELS = ["Work", "Home", "School", "Fun"];

const VALID_STATUSES = new Set(["todo", "in-progress", "completed"]);
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const isPlainObject = (value) =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isValidDate = (value) => {
  if (!DATE_RE.test(value)) return false;

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
};

export const createId = () => {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const invalid = (message) => {
  throw new Error(message);
};

const readString = (value, field, strict, fallback = "") => {
  if (value == null) return fallback;
  if (typeof value !== "string") {
    if (strict) invalid(`Invalid ${field}`);
    return fallback;
  }
  return value;
};

const normalizeLabelList = (value, strict) => {
  if (!Array.isArray(value)) {
    if (strict) invalid("Invalid labels");
    return [...DEFAULT_LABELS];
  }

  const seen = new Set();
  const labels = [];

  for (const rawLabel of value) {
    if (typeof rawLabel !== "string") {
      if (strict) invalid("Invalid label");
      continue;
    }

    const label = rawLabel.trim();
    if (!label) {
      if (strict) invalid("Invalid label");
      continue;
    }

    const key = label.toLowerCase();
    if (seen.has(key)) continue;

    seen.add(key);
    labels.push(label);
  }

  return labels;
};

const normalizeChecklist = (value, strict) => {
  if (value == null) return [];
  if (!Array.isArray(value)) {
    if (strict) invalid("Invalid checklist");
    return [];
  }

  const seenIds = new Set();
  const checklist = [];

  for (const rawItem of value) {
    if (!isPlainObject(rawItem)) {
      if (strict) invalid("Invalid checklist item");
      continue;
    }

    const rawText = rawItem.text;
    if (typeof rawText !== "string" || !rawText.trim()) {
      if (strict) invalid("Invalid checklist item");
      continue;
    }

    let done = false;
    if (rawItem.done != null) {
      if (typeof rawItem.done !== "boolean") {
        if (strict) invalid("Invalid checklist item");
        done = Boolean(rawItem.done);
      } else {
        done = rawItem.done;
      }
    }

    let id =
      typeof rawItem.id === "string" && rawItem.id.trim()
        ? rawItem.id
        : createId();
    if (seenIds.has(id)) id = createId();
    seenIds.add(id);

    checklist.push({
      id,
      text: rawText.trim(),
      done,
    });
  }

  return checklist;
};

const normalizeTask = (rawTask, { strict, labelLookup }) => {
  if (!isPlainObject(rawTask)) {
    if (strict) invalid("Invalid task");
    return null;
  }

  const title = readString(rawTask.title, "title", strict);
  const description = readString(rawTask.description, "description", strict);

  let status = rawTask.status == null ? "todo" : rawTask.status;
  if (status === "") status = "todo";
  if (!VALID_STATUSES.has(status)) {
    if (strict) invalid("Invalid status");
    status = "todo";
  }

  let dueDate = rawTask.dueDate == null ? "" : rawTask.dueDate;
  if (
    typeof dueDate !== "string" ||
    (dueDate !== "" && !isValidDate(dueDate))
  ) {
    if (strict) invalid("Invalid due date");
    dueDate = "";
  }

  let isPinned = false;
  if (rawTask.isPinned != null) {
    if (typeof rawTask.isPinned !== "boolean") {
      if (strict) invalid("Invalid pinned value");
      isPinned = Boolean(rawTask.isPinned);
    } else {
      isPinned = rawTask.isPinned;
    }
  }

  let createdAt = 0;
  if (rawTask.createdAt != null) {
    if (typeof rawTask.createdAt !== "number" || !Number.isFinite(rawTask.createdAt)) {
      if (strict) invalid("Invalid creation time");
      createdAt = 0;
    } else {
      createdAt = rawTask.createdAt;
    }
  }

  let id =
    typeof rawTask.id === "string" && rawTask.id.trim()
      ? rawTask.id
      : createId();

  const labels = [];
  const rawLabels = rawTask.labels == null ? [] : rawTask.labels;
  if (!Array.isArray(rawLabels)) {
    if (strict) invalid("Invalid task labels");
  } else {
    const seenLabels = new Set();
    for (const rawLabel of rawLabels) {
      if (typeof rawLabel !== "string") {
        if (strict) invalid("Invalid task label");
        continue;
      }

      const trimmed = rawLabel.trim();
      if (!trimmed) {
        if (strict) invalid("Invalid task label");
        continue;
      }

      const canonical = labelLookup
        ? labelLookup.get(trimmed.toLowerCase())
        : trimmed;
      if (!canonical) continue;

      const key = canonical.toLowerCase();
      if (seenLabels.has(key)) continue;
      seenLabels.add(key);
      labels.push(canonical);
    }
  }

  return {
    id,
    title,
    description,
    createdAt,
    isPinned,
    labels,
    dueDate,
    checklist: normalizeChecklist(rawTask.checklist, strict),
    status,
  };
};

export const normalizeStoredTasks = (value) => {
  if (!Array.isArray(value)) return [];

  const seenIds = new Set();
  const tasks = [];

  for (const rawTask of value) {
    const task = normalizeTask(rawTask, { strict: false, labelLookup: null });
    if (!task) continue;

    if (seenIds.has(task.id)) task.id = createId();
    seenIds.add(task.id);
    tasks.push(task);
  }

  return tasks;
};

export const normalizeStoredLabels = (value) =>
  normalizeLabelList(value, false);

export const parseBackup = (data) => {
  if (!isPlainObject(data)) invalid("Invalid backup");
  if (!Array.isArray(data.tasks) || !Array.isArray(data.labels)) {
    invalid("Invalid backup");
  }

  const labels = normalizeLabelList(data.labels, true);
  const labelLookup = new Map(
    labels.map((label) => [label.toLowerCase(), label]),
  );

  const seenIds = new Set();
  const tasks = data.tasks.map((rawTask) => {
    const task = normalizeTask(rawTask, { strict: true, labelLookup });
    if (seenIds.has(task.id)) {
      task.id = createId();
    }
    seenIds.add(task.id);
    return task;
  });

  return { tasks, labels };
};
