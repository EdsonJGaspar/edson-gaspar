"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { Pause, Play, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  const { newsletter, careerPath, subscribers, video } = hero;

  const isDesktop = useMediaQuery("(min-width: 768px)");
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");

  const videoRef = useRef<HTMLVideoElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;

    if (!isDesktop || prefersReducedMotion) {
      element.pause();
      return;
    }

    let cancelled = false;
    void element.play().then(
      () => {
        if (!cancelled) setIsVideoPlaying(true);
      },
      () => {
        if (!cancelled) setIsVideoPlaying(false);
      },
    );

    return () => {
      cancelled = true;
    };
  }, [isDesktop, prefersReducedMotion]);

  const toggleVideo = () => {
    const element = videoRef.current;
    if (!element) return;

    if (element.paused) {
      void element.play().catch(() => setIsVideoPlaying(false));
    } else {
      element.pause();
    }
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    const trimmedEmail = email.trim();
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setStatus("invalid");
      emailInputRef.current?.focus();
      return;
    }

    setStatus("loading");
    try {
      await onSubscribe(trimmedEmail);
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  const feedbackMessage =
    status === "idle" ? null : newsletter.messages[MESSAGE_KEY[status]];

  return (
    <section
      aria-label={hero.sectionLabel}
      className="relative isolate flex min-h-s-700 items-center overflow-hidden py-s-64 md:py-s-96"
    >
      {/* Fundo decorativo: imagem no mobile, vídeo apenas no desktop */}
      <div aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden">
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
          onPlay={() => setIsVideoPlaying(true)}
          onPause={() => setIsVideoPlaying(false)}
          className="hidden h-full w-full object-cover md:block"
        />
      </div>

      {/* Legenda: vertical no mobile, horizontal no desktop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/90 to-background/25 md:bg-gradient-to-r"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-s-16 sm:px-s-24">
        <div className="flex max-w-[580px] flex-col items-start gap-s-32 text-left">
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

          <div className="flex w-full flex-col gap-s-12">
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
                    if (status !== "idle") setStatus("idle");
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
                  "h-s-48 w-full shrink-0 gap-s-8 rounded-md bg-primary px-s-24 font-mono text-small font-medium text-primary-foreground hover:bg-primary-hover sm:w-auto",
                  focusRing,
                  transition,
                )}
              >
                <Send className="size-4" aria-hidden="true" />
                <span>{newsletter.submitLabel}</span>
              </Button>
            </form>

            <p
              id="hero-newsletter-feedback"
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className={cn(
                "min-h-s-24 text-caption",
                status === "invalid" || status === "error"
                  ? "text-destructive"
                  : status === "success"
                    ? "text-success"
                    : "text-muted-foreground",
              )}
            >
              {feedbackMessage}
            </p>

            <p className="font-mono text-caption text-muted-foreground">
              {getSubscriberLabel(subscribers)}
            </p>
          </div>
        </div>
      </div>

      {/* Controlo discreto do vídeo de fundo (desktop) */}
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={toggleVideo}
        aria-label={isVideoPlaying ? video.pauseLabel : video.playLabel}
        className={cn(
          "absolute bottom-s-24 right-s-16 z-10 hidden h-s-44 w-s-44 items-center justify-center rounded-md border-border/70 bg-background/70 text-foreground/80 backdrop-blur-sm hover:border-primary hover:text-primary sm:right-s-24 md:inline-flex",
          focusRing,
          transition,
        )}
      >
        {isVideoPlaying ? (
          <Pause className="size-4" aria-hidden="true" />
        ) : (
          <Play className="size-4" aria-hidden="true" />
        )}
      </Button>
    </section>
  );
}
