"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import DiagramManagerModal, { type DiagramAsset } from "./ManagerModal";
import TableEditorModal from "./TableEditorModal";

function DiagramBlock({ className = "" }: { className?: string }) {
  const [assets, setAssets] = useState<DiagramAsset[]>([
    {
      id: "table-client",
      type: "table",
      name: "Cliente",
      fields: ["id_cliente", "nome", "email"],
    },
    {
      id: "table-order",
      type: "table",
      name: "Pedido",
      fields: ["id_pedido", "id_cliente", "data"],
    },
    {
      id: "image-database",
      type: "image",
      name: "Imagem do banco de dados",
      visual: "database",
    },
  ]);
  const [managerOpen, setManagerOpen] = useState(false);
  const [editingTableId, setEditingTableId] = useState<string | null>(null);
  const [isCreatingTable, setIsCreatingTable] = useState(false);
  const [draftName, setDraftName] = useState("");
  const [draftFields, setDraftFields] = useState<string[]>([]);
  const nextAssetId = useRef(0);

  function addTable() {
    const count = assets.filter((asset) => asset.type === "table").length + 1;
    setManagerOpen(false);
    setEditingTableId(null);
    setIsCreatingTable(true);
    setDraftName(`Nova tabela ${count}`);
    setDraftFields(["id", "campo"]);
  }

  function editTable(table: Extract<DiagramAsset, { type: "table" }>) {
    setManagerOpen(false);
    setIsCreatingTable(false);
    setEditingTableId(table.id);
    setDraftName(table.name);
    setDraftFields([...table.fields]);
  }

  function saveTable() {
    const name = draftName.trim();
    const fields = draftFields.map((field) => field.trim()).filter(Boolean);
    if (!name || fields.length === 0) return;

    if (isCreatingTable) {
      const id = `table-new-${nextAssetId.current++}`;
      setAssets((current) => [...current, { id, type: "table", name, fields }]);
    } else if (editingTableId) {
      setAssets((current) => current.map((asset) =>
        asset.id === editingTableId && asset.type === "table"
          ? { ...asset, name, fields }
          : asset,
      ));
    }

    closeTableEditor();
  }

  function closeTableEditor() {
    setEditingTableId(null);
    setIsCreatingTable(false);
  }

  function changeField(index: number, value: string) {
    setDraftFields((current) => current.map((field, fieldIndex) =>
      fieldIndex === index ? value : field,
    ));
  }

  function addImage(image: { name: string; src: string }) {
    const id = `image-upload-${nextAssetId.current++}`;
    setAssets((current) => [...current, { id, type: "image", ...image }]);
  }

  function removeAsset(id: string) {
    setAssets((current) => current.filter((asset) => asset.id !== id));
  }

  function openManager() {
    setManagerOpen(true);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openManager();
    }
  }

  return (
    <>
      <div
        role="button"
        tabIndex={0}
        aria-label="Gerenciar tabelas e imagens do diagrama"
        onClick={openManager}
        onKeyDown={handleKeyDown}
        className={`cursor-pointer rounded-control outline-none transition hover:ring-2 hover:ring-primary/25 focus-visible:ring-2 focus-visible:ring-primary ${className}`}
        title="Clique para adicionar ou remover tabelas e imagens"
      >
        {assets.length === 0 ? (
          <div className="flex min-h-28 items-center justify-center rounded-control border border-dashed border-border-strong text-xs font-medium text-foreground-subtle hover:border-primary hover:bg-primary-soft/30 hover:text-primary">
            + Adicionar tabela ou imagem
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-[1fr_1fr_1.05fr]">
            {assets.map((asset, index) =>
              asset.type === "table" ? (
                <TablePreview
                  key={asset.id}
                  asset={asset}
                  onEdit={() => editTable(asset)}
                  hasConnections={
                    index > 0 && assets[index - 1]?.type === "table"
                  }
                />
              ) : asset.src ? (
                <div
                  key={asset.id}
                  className="relative aspect-[16/10] min-h-[112px] overflow-hidden rounded-control border border-border bg-surface-muted"
                >
                  <Image
                    src={asset.src}
                    alt={asset.name}
                    fill
                    unoptimized
                    sizes="(max-width: 850px) 90vw, 350px"
                    className="object-contain"
                  />
                </div>
              ) : (
                <DatabaseImagePreview key={asset.id} />
              ),
            )}
          </div>
        )}
      </div>

      <DiagramManagerModal
        open={managerOpen}
        onClose={() => setManagerOpen(false)}
        onAddTable={addTable}
        onAddImage={addImage}
        onRemove={removeAsset}
      >
        <DiagramManagerModal.Panel>
          <DiagramManagerModal.Header>
            <DiagramManagerModal.Title>Tabelas e imagens</DiagramManagerModal.Title>
            <DiagramManagerModal.Close />
          </DiagramManagerModal.Header>
          <DiagramManagerModal.Description>
            Gerencie os elementos que aparecem neste diagrama.
          </DiagramManagerModal.Description>
          <DiagramManagerModal.Actions>
            <DiagramManagerModal.AddTable />
            <DiagramManagerModal.AddImage />
          </DiagramManagerModal.Actions>
          <DiagramManagerModal.AssetList>
            {assets.length === 0 ? (
              <DiagramManagerModal.Empty>
                Este diagrama ainda não tem tabelas ou imagens.
              </DiagramManagerModal.Empty>
            ) : (
              assets.map((asset) => (
                <DiagramManagerModal.Asset key={asset.id} asset={asset} />
              ))
            )}
          </DiagramManagerModal.AssetList>
        </DiagramManagerModal.Panel>
      </DiagramManagerModal>

      <TableEditorModal
        open={isCreatingTable || editingTableId !== null}
        name={draftName}
        fields={draftFields}
        onNameChange={setDraftName}
        onFieldChange={changeField}
        onAddField={() => setDraftFields((current) => [...current, ""])}
        onRemoveField={(index) => setDraftFields((current) => current.filter((_, fieldIndex) => fieldIndex !== index))}
        onClose={closeTableEditor}
        onSave={saveTable}
      >
        <TableEditorModal.Panel>
          <TableEditorModal.Header>
            <TableEditorModal.Title>
              {isCreatingTable ? "Nova tabela" : "Editar tabela"}
            </TableEditorModal.Title>
            <TableEditorModal.Close />
          </TableEditorModal.Header>
          <TableEditorModal.Name />
          <TableEditorModal.Fields />
          <TableEditorModal.Footer>
            <TableEditorModal.Cancel />
            <TableEditorModal.Save />
          </TableEditorModal.Footer>
        </TableEditorModal.Panel>
      </TableEditorModal>
    </>
  );
}

