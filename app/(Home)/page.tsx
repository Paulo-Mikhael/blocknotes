import GoogleSignInCard from "./UI/GoogleSignInCard";
import IntroPanel from "./UI/IntroPanel";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(ellipse_at_24%_38%,#f5f7ff_0%,#edf2fc_52%,#e8eef9_100%)] p-3 sm:p-6">
      <div className="grid min-h-[min(720px,calc(100vh-3rem))] w-full max-w-[1180px] grid-cols-1 items-center gap-8 overflow-hidden rounded-[16px] border border-white/80 bg-white/25 px-6 py-8 shadow-[0_4px_24px_rgba(52,78,135,0.06)] sm:px-10 sm:py-10 lg:grid-cols-[1fr_0.92fr] lg:gap-14 lg:px-12 lg:py-12">
        <IntroPanel />
        <div className="mx-auto w-full max-w-[440px] lg:mr-0">
          <GoogleSignInCard />
        </div>
      </div>
    </main>
  );
}
