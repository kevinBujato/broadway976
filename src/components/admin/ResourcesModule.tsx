"use client";

import { useState, useRef } from "react";
import {
  Upload,
  FileText,
  Trash2,
  Copy,
  Check,
  ExternalLink,
  Image as ImageIcon,
  FolderOpen,
} from "lucide-react";
import { AdminLang, MediaAsset } from "./adminTypes";

interface ResourcesModuleProps {
  lang: AdminLang;
  assets: MediaAsset[];
  onRefreshAssets: () => void;
}

export default function ResourcesModule({ lang, assets, onRefreshAssets }: ResourcesModuleProps) {
  const es = lang === "es";
  const [categoryFilter, setCategoryFilter] = useState<
    "all" | "property" | "gallery" | "documents" | "uploads"
  >("all");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filtered =
    categoryFilter === "all" ? assets : assets.filter((a) => a.category === categoryFilter);

  const imagesCount = assets.filter((a) => a.type === "image").length;
  const pdfsCount = assets.filter((a) => a.type === "pdf").length;

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/media", { method: "POST", body: formData });
      const data = await res.json();
      if (!data.success) {
        setUploadError(data.message || "Error al subir el archivo");
      } else {
        onRefreshAssets();
      }
    } catch {
      setUploadError("Error de red al subir el archivo");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleDelete = async (url: string) => {
    try {
      const res = await fetch(`/api/media?url=${encodeURIComponent(url)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        onRefreshAssets();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCopy = (url: string) => {
    navigator.clipboard?.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 1800);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2B1B12]">
            {es ? "Recursos" : "Resources"}
          </h1>
          <p className="text-xs sm:text-sm text-[#6B5D54] mt-1">
            {es
              ? "Imágenes y documentos PDF usados en la landing page y en el editor."
              : "Images and PDF documents used by the landing page and section editor."}
          </p>
        </div>

        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".jpg,.jpeg,.png,.webp,.pdf"
            onChange={handleUpload}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center px-4 py-2.5 rounded-xl bg-[#7D4028] hover:bg-[#66331F] text-white text-xs font-semibold transition disabled:opacity-60"
          >
            <Upload className="w-4 h-4 mr-1.5" />
            {uploading
              ? es
                ? "Subiendo..."
                : "Uploading..."
              : es
              ? "Subir Imagen o PDF"
              : "Upload Image or PDF"}
          </button>
        </div>
      </div>

      {uploadError && (
        <div className="p-3 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] text-xs font-semibold text-[#BE123C]">
          {uploadError}
        </div>
      )}

      {/* Summary & Filter Pills */}
      <div className="bg-white rounded-2xl p-4 sm:px-6 border border-[#EAE4DC] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "all", label: `${es ? "Todos" : "All"} (${assets.length})` },
              { id: "property", label: es ? "Imágenes Principales" : "Property Photos" },
              { id: "gallery", label: es ? "Galería 3D" : "3D Gallery" },
              { id: "documents", label: `PDFs (${pdfsCount})` },
              { id: "uploads", label: es ? "Subidos" : "Uploaded" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategoryFilter(tab.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition border ${
                categoryFilter === tab.id
                  ? "bg-[#7D4028] text-white border-[#7D4028]"
                  : "bg-[#FAF7F2] text-[#5C4E45] border-[#EAE4DC] hover:bg-[#F1EAE0]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs text-[#6B5D54]">
          <span className="inline-flex items-center">
            <ImageIcon className="w-3.5 h-3.5 mr-1 text-[#7D4028]" /> {imagesCount}{" "}
            {es ? "imágenes" : "images"}
          </span>
          <span className="inline-flex items-center">
            <FileText className="w-3.5 h-3.5 mr-1 text-[#7D4028]" /> {pdfsCount} PDFs
          </span>
        </div>
      </div>

      {/* Assets Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 border border-[#EAE4DC] text-center text-sm text-[#8C7B70]">
          <FolderOpen className="w-8 h-8 mx-auto mb-2 text-[#B5A89E]" />
          {es ? "No hay archivos en esta categoría." : "No files in this category."}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((asset) => (
            <div
              key={asset.id}
              className="bg-white rounded-2xl border border-[#EAE4DC] overflow-hidden flex flex-col justify-between group"
            >
              <div className="relative aspect-[16/10] bg-[#FAF7F2] border-b border-[#F2EDE6] flex items-center justify-center overflow-hidden">
                {asset.type === "image" ? (
                  <img
                    src={asset.url}
                    alt={asset.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-[#7D4028] p-4">
                    <FileText className="w-10 h-10 mb-1.5" />
                    <span className="text-[11px] font-bold uppercase tracking-wider">PDF</span>
                  </div>
                )}
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/90 text-[#3D312A] border border-[#EAE4DC]">
                  {asset.category}
                </span>
              </div>

              <div className="p-3.5 space-y-2.5">
                <div>
                  <p className="text-xs font-bold text-[#2B1B12] truncate" title={asset.name}>
                    {asset.name}
                  </p>
                  <p className="text-[10px] text-[#8C7B70] font-mono truncate">{asset.url}</p>
                  <span className="text-[10px] text-[#8C7B70]">{asset.sizeKb} KB</span>
                </div>

                <div className="flex items-center justify-between gap-1.5 pt-1 border-t border-[#F2EDE6]">
                  <button
                    type="button"
                    onClick={() => handleCopy(asset.url)}
                    className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#FAF7F2] hover:bg-[#F1EAE0] text-[#3D312A] text-[11px] font-semibold transition"
                  >
                    {copiedUrl === asset.url ? (
                      <>
                        <Check className="w-3 h-3 mr-1 text-[#047857]" />{" "}
                        {es ? "Copiado" : "Copied"}
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 mr-1" /> {es ? "Copiar ruta" : "Copy path"}
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-1">
                    <a
                      href={asset.url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#F1EAE0] text-[#3D312A]"
                      title="Abrir archivo"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    {asset.deletable && (
                      <button
                        type="button"
                        onClick={() => handleDelete(asset.url)}
                        className="p-1.5 rounded-lg bg-[#FFF1F2] hover:bg-[#FFE4E6] text-[#BE123C]"
                        title="Eliminar archivo subido"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