function TablePreview({
  asset,
  hasConnections,
  onEdit,
}: {
  asset: Extract<DiagramAsset, { type: "table" }>;
  hasConnections: boolean;
  onEdit: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={`Editar tabela ${asset.name}`}
      onClick={(event) => {
        event.stopPropagation();
        onEdit();
      }}
      className="relative cursor-pointer rounded-control border border-border bg-surface p-3 text-left shadow-[0_2px_7px_rgba(30,55,100,0.04)] transition hover:border-primary/50 hover:shadow-primary/10 focus-visible:outline-2 focus-visible:outline-primary"
    >
      {hasConnections && (
        <span
          aria-hidden="true"
          className="absolute -left-3 top-1/2 hidden w-3 border-t border-primary/50 sm:block"
        />
      )}
      <span
        aria-hidden="true"
        className="absolute -right-3 top-1/2 hidden w-3 border-t border-primary/50 sm:block"
      />
      <h2 className="mb-2 truncate border-b border-border pb-1.5 text-[11px] font-semibold text-foreground">
        {asset.name}
      </h2>
      <div className="text-[10px] leading-[1.6] text-foreground-muted">
        {asset.fields.map((field, index) => (
          <span key={`${asset.id}-${index}`} className="block truncate">
            {field}
          </span>
        ))}
      </div>
    </button>
  );
}

function DatabaseImagePreview() {
  return (
    <div className="flex min-h-[112px] items-center justify-center overflow-hidden rounded-control bg-[#101a42] p-3">
      <svg
        aria-hidden="true"
        viewBox="0 0 180 100"
        className="h-full max-h-[112px] w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="diagram-db-cylinder" x1="79" y1="20" x2="111" y2="78" gradientUnits="userSpaceOnUse">
            <stop stopColor="#55C8FF" />
            <stop offset="1" stopColor="#3862F4" />
          </linearGradient>
          <linearGradient id="diagram-db-floor" x1="43" y1="63" x2="140" y2="105" gradientUnits="userSpaceOnUse">
            <stop stopColor="#483CC8" stopOpacity=".15" />
            <stop offset="1" stopColor="#31A9FF" stopOpacity=".5" />
          </linearGradient>
        </defs>
        <path d="m16 75 68-38 81 41-66 21-83-24Z" fill="url(#diagram-db-floor)" />
        <path d="m33 69 53-30 63 33-53 29-63-32Z" stroke="#6684FF" strokeOpacity=".4" />
        <path d="m48 62 38-21 47 25-39 21-46-25Z" stroke="#6684FF" strokeOpacity=".28" />
        <path d="M75 31v31c0 7 9 12 20 12s20-5 20-12V31" fill="url(#diagram-db-cylinder)" />
        <path d="M75 31v31c0 7 9 12 20 12s20-5 20-12V31" stroke="#74D8FF" strokeWidth="1.5" />
        <ellipse cx="95" cy="31" rx="20" ry="9" fill="#4A72FF" />
        <path d="M75 42c0 5 9 9 20 9s20-4 20-9M75 53c0 5 9 9 20 9s20-4 20-9" stroke="#91E4FF" strokeOpacity=".8" />
        <circle cx="95" cy="31" r="2" fill="#B8F2FF" />
      </svg>
    </div>
  );
}

export default DiagramBlock;
