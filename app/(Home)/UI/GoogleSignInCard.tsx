"use client";

import GoogleMark from "@/public/svg/GoogleMark";
import Button from "@/components/Button";
import SignInForm from "./SignInForm";

export default function GoogleSignInCard() {
  return (
    <section className="h-fit w-full rounded-[14px] border border-white/80 bg-white/90 p-6 shadow-[0_12px_40px_rgba(59,92,168,0.06)] backdrop-blur sm:p-8 lg:p-9">
      <SignInForm />

      <div className="my-5 flex items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-divider" />
        <span className="text-[11px] text-text-muted">ou</span>
        <span className="h-px flex-1 bg-divider" />
      </div>

      <Button.Root className="mt-0 flex min-h-11 w-full items-center justify-center gap-2 rounded-[8px] border border-border-default bg-white px-4 text-[13px] font-medium text-text-secondary transition-colors hover:border-border-hover hover:bg-background-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-main">
        <Button.Icon>
          <GoogleMark />
        </Button.Icon>
        <Button.Label>Entrar com Google</Button.Label>
      </Button.Root>
      <p className="mt-6 text-[11px] leading-[1.55] text-text-muted">
        Ao continuar, você concorda com nossos{" "}
        <span className="text-main underline underline-offset-2">
          Termos de Uso
        </span>{" "}
        e{" "}
        <span className="text-main underline underline-offset-2">
          Política de Privacidade
        </span>
        .
      </p>
    </section>
  );
}
