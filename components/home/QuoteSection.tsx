export function QuoteSection() {
  return (
    <section aria-label="Citação">
      <figure className="max-w-[760px] mx-auto px-s-32 py-s-48">
        <blockquote className="border-l-2 border-primary/50 pl-s-24 font-body text-body text-muted-foreground italic text-pretty">
          «Você envergonha os anjos que o protegem e contraria o Todo-Poderoso,
          que criou você e apenas você com seus dons exclusivos, com o único
          objetivo de empurrar a raça humana um milímetro para a frente, em seu
          longo caminho de volta a Deus.»
        </blockquote>
        <figcaption className="pl-s-24 mt-s-12 font-caption text-caption text-foreground">
          — Steven Pressfield
        </figcaption>
      </figure>
    </section>
  );
}
