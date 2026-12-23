import { SegmentedTabs, type SegmentedTabOption } from "@/components/SegmentedTabs";

const options: SegmentedTabOption[] = [
  { value: "ia-aplicada", label: "IA aplicada" },
  { value: "java-backend", label: "Java Backend" },
];

export default function SegmentedTabsPage() {
  return (
    <div className="flex min-h-[calc(100svh-var(--header-height))] items-center justify-center bg-background px-s-16">
      <SegmentedTabs options={options} aria-label="Escolher roadmap" />
    </div>
  );
}
