"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Image from "next/image";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { getSubscriberLabel, site } from "@/data/site";
import { subscribeToNewsletter } from "@/lib/newsletter";
import { cn } from "@/lib/utils";

type FormStatus = "idle" | "invalid" | "loading" | "success" | "error";

const MESSAGE_KEY = {
  invalid: "invalidEmail",
  loading: "loading",
  success: "success",
  error: "error",
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ROLL_STEP_MS = 140;

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const transition =
  "transition-colors duration-(--duration-state-change) ease-state-change";

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    const update = () => setMatches(mediaQuery.matches);

    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, [query]);

  return matches;
}

export interface HeroProps {
  /** Substitui o mock por uma integração real sem alterar o componente. */
  onSubscribe?: (email: string) => Promise<void>;
}

export function Hero({ onSubscribe = subscribeToNewsletter }: HeroProps) {
  const { hero, assets } = site;
  const { newsletter, careerPath, subscribers } = hero;
  const initialCount = Math.max(0, subscribers.count);

  const isDesktop = useMediaQuery("(min-width: 768px)");
  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)",
  );
  const videoRef = useRef<HTMLVideoElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [realCount, setRealCount] = useState(initialCount);
  const [displayCount, setDisplayCount] = useState(initialCount);

  const submittedEmailsRef = useRef<Set<string>>(new Set());
  const activeToastIdRef = useRef<string | number | null>(null);
  const rollTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  // Mantém --header-height sincronizado com a altura real do header fixo.
  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;

    const root = document.documentElement;
    const sync = () => {
      root.style.setProperty(
        "--header-height",
        `${header.getBoundingClientRect().height}px`,
      );
    };

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(header);
    window.addEventListener("resize", sync);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, []);

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;

    if (!isDesktop || prefersReducedMotion) {
      element.pause();
      return;
    }

    void element.play().catch(() => {});
  }, [isDesktop, prefersReducedMotion]);

  const clearRollAnimation = useCallback(() => {
    for (const timer of rollTimersRef.current) clearTimeout(timer);
    rollTimersRef.current = [];
  }, []);

  useEffect(() => clearRollAnimation, [clearRollAnimation]);

  const playRollAnimation = useCallback(() => {
    if (prefersReducedMotion || realCount < 2) return;

    clearRollAnimation();
    const start = Math.max(0, realCount - (3 + Math.floor(Math.random() * 4)));
    if (start >= realCount) return;

    for (let value = start; value <= realCount; value++) {
      rollTimersRef.current.push(
        setTimeout(
          () => setDisplayCount(Math.min(value, realCount)),
          (value - start) * ROLL_STEP_MS,
        ),
      );
    }
  }, [clearRollAnimation, prefersReducedMotion, realCount]);

  // Atualização periódica do número, sem depender de novo signup.
  useEffect(() => {
    if (prefersReducedMotion || realCount < 2) return;

    let cancelled = false;
    let timeout: ReturnType<typeof setTimeout>;

    const schedule = () => {
      timeout = setTimeout(
        () => {
          if (cancelled) return;
          playRollAnimation();
          schedule();
        },
        20_000 + Math.random() * 10_000,
      );
    };
    schedule();

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [playRollAnimation, prefersReducedMotion, realCount]);

  const dismissActiveToast = useCallback(() => {
    const activeId = activeToastIdRef.current;
    activeToastIdRef.current = null;
    if (activeId !== null) toast.dismiss(activeId);
  }, []);

  const showFeedbackToast = useCallback(
    (type: "success" | "error", message: string) => {
      dismissActiveToast();

      const handleClose = (item: { id: string | number }) => {
        if (activeToastIdRef.current === item.id) {
          activeToastIdRef.current = null;
          setStatus("idle");
        }
      };

      activeToastIdRef.current = toast[type](message, {
        onDismiss: handleClose,
        onAutoClose: handleClose,
      });
    },
    [dismissActiveToast],
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    const trimmedEmail = email.trim();
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setStatus("invalid");
      emailInputRef.current?.focus();
      showFeedbackToast("error", newsletter.messages.invalidEmail);
      return;
    }

    dismissActiveToast();
    setStatus("loading");
    try {
      await onSubscribe(trimmedEmail);

      const normalizedEmail = trimmedEmail.toLowerCase();
      const isNewEmail = !submittedEmailsRef.current.has(normalizedEmail);
      submittedEmailsRef.current.add(normalizedEmail);

      if (isNewEmail) {
        clearRollAnimation();
        const nextCount = realCount + 1;
        setRealCount(nextCount);
        setDisplayCount(nextCount);
      }

      setStatus("success");
      setEmail("");
      showFeedbackToast("success", newsletter.messages.success);
    } catch {
      setStatus("error");
      showFeedbackToast("error", newsletter.messages.error);
    }
  }

  const feedbackMessage =
    status === "idle" ? null : newsletter.messages[MESSAGE_KEY[status]];
  const visibleCount = prefersReducedMotion
    ? realCount
    : Math.min(displayCount, realCount);
  const visibleSubscriberLabel = getSubscriberLabel({
    ...subscribers,
    count: visibleCount,
  });
  // Leitores de ecrã recebem apenas o valor real, nunca os passos da animação.
  const realSubscriberLabel = getSubscriberLabel({
    ...subscribers,
    count: realCount,
  });

  return (
    <section
      aria-label={hero.sectionLabel}
      className="relative isolate flex min-h-[calc(100svh-var(--header-height))] items-center overflow-hidden py-s-64 [@media(max-height:700px)]:py-s-24! md:py-s-96 border-b border-b/40"
    >
      {/* Fundo decorativo: imagem no mobile, vídeo apenas no desktop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 overflow-hidden"
      >
        <Image
          src={assets.mobileBanner}
          alt=""
          aria-hidden="true"
          fill
          unoptimized
          sizes="100vw"
          className="object-cover object-top md:hidden"
        />
        <video
          ref={videoRef}
          src={isDesktop ? assets.desktopBanner : undefined}
          autoPlay={isDesktop && !prefersReducedMotion}
          muted
          loop
          playsInline
          preload="metadata"
          tabIndex={-1}
          aria-hidden="true"
          className="hidden h-full w-full object-cover md:block"
        />
      </div>

      {/* Legenda: vertical no mobile, horizontal no desktop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/90 to-background/25 md:bg-linear-to-r"
      />

      <div className="relative z-10 mx-auto w-full max-w-300 px-s-16 sm:px-s-24">
        <div className="flex max-w-145 flex-col items-start gap-s-32 text-left [@media(max-height:700px)]:gap-s-16!">
          <h1 className="text-balance font-mono text-h1-mobile text-foreground md:text-h1">
            {hero.headline}
          </h1>

          <div className="flex flex-col gap-s-8 font-small text-small text-muted-foreground sm:flex-row sm:flex-wrap sm:items-center sm:gap-s-12">
            <p className="flex flex-wrap items-baseline gap-s-8">
              <span className="font-mono text-caption uppercase tracking-wider text-primary">
                {careerPath.before.label}
              </span>
              <span className="text-foreground">
                {careerPath.before.organization}
              </span>
            </p>
            <span aria-hidden="true" className="text-primary">
              {careerPath.separator}
            </span>
            <p className="flex flex-wrap items-baseline gap-s-8">
              <span className="font-mono text-caption uppercase tracking-wider text-primary">
                {careerPath.now.label}
              </span>
              <span className="text-foreground">
                {careerPath.now.organization}
              </span>
            </p>
          </div>

          <div className="flex w-full flex-col gap-s-12 [@media(max-height:700px)]:gap-s-8!">
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-busy={status === "loading"}
              className="flex w-full flex-col gap-s-12 sm:flex-row"
            >
              <div className="w-full flex-1">
                <Label htmlFor="hero-newsletter-email" className="sr-only">
                  {newsletter.emailLabel}
                </Label>
                <Input
                  ref={emailInputRef}
                  id="hero-newsletter-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (status !== "idle" && status !== "loading") {
                      dismissActiveToast();
                      setStatus("idle");
                    }
                  }}
                  placeholder={newsletter.emailPlaceholder}
                  disabled={status === "loading"}
                  aria-invalid={status === "invalid"}
                  aria-describedby="hero-newsletter-feedback"
                  className={cn(
                    "h-s-48 w-full rounded-md border-border bg-background/80 px-s-16 text-body text-foreground placeholder:text-muted-foreground",
                    focusRing,
                    transition,
                  )}
                />
              </div>

              <Button
                type="submit"
                disabled={status === "loading"}
                className={cn(
                  "h-s-48 w-full shrink-0 cursor-pointer gap-s-8 rounded-md bg-primary px-s-24 font-mono text-small font-medium text-primary-foreground hover:bg-primary-hover disabled:pointer-events-auto disabled:cursor-not-allowed disabled:hover:bg-primary sm:w-auto",
                  focusRing,
                  transition,
                )}
              >
                <Send className="size-4" aria-hidden="true" />
                <span>{newsletter.submitLabel}</span>
              </Button>
            </form>

            <div
              className={cn(
                "grid transition-[grid-template-rows,margin,opacity,transform] duration-300 ease-out motion-reduce:transition-none",
                feedbackMessage
                  ? "mt-0 translate-y-0 grid-rows-[1fr] opacity-100"
                  : "-mt-s-12 -translate-y-1 grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <p
                  id="hero-newsletter-feedback"
                  role="status"
                  aria-live="polite"
                  aria-atomic="true"
                  className={cn(
                    "pb-s-8 text-caption",
                    status === "invalid" || status === "error"
                      ? "text-destructive"
                      : status === "success"
                        ? "text-success"
                        : "text-muted-foreground",
                  )}
                >
                  {feedbackMessage}
                </p>
              </div>
            </div>

            <p className="font-mono text-caption text-muted-foreground">
              <span aria-hidden="true">{visibleSubscriberLabel}</span>
              <span className="sr-only">{realSubscriberLabel}</span>
            </p>
          </div>
        </div>
      </div>

      <Toaster theme="dark" closeButton />
    </section>
  );
}
