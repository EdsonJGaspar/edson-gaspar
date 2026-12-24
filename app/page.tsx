import { Hero } from "@/components/home/Hero";
import { QuoteSection } from "@/components/home/QuoteSection";
import RoadmapsPage from "./roadmaps/page";

export default function Home() {
  return (
    <>
      <Hero />
      <QuoteSection />
      <RoadmapsPage />
    </>
  );
}
