"use client";

import useModal from "../../../src/hooks/useModal";
import BlockPickerModal from "../../UI/BlockPickerModal";

const blockOptions = [
  {
    icon: "text",
    label: "Texto",
    description: "Adicione um texto formatado com Markdown.",
  },
  {
    icon: "image",
    label: "Imagem",
    description: "Insira imagens com diferentes layouts.",
  },
  {
    icon: "activity",
    label: "Atividade",
    description: "Crie uma atividade no Google Classroom.",
  },
  {
    icon: "date",
    label: "Data",
    description: "Inicie uma nova seção de nota.",
  },
  {
    icon: "file",
    label: "Arquivo",
    description: "Anexe arquivos da sua unidade.",
  },
  {
    icon: "event",
    label: "Evento",
    description: "Crie um evento no Google Calendar.",
  },
  {
    icon: "checklist",
    label: "Checklist",
    description: "Lista de tarefas pessoais.",
  },
  {
    icon: "code",
    label: "Código",
    description: "Adicione trechos de código com syntax highlighting.",
  },
  {
    icon: "link",
    label: "Link",
    description: "Cole um link e ele será transformado em um card.",
  },
  {
    icon: "table",
    label: "Tabela",
    description: "Organize seus dados em uma tabela.",
  },
] as const;

export type NotebookBlockType = (typeof blockOptions)[number]["icon"];

export type NotebookAddBlockProps = {
  onSelectBlock?: (blockType: NotebookBlockType) => void;
};

function AddBlock({ onSelectBlock }: NotebookAddBlockProps = {}) {
  const modal = useModal();

  return (
    <>
      <button
        type="button"
        onClick={modal.open}
        className="flex h-9 w-full cursor-pointer items-center justify-center gap-1 rounded-control border border-dashed border-border-strong text-[10px] font-medium text-foreground-subtle transition hover:border-primary hover:bg-primary-soft hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
      >
        <span aria-hidden="true" className="text-sm">
          ＋
        </span>
        Adicionar bloco
      </button>

      <BlockPickerModal open={modal.isOpen} onClose={modal.close}>
        <BlockPickerModal.Panel>
          <BlockPickerModal.Header>
            <BlockPickerModal.Title>Adicionar bloco</BlockPickerModal.Title>
            <BlockPickerModal.Close />
          </BlockPickerModal.Header>
          <BlockPickerModal.List>
            {blockOptions.map((option) => (
              <BlockPickerModal.Option
                key={option.icon}
                {...option}
                onClick={() => onSelectBlock?.(option.icon)}
              />
            ))}
          </BlockPickerModal.List>
        </BlockPickerModal.Panel>
      </BlockPickerModal>
    </>
  );
}

export default AddBlock;
