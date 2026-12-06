import BlockNotesMark from "@/public/svg/BlockNotesMark";

export default function Brand() {
  return (
    <div className="flex items-center gap-2 text-[15px] font-bold tracking-[-0.03em] text-text">
      <span className="grid size-6 place-items-center rounded-[7px] bg-main text-white shadow-sm">
        <BlockNotesMark />
      </span>
      <span>BlockNotes</span>
    </div>
  );
}
