"use client";

import { Image as ImageIcon, FileText } from "lucide-react";
import { BilingualText, SectionStyle } from "@/lib/landingConfig";

export function BilingualInput({
  label,
  value,
  onChange,
  multiline = false,
}: {
  label: string;
  value?: BilingualText;
  onChange: (next: BilingualText) => void;
  multiline?: boolean;
}) {
  const safe = value || { en: "", es: "" };
  const InputTag = multiline ? "textarea" : "input";

  return (
    <div className="space-y-1.5">
      <span className="block text-[11px] font-bold text-[#3D312A]">{label}</span>
      <div className="space-y-1.5">
        <div className="relative">
          <span className="absolute left-2.5 top-2 text-[9px] font-bold uppercase text-[#8C7B70]">
            EN
          </span>
          <InputTag
            value={safe.en}
            rows={multiline ? 2 : undefined}
            onChange={(e) => onChange({ ...safe, en: e.target.value })}
            className="w-full pl-9 pr-2.5 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#EAE4DC] text-xs text-[#2B1B12] focus:outline-none focus:ring-2 focus:ring-[#7D4028]/30"
          />
        </div>
        <div className="relative">
          <span className="absolute left-2.5 top-2 text-[9px] font-bold uppercase text-[#8C7B70]">
            ES
          </span>
          <InputTag
            value={safe.es}
            rows={multiline ? 2 : undefined}
            onChange={(e) => onChange({ ...safe, es: e.target.value })}
            className="w-full pl-9 pr-2.5 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#EAE4DC] text-xs text-[#2B1B12] focus:outline-none focus:ring-2 focus:ring-[#7D4028]/30"
          />
        </div>
      </div>
    </div>
  );
}

export function ColorControl({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (hex: string) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-1">
      <span className="text-xs font-medium text-[#3D312A]">{label}</span>
      <div className="flex items-center space-x-2">
        <span className="text-[11px] font-mono text-[#8C7B70] uppercase">{value}</span>
        <input
          type="color"
          value={value || "#ffffff"}
          onChange={(e) => onChange(e.target.value)}
          className="w-7 h-7 rounded-md border border-[#EAE4DC] cursor-pointer bg-transparent p-0"
        />
      </div>
    </div>
  );
}

export function MediaControl({
  label,
  url,
  type = "image",
  onPick,
}: {
  label: string;
  url: string;
  type?: "image" | "pdf";
  onPick: () => void;
}) {
  return (
    <div className="space-y-1.5">
      <span className="block text-[11px] font-bold text-[#3D312A]">{label}</span>
      <div className="flex items-center gap-2.5 p-2 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC]">
        <div className="w-12 h-10 rounded-lg overflow-hidden bg-white border border-[#EAE4DC] flex items-center justify-center shrink-0">
          {type === "image" && url ? (
            <img src={url} alt={label} className="w-full h-full object-cover" />
          ) : type === "pdf" ? (
            <FileText className="w-5 h-5 text-[#7D4028]" />
          ) : (
            <ImageIcon className="w-5 h-5 text-[#8C7B70]" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-mono text-[#5C4E45] truncate">
            {url || "Sin seleccionar"}
          </p>
          <button
            type="button"
            onClick={onPick}
            className="mt-0.5 text-[11px] font-bold text-[#7D4028] hover:underline"
          >
            Elegir / Adjuntar {type === "pdf" ? "PDF" : "Imagen"}
          </button>
        </div>
      </div>
    </div>
  );
}

export function SectionStyleControls({
  style,
  onChange,
}: {
  style: SectionStyle;
  onChange: (next: SectionStyle) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="space-y-2 p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC]">
        <span className="block text-[10px] font-bold uppercase tracking-wider text-[#8C7B70]">
          Colores de la Sección
        </span>
        <ColorControl
          label="Fondo"
          value={style.backgroundColor}
          onChange={(v) => onChange({ ...style, backgroundColor: v })}
        />
        <ColorControl
          label="Texto / Títulos"
          value={style.textColor}
          onChange={(v) => onChange({ ...style, textColor: v })}
        />
        <ColorControl
          label="Color Acento / Botón"
          value={style.accentColor}
          onChange={(v) => onChange({ ...style, accentColor: v })}
        />
      </div>

      <div className="space-y-2">
        <label className="block text-[11px] font-bold text-[#3D312A]">
          Tamaño de Título
        </label>
        <div className="grid grid-cols-4 gap-1.5">
          {(["sm", "md", "lg", "xl"] as const).map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => onChange({ ...style, headingSize: sz })}
              className={`py-1.5 rounded-lg text-xs font-bold uppercase border transition ${
                style.headingSize === sz
                  ? "bg-[#7D4028] text-white border-[#7D4028]"
                  : "bg-[#FAF7F2] text-[#5C4E45] border-[#EAE4DC]"
              }`}
            >
              {sz}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-[11px] font-bold text-[#3D312A]">
          Espaciado Vertical
        </label>
        <div className="grid grid-cols-3 gap-1.5">
          {(
            [
              { id: "compact", label: "Compacto" },
              { id: "normal", label: "Normal" },
              { id: "spacious", label: "Amplio" },
            ] as const
          ).map((pad) => (
            <button
              key={pad.id}
              type="button"
              onClick={() => onChange({ ...style, paddingY: pad.id })}
              className={`py-1.5 rounded-lg text-[11px] font-semibold border transition ${
                style.paddingY === pad.id
                  ? "bg-[#7D4028] text-white border-[#7D4028]"
                  : "bg-[#FAF7F2] text-[#5C4E45] border-[#EAE4DC]"
              }`}
            >
              {pad.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
