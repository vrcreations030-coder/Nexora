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

export function validateTaskRecord(task, agents) {
  const errors = [];
  if (!task || typeof task !== "object") return ["Task must be an object."];
  if (!task.id || !/^NEX-[A-Z0-9-]+$/.test(task.id)) errors.push("Task id must use NEX- prefix.");
  if (!agents.has(task.agent_id)) errors.push("Unknown accountable agent.");
  if (!agents.has(task.reviewer)) errors.push("Unknown reviewer.");
  if (task.agent_id === task.reviewer) errors.push("Self-review is prohibited.");
  if (!task.goal || !task.output || !Array.isArray(task.acceptance) || task.acceptance.length === 0) errors.push("Goal, output and acceptance criteria are required.");
  if (!Array.isArray(task.scope_paths) || task.scope_paths.length === 0) errors.push("At least one scope path is required.");
  if (task.target_branch !== "ai-upgrade/phase-0-foundation") errors.push("Task target must remain on the isolated upgrade branch.");
  if (task.production_access || task.remote_d1_migration || task.deploy || task.external_spend) errors.push("Production, remote D1, deployment and spend actions are blocked.");
  if (!ALLOWED_STATUSES.includes(task.status)) errors.push("Unknown task status.");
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
