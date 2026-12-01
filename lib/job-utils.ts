import { Job, JobFilter } from "@/types/job";
import type { Locale } from "@/lib/i18n/translations";

// ─── Type translation maps ────────────────────────────────────────────────────

export const TYPE_ES_TO_EN: Record<string, string> = {
  Remoto: "Remote",
  Presencial: "Office",
  Híbrido: "Hybrid",
};

const TYPE_EN_TO_ES: Record<string, string> = {
  Remote: "Remoto",
  Office: "Presencial",
  Hybrid: "Híbrido",
};

export function canonicalType(type: string | null | undefined): string {
  if (!type) return "";
  return TYPE_ES_TO_EN[type] ?? type;
}

export function displayType(type: string | null | undefined, locale: Locale = "en"): string {
  if (!type) return "";
  const canonical = TYPE_ES_TO_EN[type] ?? type;
  return locale === "es" ? (TYPE_EN_TO_ES[canonical] ?? canonical) : canonical;
}

// ─── Status translation maps ──────────────────────────────────────────────────

export const STATUS_ES_TO_EN: Record<string, string> = {
  Aplicado: "Applied",
  "En Proceso": "In Progress",
  Entrevista: "Interview",
  Rechazado: "Rejected",
  Pendiente: "Pending",
  Oferta: "Offer",
  Negociando: "Negotiating",
  Aceptado: "Accepted",
  Retirado: "Withdrawn",
  "En espera": "On Hold",
  Seguimiento: "Follow Up",
  "Llamada telefónica": "Phone Screen",
  "Prueba técnica": "Technical Round",
  "Entrevista final": "Final Round",
  "Oferta cerrada": "Closed",
  "Sin respuesta": "Ghosted",
  "Archivado": "Archived",
};

const STATUS_EN_TO_ES: Record<string, string> = Object.fromEntries(
  Object.entries(STATUS_ES_TO_EN).map(([es, en]) => [en, es])
);

export function canonicalStatus(status: string | null | undefined): string {
  if (!status) return "";
  return STATUS_ES_TO_EN[status] ?? status;
}

export function displayStatus(
  status: string | null | undefined,
  locale: Locale = "en"
): string {
  if (!status) return "—";
  const en = canonicalStatus(status);
  if (locale === "es") return STATUS_EN_TO_ES[en] ?? status;
  return en;
}

function hasStatus(status: string | null | undefined, candidates: readonly string[]): boolean {
  const key = canonicalStatus(status);
  return Boolean(key && candidates.includes(key));
}

