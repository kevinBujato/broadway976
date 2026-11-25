"use client";

import { useState, useRef } from "react";
import { X, Upload, FileText, Check } from "lucide-react";
import { MediaAsset } from "./adminTypes";

interface MediaPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  assets: MediaAsset[];
  filterType: "image" | "pdf" | "all";
  currentUrl?: string;
  onSelect: (url: string) => void;
  onRefreshAssets: () => void;
}

export default function MediaPickerModal({
  isOpen,
  onClose,
  assets,
  filterType,
  currentUrl,
  onSelect,
  onRefreshAssets,
}: MediaPickerModalProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const filtered =
    filterType === "all" ? assets : assets.filter((a) => a.type === filterType);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/media", { method: "POST", body: formData });
      const data = await res.json();
      if (data.success && data.asset) {
        onRefreshAssets();
        onSelect(data.asset.url);
        onClose();
      } else {
        setError(data.message || "Error al subir archivo");
      }
    } catch {
      setError("Error de red al subir archivo");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-[#EAE4DC] shadow-2xl max-w-4xl w-full max-h-[85vh] flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-[#F2EDE6] flex items-center justify-between">
          <div>
            <h3 className="font-serif font-bold text-lg text-[#2B1B12]">
              Seleccionar {filterType === "pdf" ? "Documento PDF" : "Imagen"} desde Recursos
            </h3>
            <p className="text-xs text-[#8C7B70]">
              Elige un archivo guardado del proyecto o adjunta uno nuevo desde tu computadora.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept={filterType === "pdf" ? ".pdf" : ".jpg,.jpeg,.png,.webp"}
              onChange={handleUpload}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center px-3.5 py-2 rounded-xl bg-[#7D4028] hover:bg-[#66331F] text-white text-xs font-semibold transition"
            >
              <Upload className="w-3.5 h-3.5 mr-1.5" />
              {uploading ? "Subiendo..." : "Subir Nuevo"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-[#8C7B70] hover:bg-[#FAF7F2]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {error && (
          <div className="mx-6 mt-3 p-2.5 rounded-lg bg-[#FFF1F2] border border-[#FECDD3] text-xs font-semibold text-[#BE123C]">
            {error}
          </div>
        )}

        <div className="p-6 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
          {filtered.map((asset) => {
            const isSelected = currentUrl === asset.url;
            return (
              <button
                key={asset.id}
                type="button"
                onClick={() => {
                  onSelect(asset.url);
                  onClose();
                }}
                className={`text-left rounded-xl overflow-hidden border transition flex flex-col ${
                  isSelected
                    ? "border-[#7D4028] ring-2 ring-[#7D4028]/30 bg-[#FAF7F2]"
                    : "border-[#EAE4DC] hover:border-[#C7B8AC] bg-white"
                }`}
              >
                <div className="relative aspect-[4/3] w-full bg-[#FAF7F2] flex items-center justify-center overflow-hidden">
                  {asset.type === "image" ? (
                    <img src={asset.url} alt={asset.name} className="w-full h-full object-cover" />
                  ) : (
                    <FileText className="w-8 h-8 text-[#7D4028]" />
                  )}
                  {isSelected && (
                    <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#7D4028] text-white flex items-center justify-center shadow">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
                <div className="p-2.5">
                  <p className="text-[11px] font-bold text-[#2B1B12] truncate">{asset.name}</p>
                  <p className="text-[10px] text-[#8C7B70]">{asset.category} • {asset.sizeKb} KB</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
