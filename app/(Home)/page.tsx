import Link from "next/link";
import StudyIllustration from "@/public/svg/StudyIllustration";
import AccountCreationForm from "./UI/account-creation-form";
import GoogleSignInButton from "./UI/google-sign-in-button";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-3 text-foreground sm:p-6">
      <div
        className="grid min-h-[min(760px,calc(100vh-24px))] w-full max-w-280 overflow-hidden rounded-panel border border-surface/80 shadow-panel sm:min-h-152.5 sm:grid-cols-[1.05fr_0.95fr]"
        style={{ background: "var(--background-gradient)" }}
      >
        <section className="flex flex-col px-7 pb-0 pt-7 sm:px-10 sm:pb-8 sm:pt-10 lg:px-12 lg:pt-12">
          <Link
            href="#home"
            className="inline-flex w-fit items-center gap-2.5 text-[19px] font-bold tracking-[-0.04em] text-foreground"
            aria-label="StudyNote home"
          >
            <span className="flex size-8 items-center justify-center rounded-control bg-primary text-[17px] text-primary-contrast shadow-primary">
              ✎
            </span>
            BlockNotes
          </Link>

          <div className="mt-11 max-w-[430px] sm:mt-14 lg:mt-[66px]">
            <h1 className="text-[29px] font-semibold leading-[1.32] tracking-[-0.045em] sm:text-[32px] lg:text-[36px]">
              Suas anotações
              <br className="hidden sm:block" /> mais organizadas
              <br className="hidden sm:block" /> e conectadas.
            </h1>
            <p className="mt-4 max-w-[330px] text-[14px] leading-[1.85] text-foreground-muted sm:text-[15px]">
              Integre com o Google Classroom,
              <br className="hidden sm:block" /> Agenda e Drive. Escreva,
              organize
              <br className="hidden sm:block" /> e foque no que realmente
              importa:
              <br className="hidden sm:block" /> seus estudos.
            </p>
          </div>

          <div className="mt-3 flex flex-1 items-end justify-center sm:mt-0 sm:justify-start">
            <StudyIllustration />
          </div>
        </section>

        <section className="flex items-center justify-center px-6 pb-8 pt-6 sm:px-8 sm:py-10 lg:px-10">
          <div className="w-full max-w-[430px] rounded-card bg-surface px-6 py-8 shadow-card sm:px-8 sm:py-10 lg:px-9 lg:py-11">
            <h2 className="text-[22px] font-semibold tracking-[-0.035em] sm:text-[24px]">
              Entrar na sua conta
            </h2>
            <p className="mt-2 max-w-[320px] text-[14px] leading-6 text-foreground-muted sm:text-[15px]">
              Faça login com sua conta Google para começar a usar o BlockNotes.
            </p>

            <div className="mt-6 flex items-center gap-3 text-center text-xs font-medium text-foreground-muted">
              <span aria-hidden="true" className="h-px flex-1 bg-border" />
              <span className="block">Para uma melhor experiência</span>
              <span aria-hidden="true" className="h-px flex-1 bg-border" />
            </div>

            <GoogleSignInButton />

            <div className="mt-6 flex items-center gap-3 text-center text-xs font-medium text-foreground-muted">
              <span aria-hidden="true" className="h-px flex-1 bg-border" />
              <span className="block">
                Para criar anotações sem sincronização
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-border" />
            </div>

            <AccountCreationForm />

            <p className="mt-8 text-[12px] leading-6 text-foreground-subtle">
              Ao continuar, você concorda com nossos
              <br className="hidden sm:block" />
              <Link
                href="#termos"
                className="font-medium text-primary underline underline-offset-2 hover:text-primary-hover"
              >
                Termos de Uso
              </Link>
              {" e "}
              <Link
                href="#privacidade"
                className="font-medium text-primary underline underline-offset-2 hover:text-primary-hover"
              >
                Política de Privacidade
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
