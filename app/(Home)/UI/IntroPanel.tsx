import StudyIllustration from "@/public/svg/StudyIllustration";
import Brand from "./Brand";

export default function IntroPanel() {
  return (
    <section className="flex flex-col justify-between gap-10 px-1 py-2 sm:px-4 lg:min-h-[450px] lg:py-6">
      <div>
        <Brand />
        <div className="mt-10 max-w-md sm:mt-12">
          <h1 className="text-[27px] leading-[1.22] font-bold tracking-[-0.045em] text-text sm:text-[32px]">
            Suas anotações
            <br />
            mais organizadas
            <br />
            e conectadas.
          </h1>
          <p className="mt-4 max-w-[300px] text-[14px] leading-[1.65] text-text-secondary">
            Integre com o Google Classroom, Agenda e Drive. Escreva, organize e foque no que realmente importa: seus estudos.
          </p>
        </div>
      </div>
      <div className="mx-auto w-full max-w-[330px] lg:mx-0 lg:ml-2">
        <StudyIllustration />
      </div>
    </section>
  );
}