export const STATUS_COLORS: Record<string, { bg: string; text: string; shadow: string }> = {
  // Shared 3D recipe: solid face + darker same-hue ledge (0_3px_0_0), like Rejected / Ghosted
  Applied:          { bg: "bg-blue-100 dark:bg-blue-900/50",        text: "text-blue-700 dark:text-blue-200",       shadow: "shadow-[0_3px_0_0_#60a5fa] dark:shadow-[0_3px_0_0_#1e3a8a]" },
  "In Progress":    { bg: "bg-sky-100 dark:bg-sky-900/50",          text: "text-sky-700 dark:text-sky-200",         shadow: "shadow-[0_3px_0_0_#38bdf8] dark:shadow-[0_3px_0_0_#0c4a6e]" },
  Pending:          { bg: "bg-slate-200 dark:bg-slate-600",         text: "text-slate-700 dark:text-slate-100",     shadow: "shadow-[0_3px_0_0_#64748b] dark:shadow-[0_3px_0_0_#1e293b]" },
  "Follow Up":      { bg: "bg-cyan-100 dark:bg-cyan-900/50",        text: "text-cyan-700 dark:text-cyan-200",       shadow: "shadow-[0_3px_0_0_#22d3ee] dark:shadow-[0_3px_0_0_#155e75]" },
  "Phone Screen":   { bg: "bg-amber-100 dark:bg-amber-900/50",      text: "text-amber-700 dark:text-amber-200",     shadow: "shadow-[0_3px_0_0_#fbbf24] dark:shadow-[0_3px_0_0_#78350f]" },
  Interview:        { bg: "bg-amber-200 dark:bg-amber-800/60",      text: "text-amber-800 dark:text-amber-100",     shadow: "shadow-[0_3px_0_0_#f59e0b] dark:shadow-[0_3px_0_0_#78350f]" },
  "Technical Round":{ bg: "bg-orange-200 dark:bg-orange-800/60",    text: "text-orange-800 dark:text-orange-100",   shadow: "shadow-[0_3px_0_0_#fb923c] dark:shadow-[0_3px_0_0_#7c2d12]" },
  "Final Round":    { bg: "bg-orange-300 dark:bg-orange-700/70",    text: "text-orange-900 dark:text-orange-50",    shadow: "shadow-[0_3px_0_0_#ea580c] dark:shadow-[0_3px_0_0_#7c2d12]" },
  Negotiating:      { bg: "bg-purple-200 dark:bg-purple-800/60",    text: "text-purple-800 dark:text-purple-100",   shadow: "shadow-[0_3px_0_0_#a855f7] dark:shadow-[0_3px_0_0_#581c87]" },
  Offer:            { bg: "bg-green-200 dark:bg-green-800/60",      text: "text-green-800 dark:text-green-100",     shadow: "shadow-[0_3px_0_0_#22c55e] dark:shadow-[0_3px_0_0_#14532d]" },
  Accepted:         { bg: "bg-emerald-400 dark:bg-emerald-500",     text: "text-white",                             shadow: "shadow-[0_3px_0_0_#059669] dark:shadow-[0_3px_0_0_#064e3b]" },
  Rejected:         { bg: "bg-red-500 dark:bg-red-600",             text: "text-white",                             shadow: "shadow-[0_3px_0_0_#b91c1c] dark:shadow-[0_3px_0_0_#7f1d1d]" },
  Withdrawn:        { bg: "bg-gray-200 dark:bg-gray-600",           text: "text-gray-700 dark:text-gray-100",       shadow: "shadow-[0_3px_0_0_#6b7280] dark:shadow-[0_3px_0_0_#111827]" },
  "On Hold":        { bg: "bg-slate-200 dark:bg-slate-600",         text: "text-slate-700 dark:text-slate-100",     shadow: "shadow-[0_3px_0_0_#64748b] dark:shadow-[0_3px_0_0_#0f172a]" },
  Closed:           { bg: "bg-zinc-300 dark:bg-zinc-600",           text: "text-zinc-800 dark:text-zinc-100",       shadow: "shadow-[0_3px_0_0_#52525b] dark:shadow-[0_3px_0_0_#09090b]" },
  Ghosted:          { bg: "bg-fuchsia-100 dark:bg-fuchsia-950/50",  text: "text-fuchsia-700 dark:text-fuchsia-300", shadow: "shadow-[0_3px_0_0_#c084fc] dark:shadow-[0_3px_0_0_#701a75]" },
  Archived:         { bg: "bg-zinc-200 dark:bg-zinc-600",           text: "text-zinc-700 dark:text-zinc-200",       shadow: "shadow-[0_3px_0_0_#71717a] dark:shadow-[0_3px_0_0_#09090b]" },
};

export const INTERVIEW_STATUSES = [
  "Interview",
  "Phone Screen",
  "Technical Round",
  "Final Round",
];

export const KANBAN_COLUMNS = [
  { key: "Applied", statuses: ["Applied", "In Progress", "Pending", "Follow Up"] },
  { key: "Interview", statuses: INTERVIEW_STATUSES },
  { key: "Offer", statuses: ["Offer", "Accepted", "Negotiating"] },
  { key: "Rejected", statuses: ["Rejected", "Withdrawn", "On Hold", "Closed"] },
  { key: "Ghosted", statuses: ["Ghosted", "Archived"] },
] as const;

export function getStatusStyle(status: string | null) {
  if (!status) {
    return {
      bg: "bg-muted",
      text: "text-muted-foreground",
      shadow: "shadow-[0_3px_0_0_#94a3b8] dark:shadow-[0_3px_0_0_#1e293b]",
    };
  }
  return (
    STATUS_COLORS[canonicalStatus(status)] ?? {
      bg: "bg-muted",
      text: "text-muted-foreground",
      shadow: "shadow-[0_3px_0_0_#94a3b8] dark:shadow-[0_3px_0_0_#1e293b]",
    }
  );
}

export function parseDate(value: string | null): Date | null {
  if (!value) return null;
  const d = new Date(value);
  return isNaN(d.getTime()) ? null : d;
}

// Rows added in the dashboard grid hold a "temp_<uuid>" id until they are persisted.
// Anything that needs a database id (update, delete, status history) must skip them.
export function isUnsavedId(id: string | null | undefined): boolean {
  return typeof id === "string" && id.startsWith("temp_");
}

