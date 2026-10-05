import type { DashboardIconName } from "./DashboardIcon";

export type DashboardCourse = {
  name: string;
  owner: string;
  notes: number;
  last: string;
  icon: DashboardIconName;
  tone: "blue" | "purple" | "teal" | "green";
};

export const dashboardCourses: DashboardCourse[] = [
  {
    name: "Banco de Dados",
    owner: "João Silva",
    notes: 6,
    last: "hoje",
    icon: "database",
    tone: "blue",
  },
  {
    name: "Engenharia de Software",
    owner: "Maria Oliveira",
    notes: 4,
    last: "ontem",
    icon: "code",
    tone: "purple",
  },
  {
    name: "Programação Web",
    owner: "Carlos Souza",
    notes: 3,
    last: "28/09",
    icon: "web",
    tone: "teal",
  },
  {
    name: "Sistemas Operacionais",
    owner: "Ana Paula",
    notes: 2,
    last: "27/09",
    icon: "chart",
    tone: "green",
  },
];
