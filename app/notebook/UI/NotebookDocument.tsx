"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  useCallback,
  useRef,
  useState,
  type DragEvent,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import NotebookPaper from "./NotebookPaper";
import NotebookTextEditor from "./NotebookTextEditor";
import AddBlock, {
  type NotebookAddBlockProps,
  type NotebookBlockType,
} from "../blocks/add-block";
import DateBlock from "../blocks/date";
import TitleBlock from "../blocks/title";
import TextBlock from "../blocks/text";
import CalloutBlock, { CalloutAuthor } from "../blocks/callout";
import DiagramBlock from "../blocks/diagram";

type DropTarget = { index: number; position: "before" | "after" };
type TextEditorState = { mode: "edit"; index: number } | { mode: "new" };

function DocumentRoot({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLElement>) {
  const [blocks, setBlocks] = useState<ReactNode[]>(() =>
    Children.toArray(children),
  );
  const [dragSource, setDragSource] = useState<number | null>(null);
  const [dropTarget, setDropTarget] = useState<DropTarget | null>(null);
  const [editingBlock, setEditingBlock] = useState<TextEditorState | null>(
    null,
  );
  const [textDraft, setTextDraft] = useState("");
  const blocksListRef = useRef<HTMLDivElement>(null);
  const nextTextBlockId = useRef(0);
  const closeTextEditor = useCallback(() => setEditingBlock(null), []);

  function openTextEditor(index: number, block: ReactNode) {
    if (!isParagraphBlock(block)) return;
    setTextDraft(getPlainText(block.props.children));
    setEditingBlock({ mode: "edit", index });
  }

  function handleAddBlock(blockType: NotebookBlockType) {
    if (blockType !== "text") return;
    setTextDraft("");
    setEditingBlock({ mode: "new" });
  }

  function saveTextBlock() {
    if (!editingBlock) return;

    if (editingBlock.mode === "new") {
      const newBlock = (
        <TextBlock key={`text-block-${++nextTextBlockId.current}`}>
          {textDraft}
        </TextBlock>
      );
      setBlocks((current) => {
        const addControlIndex = current.findIndex(isAddBlock);
        const insertAt = addControlIndex < 0 ? current.length : addControlIndex;
        return [
          ...current.slice(0, insertAt),
          newBlock,
          ...current.slice(insertAt),
        ];
      });
    } else {
      setBlocks((current) =>
        current.map((block, index) =>
          index === editingBlock.index && isParagraphBlock(block)
            ? cloneElement(block, {}, textDraft)
            : block,
        ),
      );
    }

    closeTextEditor();
  }

  function handleTextBlockKeyDown(
    event: KeyboardEvent<HTMLDivElement>,
    index: number,
    block: ReactNode,
  ) {
    if (event.target !== event.currentTarget) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openTextEditor(index, block);
    }
  }

  function getDropTarget(clientY: number): DropTarget | null {
    const blockElements =
      blocksListRef.current?.querySelectorAll<HTMLElement>(
        "[data-block-index]",
      );
    if (!blockElements?.length) return null;

    for (const element of blockElements) {
      const index = Number(element.dataset.blockIndex);
      const bounds = element.getBoundingClientRect();
      if (clientY < bounds.top + bounds.height / 2) {
        return { index, position: "before" };
      }
    }

    return {
      index: blockElements.length - 1,
      position: "after",
    };
  }

  function handleDragOver(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    if (dragSource === null) return;

    const target = getDropTarget(event.clientY);
    if (target) setDropTarget(target);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    if (dragSource === null) return;

    const target = getDropTarget(event.clientY) ?? dropTarget;
    if (!target) return;

    const reordered = [...blocks];
    const [movedBlock] = reordered.splice(dragSource, 1);
    let insertionIndex = target.index + (target.position === "after" ? 1 : 0);
    if (insertionIndex > dragSource) insertionIndex -= 1;
    reordered.splice(insertionIndex, 0, movedBlock);
    setBlocks(reordered);
    setDragSource(null);
    setDropTarget(null);
  }

  function handleDragEnd() {
    setDragSource(null);
    setDropTarget(null);
  }

  return (
    <article
      className={`relative mx-auto w-full max-w-[850px] min-h-212.5 rounded-card py-7 pl-25 pr-25 sm:py-8 ${className}`}
      {...props}
    >
      <NotebookPaper />
      <div
        ref={blocksListRef}
        role="list"
        aria-label="Blocos da anotação"
        className="relative z-10 space-y-5"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        {blocks.map((block, index) => {
          const isTextBlock = isParagraphBlock(block);
          const renderedBlock = isAddBlock(block)
            ? cloneElement(block, { onSelectBlock: handleAddBlock })
            : block;
          const showBefore =
            dropTarget?.index === index && dropTarget.position === "before";
          const showAfter =
            dropTarget?.index === index && dropTarget.position === "after";

          return (
            <div
              key={blockKey(block, index)}
              data-block-index={index}
              role="listitem"
              aria-roledescription="bloco arrastável"
              aria-label={
                isTextBlock ? "Bloco de texto, clique para editar" : undefined
              }
              tabIndex={isTextBlock ? 0 : undefined}
              className={`group relative ${dragSource === index ? "opacity-45" : ""}`}
              onClick={(event) => {
                if (!isTextBlock) return;
                if (
                  event.target instanceof Element &&
                  event.target.closest("button, a")
                )
                  return;
                openTextEditor(index, block);
              }}
              onKeyDown={(event) => handleTextBlockKeyDown(event, index, block)}
            >
              {showBefore && (
                <span
                  aria-hidden="true"
                  className="absolute -top-3 left-0 right-0 z-20 h-[3px] rounded-full bg-primary shadow-[0_0_0_2px_rgb(255_255_255/80%)]"
                />
              )}
              {showAfter && (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-3 left-0 right-0 z-20 h-[3px] rounded-full bg-primary shadow-[0_0_0_2px_rgb(255_255_255/80%)]"
                />
              )}
              <button
                type="button"
                draggable
                aria-label={`Mover bloco ${index + 1}`}
                title="Arraste para reordenar"
                onDragStart={(event) => {
                  event.dataTransfer.effectAllowed = "move";
                  event.dataTransfer.setData("text/plain", String(index));
                  setDragSource(index);
                }}
                onDragEnd={handleDragEnd}
                className="absolute -left-10 top-0 z-20 flex size-7 cursor-pointer touch-none items-center justify-center rounded-control border border-border bg-surface text-foreground-subtle opacity-0 shadow-card transition hover:bg-primary-soft hover:text-primary focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-primary group-hover:opacity-100 group-focus-within:opacity-100 active:cursor-grabbing"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="size-4"
                  fill="currentColor"
                >
                  <circle cx="5" cy="4" r="1" />
                  <circle cx="11" cy="4" r="1" />
                  <circle cx="5" cy="8" r="1" />
                  <circle cx="11" cy="8" r="1" />
                  <circle cx="5" cy="12" r="1" />
                  <circle cx="11" cy="12" r="1" />
                </svg>
              </button>
              {renderedBlock}
            </div>
          );
        })}
      </div>
      <NotebookTextEditor
        open={editingBlock !== null}
        value={textDraft}
        onChange={setTextDraft}
        onClose={closeTextEditor}
        onSave={saveTextBlock}
      >
        <NotebookTextEditor.Panel>
          <NotebookTextEditor.Header>
            <NotebookTextEditor.Title>
              {editingBlock?.mode === "new"
                ? "Novo bloco de texto"
                : "Editar texto"}
            </NotebookTextEditor.Title>
            <NotebookTextEditor.Close />
          </NotebookTextEditor.Header>
          <NotebookTextEditor.Toolbar>
            <NotebookTextEditor.Action label="Negrito" prefix="**">
              B
            </NotebookTextEditor.Action>
            <NotebookTextEditor.Action
              label="Itálico"
              prefix="*"
              className="italic"
            >
              I
            </NotebookTextEditor.Action>
            <NotebookTextEditor.Action
              label="Sublinhado"
              prefix="__"
              className="underline"
            >
              U
            </NotebookTextEditor.Action>
            <span
              aria-hidden="true"
              className="mx-1 h-5 border-l border-border"
            />
            <NotebookTextEditor.Action
              label="Código em linha"
              prefix="`"
              className="font-mono"
            >
              &lt;/&gt;
            </NotebookTextEditor.Action>
            <NotebookTextEditor.Action
              label="Link"
              prefix="["
              suffix="](https://...)"
              className="font-normal"
            >
              Link
            </NotebookTextEditor.Action>
          </NotebookTextEditor.Toolbar>
          <NotebookTextEditor.Textarea />
          <NotebookTextEditor.Footer>
            <NotebookTextEditor.Hint>
              Selecione um trecho e escolha uma formatação.
            </NotebookTextEditor.Hint>
            <div className="flex items-center gap-2">
              <NotebookTextEditor.Cancel />
              <NotebookTextEditor.Save>
                {editingBlock?.mode === "new"
                  ? "Adicionar bloco"
                  : "Salvar alterações"}
              </NotebookTextEditor.Save>
            </div>
          </NotebookTextEditor.Footer>
        </NotebookTextEditor.Panel>
      </NotebookTextEditor>
    </article>
  );
}

function isAddBlock(
  block: ReactNode,
): block is ReactElement<NotebookAddBlockProps> {
  return isValidElement(block) && block.type === AddBlock;
}

function isParagraphBlock(
  block: ReactNode,
): block is ReactElement<{ children?: ReactNode }> {
  return isValidElement(block) && block.type === TextBlock;
}

function getPlainText(content: ReactNode): string {
  return Children.toArray(content)
    .map((part) => {
      if (typeof part === "string" || typeof part === "number")
        return String(part);
      if (isValidElement(part) && part.type === "br") return "\n";
      return "";
    })
    .join("");
}

function blockKey(block: ReactNode, index: number) {
  return block && typeof block === "object" && "key" in block && block.key
    ? block.key
    : index;
}

const Callout = Object.assign(CalloutBlock, { Author: CalloutAuthor });

const NotebookDocument = Object.assign(DocumentRoot, {
  Date: DateBlock,
  Title: TitleBlock,
  Paragraph: TextBlock,
  Callout,
  CalloutAuthor,
  Diagram: DiagramBlock,
  AddBlock,
});

export default NotebookDocument;
