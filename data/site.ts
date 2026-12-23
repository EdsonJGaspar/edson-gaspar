export interface CareerStep {
  /** Etiqueta do período, incluindo os dois pontos. */
  label: string;
  organization: string;
}

export interface NewsletterMessages {
  invalidEmail: string;
  loading: string;
  success: string;
  error: string;
}

export interface NewsletterCopy {
  emailLabel: string;
  emailPlaceholder: string;
  submitLabel: string;
  messages: NewsletterMessages;
}

export interface SubscribersCopy {
  /** Número real de subscritores; null enquanto não existir um valor verificado. */
  count: number | null;
  standalone: string;
  singular: string;
  plural: string;
}

export interface HeroData {
  sectionLabel: string;
  headline: string;
  careerPath: {
    before: CareerStep;
    separator: string;
    now: CareerStep;
  };
  newsletter: NewsletterCopy;
  subscribers: SubscribersCopy;
  video: {
    pauseLabel: string;
    playLabel: string;
  };
}

export interface SiteData {
  assets: {
    desktopBanner: string;
    mobileBanner: string;
  };
  hero: HeroData;
}

export const site: SiteData = {
  assets: {
    desktopBanner: "/assets/desktop-banner.mp4",
    mobileBanner: "/assets/mobile-banner.svg",
  },
  hero: {
    sectionLabel: "Introdução",
    headline:
      "Construo com o que tenho hoje, partilho tudo o que sei. A minha única missão é o sono dos justos.",
    careerPath: {
      before: { label: "Antes:", organization: "Vaawel" },
      separator: "→",
      now: {
        label: "Agora:",
        organization: "Grupo Creative Design, detentora da marca Kinda",
      },
    },
    newsletter: {
      emailLabel: "O seu endereço de email",
      emailPlaceholder: "seu@email.com",
      submitLabel: "Vamos juntos",
      messages: {
        invalidEmail: "Introduza um endereço de email válido.",
        loading: "A inscrever…",
        success: "Inscrição confirmada. Até já!",
        error: "Não foi possível concluir a inscrição. Tente novamente.",
      },
    },
    subscribers: {
      count: null,
      standalone: "Trilhe comigo",
      singular: "Trilhe comigo e mais {count} guerrilheiro",
      plural: "Trilhe comigo e mais {count} guerrilheiros",
    },
    video: {
      pauseLabel: "Pausar vídeo de fundo",
      playLabel: "Reproduzir vídeo de fundo",
    },
  },
};

/** Mostra o número apenas quando existe um valor real de subscritores. */
export function getSubscriberLabel(
  subscribers: SubscribersCopy = site.hero.subscribers,
): string {
  const { count, standalone, singular, plural } = subscribers;

  if (typeof count !== "number" || !Number.isFinite(count) || count < 1) {
    return standalone;
  }

  const formattedCount = new Intl.NumberFormat("pt-PT").format(count);
  const template = count === 1 ? singular : plural;

  return template.replace("{count}", formattedCount);
}
