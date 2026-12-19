export const ALLOWED_STATUSES = ["BACKLOG", "READY", "IN_PROGRESS", "REVIEW", "VERIFIED", "DONE", "BLOCKED"];
const TRANSITIONS = {
  BACKLOG: ["READY", "BLOCKED"],
  READY: ["IN_PROGRESS", "BLOCKED"],
  IN_PROGRESS: ["REVIEW", "BLOCKED"],
  REVIEW: ["IN_PROGRESS", "VERIFIED", "BLOCKED"],
  VERIFIED: ["DONE", "BLOCKED"],
  BLOCKED: ["READY"],
  DONE: [],
};

function safeRepoPath(value) {
  return typeof value === "string"
    && value.length > 0
    && !value.startsWith("/")
    && !value.startsWith("\\")
    && !value.includes("\\")
    && !value.split("/").some((part) => part === "" || part === "." || part === "..");
}

export function validateTaskRecord(task, agents) {
  const errors = [];
  if (!task || typeof task !== "object" || Array.isArray(task)) return ["Task must be an object."];
  if (!task.id || !/^NEX-[A-Z0-9-]+$/.test(task.id)) errors.push("Task id must use NEX- prefix.");
  if (!agents.has(task.agent_id)) errors.push("Unknown accountable agent.");
  if (!agents.has(task.reviewer)) errors.push("Unknown reviewer.");
  if (task.agent_id === task.reviewer) errors.push("Self-review is prohibited.");
  if (!task.goal || !task.output || !Array.isArray(task.acceptance) || task.acceptance.length === 0) errors.push("Goal, output and acceptance criteria are required.");
  if (!Array.isArray(task.scope_paths) || task.scope_paths.length === 0) errors.push("At least one scope path is required.");
  else if (task.scope_paths.some((p) => !safeRepoPath(p))) errors.push("Scope paths must be safe repository-relative POSIX paths without traversal.");
  if (task.target_branch !== "ai-upgrade/phase-0-foundation") errors.push("Task target must remain on the isolated upgrade branch.");
  if (task.production_access || task.remote_d1_migration || task.deploy || task.external_spend) errors.push("Production, remote D1, deployment and spend actions are blocked.");
  if (!ALLOWED_STATUSES.includes(task.status)) errors.push("Unknown task status.");
  if (task.dependencies !== undefined && (!Array.isArray(task.dependencies) || task.dependencies.some((id) => typeof id !== "string" || !/^NEX-[A-Z0-9-]+$/.test(id)))) errors.push("Dependencies must be an array of valid NEX task IDs.");
  if (Array.isArray(task.dependencies)) {
    if (new Set(task.dependencies).size !== task.dependencies.length) errors.push("Duplicate dependencies are not allowed.");
    if (task.dependencies.includes(task.id)) errors.push("A task cannot depend on itself.");
  }
  return errors;
}

export function validateTaskSet(tasks, agents) {
  if (!Array.isArray(tasks)) return ["Task queue must be an array."];
  const errors = tasks.flatMap((task) => validateTaskRecord(task, agents).map((error) => (task?.id || "UNKNOWN") + ": " + error));
  const ids = new Set();
  for (const task of tasks) {
    if (ids.has(task?.id)) errors.push((task?.id || "UNKNOWN") + ": duplicate task ID.");
    ids.add(task?.id);
  }
  for (const task of tasks) {
    for (const dependencyId of Array.isArray(task?.dependencies) ? task.dependencies : []) {
      if (!ids.has(dependencyId)) errors.push((task.id || "UNKNOWN") + ": missing dependency " + dependencyId + ".");
    }
  }
  const byId = new Map(tasks.map((task) => [task?.id, task]));
  const visiting = new Set();
  const visited = new Set();
  function visit(id) {
    if (visiting.has(id)) return true;
    if (visited.has(id)) return false;
    visiting.add(id);
    const task = byId.get(id);
    for (const dependency of Array.isArray(task?.dependencies) ? task.dependencies : []) {
      if (byId.has(dependency) && visit(dependency)) return true;
    }
    visiting.delete(id);
    visited.add(id);
    return false;
  }
  for (const id of ids) {
    if (visit(id)) {
      errors.push("Task dependencies contain a cycle.");
      break;
    }
  }
  return errors;
}

export function dependenciesSatisfied(task, tasks) {
  const dependencies = task.dependencies ?? [];
  return dependencies.every((dependencyId) => tasks.some((candidate) => candidate.id === dependencyId && candidate.status === "DONE"));
}

export function transitionTask(task, nextStatus, actorId, agents) {
  if (!ALLOWED_STATUSES.includes(nextStatus)) throw new Error("Unknown status.");
  if (!agents.has(actorId)) throw new Error("Unknown actor.");
  if (!TRANSITIONS[task.status]?.includes(nextStatus)) throw new Error("Invalid transition: " + task.status + " -> " + nextStatus);
  if (nextStatus === "IN_PROGRESS" && actorId !== task.agent_id) throw new Error("Only the accountable agent can start this task.");
  if (nextStatus === "REVIEW" && actorId !== task.agent_id) throw new Error("Only the accountable agent can submit work for review.");
  if (nextStatus === "VERIFIED" && actorId !== task.reviewer) throw new Error("Only the assigned independent reviewer can verify this task.");
  if (nextStatus === "DONE" && actorId !== "AG01") throw new Error("Only the Chief of Staff can close a verified task.");
  if (nextStatus === "READY" && actorId !== "AG01" && actorId !== "AG02") throw new Error("Only coordination can unblock/requeue tasks.");
  if (nextStatus === "BLOCKED" && actorId !== task.agent_id && actorId !== task.reviewer && actorId !== "AG01") throw new Error("Only task owner, reviewer or coordinator can block a task.");
  return { ...task, status: nextStatus, updated_at: new Date().toISOString() };
}
