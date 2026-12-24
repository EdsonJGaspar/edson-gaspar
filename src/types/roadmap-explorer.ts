export type MaterialKind = "video" | "course" | "article";

export interface Material {
  id: string;
  title: string;
  url: string;
  kind: MaterialKind;
  thumbnail?: string;
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  materials: Material[];
}

export interface Group {
  id: string;
  title: string;
  description: string;
  topics: Topic[];
}

export type StageAccent = "primary" | "warning" | "success" | "muted";

export interface Stage {
  id: string;
  order: number;
  title: string;
  accent: StageAccent;
  /** Pequena introdução mostrada ao abrir o cartão da fase. */
  introduction: string;
  groups: Group[];
}

export interface Roadmap {
  id: string;
  title: string;
  icon: string;
  stages: Stage[];
}
