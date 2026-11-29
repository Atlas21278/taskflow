// Le modèle de TaskFlow, décrit en TypeScript

// Unions de littéraux : seules les valeurs listées sont acceptées
export type Status = "todo" | "doing" | "done";
export type Priority = 1 | 2 | 3;

export type Task = { id: string; title: string; status: Status; priority: Priority };

export type Filter = "all" | Status;

// Record<Status, string> : un libellé par statut, ni plus ni moins
export const STATUS_LABEL: Record<Status, string> = {
  todo: "À faire",
  doing: "En cours",
  done: "Terminé",
};

// todo → doing → done → todo
export const nextStatus = (s: Status): Status =>
  s === "todo" ? "doing" : s === "doing" ? "done" : "todo";
