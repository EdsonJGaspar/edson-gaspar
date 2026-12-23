import type { Group, Topic } from "@/src/types/roadmap-explorer";
import { MaterialCard } from "./MaterialCard";

interface TopicViewProps {
  group: Group;
  topic: Topic;
}

export function TopicView({ group, topic }: TopicViewProps) {
  return (
    <div className="flex flex-col gap-s-16">
      <div className="flex flex-col gap-s-8">
        <span className="font-mono text-caption uppercase tracking-wider text-primary">
          {group.title}
        </span>
        <h3 className="font-mono text-h3 text-foreground">{topic.title}</h3>
        <p className="font-body text-small text-muted-foreground">
          {topic.description}
        </p>
      </div>

      {topic.materials.length === 0 ? (
        <p className="font-mono text-caption text-muted-foreground">
          Sem materiais associados.
        </p>
      ) : (
        <div className="flex flex-col gap-s-8">
          <span className="font-mono text-caption uppercase text-muted-foreground">
            Materiais
          </span>
          {topic.materials.map((material) => (
            <MaterialCard key={material.id} material={material} />
          ))}
        </div>
      )}
    </div>
  );
}