export function isThisWeek(dateStr: string | null): boolean {
  const d = parseDate(dateStr);
  if (!d) return false;
  const now = new Date();
  const start = new Date(now);
  start.setDate(now.getDate() - now.getDay());
  start.setHours(0, 0, 0, 0);
  return d >= start;
}

export function daysSince(dateStr: string | null): number | null {
  const d = parseDate(dateStr);
  if (!d) return null;
  const diff = Date.now() - d.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function isFollowUpDue(job: Job): boolean {
  const d = parseDate(job.nextFollowUpDate);
  if (!d) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return d <= today;
}

function normalizeSearchText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .trim();
}

export function jobMatchesSearch(job: Job, query: string, locale: Locale = "en"): boolean {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return true;

  const haystack = normalizeSearchText(
    [
      job.company,
      job.position,
      job.type,
      displayType(job.type, "en"),
      displayType(job.type, "es"),
      job.platform,
      job.location,
      job.salary,
      job.notes,
      job.applicationLink,
      job.status,
      displayStatus(job.status, "en"),
      displayStatus(job.status, "es"),
      job.appliedDate,
      job.nextFollowUpDate,
      job.recruiterName,
      job.recruiterEmail,
      job.recruiterLinkedin,
      ...(job.tags ?? []),
      ...(job.tasks?.map((task) => task.text) ?? []),
    ]
      .filter(Boolean)
      .join(" ")
  );

  return normalizedQuery.split(/\s+/).every((token) => haystack.includes(token));
}

export function filterJobs(jobs: Job[], filter: JobFilter): Job[] {
  switch (filter) {
    case "thisWeek":
      return jobs.filter((j) => isThisWeek(j.appliedDate));
    case "interviewing":
      return jobs.filter((j) => hasStatus(j.status, INTERVIEW_STATUSES));
    case "noResponse14":
      return jobs.filter(
        (j) =>
          hasStatus(j.status, ["Applied", "In Progress", "Pending"]) &&
          (daysSince(j.appliedDate) ?? 0) >= 14
      );
    case "noResponse21":
      return jobs.filter(
        (j) =>
          hasStatus(j.status, ["Applied", "In Progress", "Pending"]) &&
          (daysSince(j.appliedDate) ?? 0) >= 21
      );
    case "followUpDue":
      return jobs.filter(isFollowUpDue);
    case "offers":
      return jobs.filter((j) => hasStatus(j.status, ["Offer", "Accepted", "Negotiating"]));
    default:
      return jobs;
  }
}

export function computeStats(jobs: Job[]) {
  const total = jobs.length;
  const interviewing = jobs.filter((j) => hasStatus(j.status, INTERVIEW_STATUSES)).length;
  const offers = jobs.filter((j) => hasStatus(j.status, ["Offer", "Accepted", "Negotiating"])).length;
  const rejected = jobs.filter((j) => {
    const status = canonicalStatus(j.status);
    return (
      status === "Rejected" ||
      status === "Closed"
    );
  }).length;
  const archived = jobs.filter((j) => {
    const status = canonicalStatus(j.status);
    return (
      status === "Archived" ||
      (j.tags && (j.tags.includes("Archivado") || j.tags.includes("Archived")))
    );
  }).length;
  const ghosted = jobs.filter((j) => canonicalStatus(j.status) === "Ghosted").length;
  const responded = jobs.filter(
    (j) => j.status && !hasStatus(j.status, ["Applied", "In Progress", "Pending"])
  ).length;
  const responseRate = total > 0 ? Math.round((responded / total) * 100) : 0;
  const followUpDue = jobs.filter(isFollowUpDue).length;

  return { total, interviewing, offers, rejected, responseRate, followUpDue, archived, ghosted };
}

export function formatDateDDMMYY(value: string | Date | null | undefined): string {
  if (!value) return "";
  const d =
    value instanceof Date
      ? value
      : new Date(value.includes("T") ? value : `${value}T12:00:00`);
  if (isNaN(d.getTime())) return String(value);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = String(d.getFullYear()).slice(-2);
  return `${day}/${month}/${year}`;
}

export function parseTagsInput(value: string): string[] {
  return value
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

export function formatTags(tags: string[] | null | undefined): string {
  return (tags ?? []).join(", ");
}
