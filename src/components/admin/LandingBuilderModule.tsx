"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  Monitor,
  Tablet,
  Smartphone,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  Copy,
  Trash2,
  Plus,
  Save,
  Check,
  MousePointerClick,
  Palette,
  Layers,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  X,
  Search,
} from "lucide-react";
import {
  LandingConfig,
  LandingSection,
  SectionType,
  SECTION_CATALOG,
  getDefaultSectionSettings,
} from "@/lib/landingConfig";
import { AdminLang, MediaAsset } from "./adminTypes";
import MediaPickerModal from "./MediaPickerModal";
import {
  BilingualInput,
  ColorControl,
  MediaControl,
  SectionStyleControls,
} from "./BuilderInspectorControls";

interface LandingBuilderModuleProps {
  lang: AdminLang;
  assets: MediaAsset[];
  onRefreshAssets: () => void;
}

export default function LandingBuilderModule({
  lang,
  assets,
  onRefreshAssets,
}: LandingBuilderModuleProps) {
  const es = lang === "es";
  const [config, setConfig] = useState<LandingConfig | null>(null);
  const [selectedId, setSelectedId] = useState<string>("hero_main");
  const [leftTab, setLeftTab] = useState<"sections" | "theme">("sections");
  const [inspectorTab, setInspectorTab] = useState<"content" | "style">("content");
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [inspectorActive, setInspectorActive] = useState(true);
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [rightCollapsed, setRightCollapsed] = useState(false);
  const [canvasWidthPx, setCanvasWidthPx] = useState(900);
  const [saving, setSaving] = useState(false);
  const [saveToast, setSaveToast] = useState("");
  const canvasBoxRef = useRef<HTMLDivElement>(null);

  // Add Section Modal
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [insertAtIndex, setInsertAtIndex] = useState<number | null>(null);
  const [catalogSearch, setCatalogSearch] = useState("");

  // Media Picker Modal
  const [mediaPicker, setMediaPicker] = useState<{
    open: boolean;
    filterType: "image" | "pdf";
    currentUrl: string;
    onSelect: (url: string) => void;
  }>({
    open: false,
    filterType: "image",
    currentUrl: "",
    onSelect: () => {},
  });

  const iframeRef = useRef<HTMLIFrameElement>(null);

  const loadConfig = useCallback(async () => {
    try {
      const res = await fetch("/api/landing-config");
      const data = await res.json();
      if (data.success && data.config) {
        setConfig(data.config);
        if (data.config.sections?.[0]?.id) {
          setSelectedId(data.config.sections[0].id);
        }
      }
    } catch (err) {
      console.error("Failed to load landing config:", err);
    }
  }, []);

  useEffect(() => {
    loadConfig();
  }, [loadConfig]);

  // Sync live config to iframe via postMessage
  const postToPreview = useCallback((msg: Record<string, unknown>) => {
    iframeRef.current?.contentWindow?.postMessage(msg, "*");
  }, []);

  useEffect(() => {
    if (config) {
      postToPreview({ type: "LANDING_CONFIG_UPDATE", config });
    }
  }, [config, postToPreview]);

  useEffect(() => {
    postToPreview({ type: "SET_INSPECTOR_ACTIVE", active: inspectorActive });
  }, [inspectorActive, postToPreview]);

  useEffect(() => {
    postToPreview({ type: "SET_LANG", lang });
  }, [lang, postToPreview]);

  useEffect(() => {
    const el = canvasBoxRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const updateWidth = () => setCanvasWidthPx(el.clientWidth);
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, [config, leftCollapsed, rightCollapsed]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const msg = event.data;
      if (!msg || typeof msg !== "object") return;
      if (msg.type === "PREVIEW_READY" && config) {
        postToPreview({ type: "LANDING_CONFIG_UPDATE", config });
        postToPreview({ type: "SET_INSPECTOR_ACTIVE", active: inspectorActive });
        postToPreview({ type: "SET_LANG", lang });
      } else if (msg.type === "SECTION_SELECTED" && msg.sectionId) {
        setSelectedId(msg.sectionId);
        setLeftTab("sections");
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [config, inspectorActive, lang, postToPreview]);

  const handleSavePublish = async () => {
    if (!config) return;
    setSaving(true);
    setSaveToast("");
    try {
      const res = await fetch("/api/landing-config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      });
      const data = await res.json();
      if (data.success) {
        setConfig(data.config);
        setSaveToast(
          es
            ? "Cambios guardados y publicados en la Landing Page"
            : "Changes saved and published to the Landing Page"
        );
        setTimeout(() => setSaveToast(""), 3500);
      }
    } finally {
      setSaving(false);
    }
  };

  if (!config) {
    return (
      <div className="bg-white rounded-2xl border border-[#EAE4DC] p-12 text-center text-sm text-[#8C7B70]">
        {es ? "Cargando editor de Landing Page..." : "Loading Landing Page Editor..."}
      </div>
    );
  }

  const updateSection = (id: string, patch: Partial<LandingSection>) => {
    setConfig((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        sections: prev.sections.map((s) => (s.id === id ? { ...s, ...patch } : s)),
      };
    });
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const updateSectionSettings = (id: string, patch: Record<string, any>) => {
    setConfig((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        sections: prev.sections.map((s) =>
          s.id === id ? { ...s, settings: { ...s.settings, ...patch } } : s
        ),
      };
    });
  };

  const moveSection = (index: number, dir: -1 | 1) => {
    const nextIdx = index + dir;
    if (nextIdx < 0 || nextIdx >= config.sections.length) return;
    const copy = [...config.sections];
    const [moved] = copy.splice(index, 1);
    copy.splice(nextIdx, 0, moved);
    setConfig({ ...config, sections: copy });
  };

  const duplicateSection = (section: LandingSection) => {
    const clone: LandingSection = {
      ...JSON.parse(JSON.stringify(section)),
      id: `${section.type}_${Date.now()}`,
      name: `${section.name} (Copia)`,
    };
    const idx = config.sections.findIndex((s) => s.id === section.id);
    const copy = [...config.sections];
    copy.splice(idx + 1, 0, clone);
    setConfig({ ...config, sections: copy });
    setSelectedId(clone.id);
  };

  const deleteSection = (id: string) => {
    if (config.sections.length <= 1) return;
    const filtered = config.sections.filter((s) => s.id !== id);
    setConfig({ ...config, sections: filtered });
    if (selectedId === id) {
      setSelectedId(filtered[0]?.id || "header_section");
    }
  };

  const addNewSection = (type: SectionType) => {
    const def = getDefaultSectionSettings(type);
    const newSec: LandingSection = {
      id: `${type}_${Date.now()}`,
      type,
      name: def.name,
      visible: true,
      style: def.style,
      settings: def.settings,
    };
    const copy = [...config.sections];
    if (insertAtIndex !== null && insertAtIndex >= 0 && insertAtIndex <= copy.length) {
      copy.splice(insertAtIndex, 0, newSec);
    } else {
      copy.push(newSec);
    }
    setConfig({ ...config, sections: copy });
    setSelectedId(newSec.id);
    setAddModalOpen(false);
    setInsertAtIndex(null);
  };

  const openPicker = (
    filterType: "image" | "pdf",
    currentUrl: string,
    onSelect: (url: string) => void
  ) => {
    setMediaPicker({ open: true, filterType, currentUrl, onSelect });
  };

  const selectedSection = config.sections.find((s) => s.id === selectedId);
  const targetWidth = viewport === "mobile" ? 390 : viewport === "tablet" ? 768 : 1280;
  const availableCanvasWidth = Math.max(280, canvasWidthPx);
  const previewScale = Math.min(1, availableCanvasWidth / targetWidth);
  const canvasHeightPx = 740;

  return (
    <div className="space-y-4">
      {/* Builder Top Toolbar */}
      <div className="bg-white rounded-2xl px-4 py-3 border border-[#EAE4DC] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="font-serif font-bold text-lg text-[#2B1B12] mr-2">
            {es ? "Editor Landing Page" : "Landing Page Editor"}
          </h1>

          {/* Mode Switch */}
          <div className="inline-flex p-0.5 rounded-lg bg-[#FAF7F2] border border-[#EAE4DC] text-xs font-semibold">
            <button
              type="button"
              onClick={() => setLeftTab("sections")}
              className={`inline-flex items-center px-2.5 py-1 rounded-md transition ${
                leftTab === "sections"
                  ? "bg-white text-[#2B1B12] shadow-2xs"
                  : "text-[#6B5D54]"
              }`}
            >
              <Layers className="w-3.5 h-3.5 mr-1" /> {es ? "Secciones" : "Sections"}
            </button>
            <button
              type="button"
              onClick={() => setLeftTab("theme")}
              className={`inline-flex items-center px-2.5 py-1 rounded-md transition ${
                leftTab === "theme"
                  ? "bg-white text-[#2B1B12] shadow-2xs"
                  : "text-[#6B5D54]"
              }`}
            >
              <Palette className="w-3.5 h-3.5 mr-1" /> {es ? "Estilos Globales" : "Global Styles"}
            </button>
          </div>
        </div>

        {/* Center: Viewport & Click-to-Select */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex p-0.5 rounded-lg bg-[#FAF7F2] border border-[#EAE4DC]">
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              title={es ? "Escritorio" : "Desktop"}
              className={`p-1.5 rounded-md transition ${
                viewport === "desktop" ? "bg-white text-[#7D4028] shadow-2xs" : "text-[#8C7B70]"
              }`}
            >
              <Monitor className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewport("tablet")}
              title="Tablet"
              className={`p-1.5 rounded-md transition ${
                viewport === "tablet" ? "bg-white text-[#7D4028] shadow-2xs" : "text-[#8C7B70]"
              }`}
            >
              <Tablet className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewport("mobile")}
              title={es ? "Móvil 390px" : "Mobile 390px"}
              className={`p-1.5 rounded-md transition ${
                viewport === "mobile" ? "bg-white text-[#7D4028] shadow-2xs" : "text-[#8C7B70]"
              }`}
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setInspectorActive(!inspectorActive)}
            className={`inline-flex items-center px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
              inspectorActive
                ? "bg-[#FAF7F2] text-[#7D4028] border-[#DFC7B9]"
                : "bg-white text-[#6B5D54] border-[#EAE4DC]"
            }`}
          >
            <MousePointerClick className="w-3.5 h-3.5 mr-1.5" />
            {es ? "Selección directa" : "Click to select"}
          </button>
        </div>

        {/* Right: Save Action */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSavePublish}
            disabled={saving}
            className="inline-flex items-center px-4 py-1.5 rounded-lg bg-[#7D4028] hover:bg-[#66331F] text-white text-xs font-bold disabled:opacity-60"
          >
            <Save className="w-3.5 h-3.5 mr-1.5" />
            {saving
              ? es
                ? "Guardando..."
                : "Saving..."
              : es
              ? "Guardar y Publicar"
              : "Save & Publish"}
          </button>
        </div>
      </div>

      {saveToast && (
        <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-xs font-bold text-[#047857] flex items-center">
          <Check className="w-4 h-4 mr-1.5 shrink-0" />
          <span>{saveToast}</span>
        </div>
      )}

      {/* 3-Pane Workspace with Collapsible Left & Right Panels */}
      <div className="flex flex-col lg:flex-row gap-3 items-start">
        {/* PANE 1 (Left): Section Tree or Global Styles */}
        {leftCollapsed ? (
          <div className="w-full lg:w-[44px] shrink-0 bg-white rounded-2xl border border-[#EAE4DC] p-1.5 flex lg:flex-col items-center justify-between lg:justify-start lg:gap-3 lg:h-[760px]">
            <button
              type="button"
              onClick={() => setLeftCollapsed(false)}
              title={es ? "Desplegar estructura" : "Expand structure"}
              aria-label={es ? "Desplegar estructura" : "Expand structure"}
              className="w-8 h-8 rounded-lg border border-[#EAE4DC] bg-[#FAF7F2] hover:bg-[#F1EAE0] text-[#5C4E45] flex items-center justify-center transition"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </button>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C7B70] lg:[writing-mode:vertical-rl] lg:rotate-180 select-none">
              {leftTab === "theme"
                ? es
                  ? "Estilos"
                  : "Styles"
                : es
                ? "Secciones"
                : "Sections"}
            </span>
          </div>
        ) : (
          <div className="w-full lg:w-[270px] xl:w-[290px] shrink-0 bg-white rounded-2xl border border-[#EAE4DC] p-3.5 space-y-3 lg:h-[760px] overflow-y-auto">
            {leftTab === "theme" ? (
              <div className="space-y-4 p-1">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-serif font-bold text-base text-[#2B1B12]">
                    {es ? "Estilos Globales" : "Global Styles"}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setLeftCollapsed(true)}
                    title={es ? "Minimizar panel" : "Collapse panel"}
                    aria-label={es ? "Minimizar panel" : "Collapse panel"}
                    className="w-7 h-7 rounded-lg border border-[#EAE4DC] bg-[#FAF7F2] hover:bg-[#F1EAE0] text-[#5C4E45] flex items-center justify-center shrink-0 transition"
                  >
                    <PanelLeftClose className="w-4 h-4" />
                  </button>
                </div>
              <div className="space-y-2 p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC]">
                <ColorControl
                  label="Color Primario"
                  value={config.theme.primaryColor}
                  onChange={(v) =>
                    setConfig({ ...config, theme: { ...config.theme, primaryColor: v } })
                  }
                />
                <ColorControl
                  label="Color Acento CTA"
                  value={config.theme.accentColor}
                  onChange={(v) =>
                    setConfig({ ...config, theme: { ...config.theme, accentColor: v } })
                  }
                />
                <ColorControl
                  label="Fondo Canvas"
                  value={config.theme.canvasBackground}
                  onChange={(v) =>
                    setConfig({ ...config, theme: { ...config.theme, canvasBackground: v } })
                  }
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#3D312A] mb-1.5">
                  Tipografía Base
                </label>
                <select
                  value={config.theme.fontPairing}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      theme: {
                        ...config.theme,
                        fontPairing: e.target.value as LandingConfig["theme"]["fontPairing"],
                      },
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] text-xs font-medium text-[#2B1B12]"
                >
                  <option value="playfair_inter">Playfair Display + Inter (Editorial)</option>
                  <option value="classic_serif">Clásica Serif</option>
                  <option value="modern_sans">Moderna Sans</option>
                </select>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between gap-2 px-1">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#8C7B70]">
                  {es ? "Estructura de Página" : "Page Structure"}
                </span>
                <button
                  type="button"
                  onClick={() => setLeftCollapsed(true)}
                  title={es ? "Minimizar panel" : "Collapse panel"}
                  aria-label={es ? "Minimizar panel" : "Collapse panel"}
                  className="w-7 h-7 rounded-lg border border-[#EAE4DC] bg-[#FAF7F2] hover:bg-[#F1EAE0] text-[#5C4E45] flex items-center justify-center shrink-0 transition"
                >
                  <PanelLeftClose className="w-4 h-4" />
                </button>
              </div>

              {/* Fixed Header Row */}
              <button
                type="button"
                onClick={() => {
                  setSelectedId("header_section");
                  postToPreview({ type: "SET_SELECTED_SECTION", sectionId: "header_section" });
                }}
                className={`w-full text-left px-3 py-2.5 rounded-xl border text-xs font-semibold transition flex items-center justify-between ${
                  selectedId === "header_section"
                    ? "bg-[#F6ECE6] border-[#DFC7B9] text-[#2B1B12]"
                    : "bg-[#FAF7F2] border-[#EAE4DC] text-[#5C4E45] hover:bg-[#F1EAE0]"
                }`}
              >
                <span>{es ? "Encabezado (Header)" : "Header"}</span>
                <span className="text-[10px] text-[#8C7B70]">{es ? "Fijo" : "Fixed"}</span>
              </button>

              <div className="pt-1 border-t border-[#F2EDE6]">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#8C7B70] px-1 mb-2">
                  {es ? "Secciones" : "Sections"} ({config.sections.length})
                </span>

                <div className="space-y-1">
                  {config.sections.map((sec, idx) => {
                    const isSel = selectedId === sec.id;
                    return (
                      <div key={sec.id} className="group">
                        <div
                          onMouseEnter={() =>
                            postToPreview({ type: "SET_HOVERED_SECTION", sectionId: sec.id })
                          }
                          onMouseLeave={() =>
                            postToPreview({ type: "SET_HOVERED_SECTION", sectionId: null })
                          }
                          className={`flex items-center justify-between px-2.5 py-2 rounded-xl border transition cursor-pointer ${
                            isSel
                              ? "bg-[#F6ECE6] border-[#DFC7B9] text-[#2B1B12]"
                              : "bg-white border-[#EAE4DC] text-[#3D312A] hover:bg-[#FAF7F2]"
                          } ${!sec.visible ? "opacity-55" : ""}`}
                          onClick={() => {
                            setSelectedId(sec.id);
                            postToPreview({ type: "SET_SELECTED_SECTION", sectionId: sec.id });
                          }}
                        >
                          <div className="min-w-0 flex-1 pr-1">
                            <span className="block text-xs font-semibold truncate">{sec.name}</span>
                            <span className="block text-[10px] text-[#8C7B70] truncate">
                              {sec.type}
                            </span>
                          </div>

                          <div
                            className="flex items-center space-x-0.5 shrink-0"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              type="button"
                              onClick={() => moveSection(idx, -1)}
                              disabled={idx === 0}
                              title="Subir"
                              className="p-1 rounded hover:bg-white disabled:opacity-25 text-[#5C4E45]"
                            >
                              <ArrowUp className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveSection(idx, 1)}
                              disabled={idx === config.sections.length - 1}
                              title="Bajar"
                              className="p-1 rounded hover:bg-white disabled:opacity-25 text-[#5C4E45]"
                            >
                              <ArrowDown className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => updateSection(sec.id, { visible: !sec.visible })}
                              title={sec.visible ? "Ocultar" : "Mostrar"}
                              className="p-1 rounded hover:bg-white text-[#5C4E45]"
                            >
                              {sec.visible ? (
                                <Eye className="w-3 h-3" />
                              ) : (
                                <EyeOff className="w-3 h-3 text-[#BE123C]" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => duplicateSection(sec)}
                              title="Duplicar"
                              className="p-1 rounded hover:bg-white text-[#5C4E45]"
                            >
                              <Copy className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteSection(sec.id)}
                              disabled={config.sections.length <= 1}
                              title="Eliminar"
                              className="p-1 rounded hover:bg-[#FFF1F2] text-[#BE123C] disabled:opacity-25"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                        {/* Interactive hover divider "+" */}
                        <div className="h-2.5 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                          <button
                            type="button"
                            onClick={() => {
                              setInsertAtIndex(idx + 1);
                              setAddModalOpen(true);
                            }}
                            title={es ? "Insertar módulo aquí" : "Insert module here"}
                            className="w-full h-0.5 bg-[#7D4028] relative flex items-center justify-center"
                          >
                            <span className="w-4 h-4 rounded-full bg-[#7D4028] text-white text-[10px] font-bold flex items-center justify-center shadow">
                              +
                            </span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setInsertAtIndex(null);
                    setAddModalOpen(true);
                  }}
                  className="mt-2 w-full py-2 px-3 rounded-xl border border-dashed border-[#7D4028]/50 bg-[#FAF7F2] hover:bg-[#F6ECE6] text-[#7D4028] text-xs font-bold flex items-center justify-center transition"
                >
                  <Plus className="w-3.5 h-3.5 mr-1.5" />
                  Agregar módulo
                </button>
              </div>

              {/* Fixed Footer Row */}
              <div className="pt-2 border-t border-[#F2EDE6]">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedId("footer_section");
                    postToPreview({ type: "SET_SELECTED_SECTION", sectionId: "footer_section" });
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl border text-xs font-semibold transition flex items-center justify-between ${
                    selectedId === "footer_section"
                      ? "bg-[#F6ECE6] border-[#DFC7B9] text-[#2B1B12]"
                      : "bg-[#FAF7F2] border-[#EAE4DC] text-[#5C4E45] hover:bg-[#F1EAE0]"
                  }`}
                >
                  <span>Pie de página (Footer)</span>
                  <span className="text-[10px] text-[#8C7B70]">Fijo</span>
                </button>
              </div>
            </>
          )}
        </div>
        )}

        {/* PANE 2 (Center): Live Responsive Scaled Iframe Canvas */}
        <div className="flex-1 min-w-0 w-full bg-[#E9E4DD] rounded-2xl border border-[#DFD5CA] p-2.5 flex flex-col items-center justify-start h-[760px]">
          <div
            ref={canvasBoxRef}
            className="w-full flex items-start justify-center overflow-hidden"
            style={{ height: `${canvasHeightPx}px` }}
          >
            <div
              className="bg-white rounded-xl shadow-lg overflow-hidden border border-[#DFD5CA]"
              style={{
                width: `${Math.round(targetWidth * previewScale)}px`,
                height: `${canvasHeightPx}px`,
              }}
            >
              <div
                style={{
                  width: `${targetWidth}px`,
                  height: `${Math.round(canvasHeightPx / previewScale)}px`,
                  transform: `scale(${previewScale})`,
                  transformOrigin: "top left",
                }}
              >
                <iframe
                  ref={iframeRef}
                  src="/?preview=builder"
                  title="Landing Page Live Preview"
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>
        </div>

        {/* PANE 3 (Right): Modular Inspector Panel */}
        {rightCollapsed ? (
          <div className="w-full lg:w-[44px] shrink-0 bg-white rounded-2xl border border-[#EAE4DC] p-1.5 flex lg:flex-col items-center justify-between lg:justify-start lg:gap-3 lg:h-[760px]">
            <button
              type="button"
              onClick={() => setRightCollapsed(false)}
              title={es ? "Desplegar editor de módulo" : "Expand module editor"}
              aria-label={es ? "Desplegar editor de módulo" : "Expand module editor"}
              className="w-8 h-8 rounded-lg border border-[#EAE4DC] bg-[#FAF7F2] hover:bg-[#F1EAE0] text-[#5C4E45] flex items-center justify-center transition"
            >
              <PanelRightOpen className="w-4 h-4" />
            </button>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C7B70] lg:[writing-mode:vertical-rl] lg:rotate-180 select-none">
              {es ? "Propiedades" : "Properties"}
            </span>
          </div>
        ) : (
          <div className="w-full lg:w-[320px] xl:w-[360px] shrink-0 bg-white rounded-2xl border border-[#EAE4DC] p-4 lg:h-[760px] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#F2EDE6]">
              <button
                type="button"
                onClick={() => setRightCollapsed(true)}
                title={es ? "Minimizar panel derecho" : "Collapse right panel"}
                aria-label={es ? "Minimizar panel derecho" : "Collapse right panel"}
                className="w-7 h-7 rounded-lg border border-[#EAE4DC] bg-[#FAF7F2] hover:bg-[#F1EAE0] text-[#5C4E45] flex items-center justify-center shrink-0 transition"
              >
                <PanelRightClose className="w-4 h-4" />
              </button>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C7B70]">
                {selectedId === "header_section"
                  ? "Header"
                  : selectedId === "footer_section"
                  ? "Footer"
                  : selectedSection
                  ? `${es ? "Módulo" : "Module"}: ${selectedSection.type}`
                  : es
                  ? "Propiedades"
                  : "Properties"}
              </span>
            </div>
          {selectedId === "header_section" ? (
            <div className="space-y-4">
              <div className="border-b border-[#F2EDE6] pb-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C7B70]">
                  Inspector de Módulo
                </span>
                <h2 className="font-serif font-bold text-lg text-[#2B1B12]">
                  Encabezado (Header)
                </h2>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#3D312A] mb-1">
                  Marca Principal
                </label>
                <input
                  type="text"
                  value={config.header.brandTop}
                  onChange={(e) =>
                    setConfig({ ...config, header: { ...config.header, brandTop: e.target.value } })
                  }
                  className="w-full px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#EAE4DC] text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#3D312A] mb-1">
                  Subtítulo de Marca
                </label>
                <input
                  type="text"
                  value={config.header.brandSub}
                  onChange={(e) =>
                    setConfig({ ...config, header: { ...config.header, brandSub: e.target.value } })
                  }
                  className="w-full px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#EAE4DC] text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#3D312A] mb-1">
                  Teléfono de Contacto
                </label>
                <input
                  type="text"
                  value={config.header.phone}
                  onChange={(e) =>
                    setConfig({ ...config, header: { ...config.header, phone: e.target.value } })
                  }
                  className="w-full px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#EAE4DC] text-xs"
                />
              </div>

              <div className="space-y-2 p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC]">
                <ColorControl
                  label="Fondo Header"
                  value={config.header.backgroundColor}
                  onChange={(v) =>
                    setConfig({
                      ...config,
                      header: { ...config.header, backgroundColor: v },
                    })
                  }
                />
                <ColorControl
                  label="Color de Texto"
                  value={config.header.textColor}
                  onChange={(v) =>
                    setConfig({ ...config, header: { ...config.header, textColor: v } })
                  }
                />
              </div>

              <div className="space-y-2 pt-2">
                <label className="flex items-center space-x-2 text-xs text-[#3D312A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.header.showLanguageSwitcher}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        header: { ...config.header, showLanguageSwitcher: e.target.checked },
                      })
                    }
                    className="accent-[#7D4028]"
                  />
                  <span>Mostrar banderas EN / ES (USA y España)</span>
                </label>
                <label className="flex items-center space-x-2 text-xs text-[#3D312A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.header.showEqualHousing}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        header: { ...config.header, showEqualHousing: e.target.checked },
                      })
                    }
                    className="accent-[#7D4028]"
                  />
                  <span>Mostrar ícono Equal Housing Opportunity</span>
                </label>
                <label className="flex items-center space-x-2 text-xs text-[#3D312A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.header.sticky}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        header: { ...config.header, sticky: e.target.checked },
                      })
                    }
                    className="accent-[#7D4028]"
                  />
                  <span>Mantener fijo arriba al hacer scroll (Sticky)</span>
                </label>
              </div>
            </div>
          ) : selectedId === "footer_section" ? (
            <div className="space-y-4">
              <div className="border-b border-[#F2EDE6] pb-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C7B70]">
                  Inspector de Módulo
                </span>
                <h2 className="font-serif font-bold text-lg text-[#2B1B12]">
                  Pie de página (Footer)
                </h2>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#3D312A] mb-1">
                  Nombre de Marca Legal
                </label>
                <input
                  type="text"
                  value={config.footer.brand}
                  onChange={(e) =>
                    setConfig({ ...config, footer: { ...config.footer, brand: e.target.value } })
                  }
                  className="w-full px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#EAE4DC] text-xs"
                />
              </div>

              <BilingualInput
                label="Texto Legal y Consentimiento TCPA"
                multiline
                value={config.footer.legal}
                onChange={(v) =>
                  setConfig({ ...config, footer: { ...config.footer, legal: v } })
                }
              />

              <div className="space-y-2 p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC]">
                <ColorControl
                  label="Fondo Footer"
                  value={config.footer.backgroundColor}
                  onChange={(v) =>
                    setConfig({
                      ...config,
                      footer: { ...config.footer, backgroundColor: v },
                    })
                  }
                />
                <ColorControl
                  label="Texto Secundario"
                  value={config.footer.textColor}
                  onChange={(v) =>
                    setConfig({ ...config, footer: { ...config.footer, textColor: v } })
                  }
                />
              </div>
            </div>
          ) : selectedSection ? (
            <div className="space-y-4">
              {/* Section Inspector Header */}
              <div className="border-b border-[#F2EDE6] pb-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C7B70]">
                    {es ? "Módulo" : "Section"}: {selectedSection.type}
                  </span>
                  <button
                    type="button"
                    onClick={() => duplicateSection(selectedSection)}
                    className="text-[11px] font-semibold text-[#7D4028] hover:underline"
                  >
                    {es ? "Duplicar" : "Duplicate"}
                  </button>
                </div>
                <input
                  type="text"
                  value={selectedSection.name}
                  onChange={(e) => updateSection(selectedSection.id, { name: e.target.value })}
                  className="w-full font-serif font-bold text-lg text-[#2B1B12] bg-transparent border-b border-transparent hover:border-[#EAE4DC] focus:border-[#7D4028] focus:outline-none pb-0.5"
                />

                {/* Content vs Style Tabs */}
                <div className="grid grid-cols-2 gap-1 p-0.5 bg-[#FAF7F2] rounded-lg border border-[#EAE4DC] text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setInspectorTab("content")}
                    className={`py-1.5 rounded-md transition ${
                      inspectorTab === "content"
                        ? "bg-white text-[#2B1B12] shadow-2xs"
                        : "text-[#6B5D54]"
                    }`}
                  >
                    {es ? "Contenido e Imágenes" : "Content & Media"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setInspectorTab("style")}
                    className={`py-1.5 rounded-md transition ${
                      inspectorTab === "style"
                        ? "bg-white text-[#2B1B12] shadow-2xs"
                        : "text-[#6B5D54]"
                    }`}
                  >
                    {es ? "Colores y Letras" : "Colors & Fonts"}
                  </button>
                </div>
              </div>

              {inspectorTab === "style" ? (
                <SectionStyleControls
                  style={selectedSection.style}
                  onChange={(nextStyle) => updateSection(selectedSection.id, { style: nextStyle })}
                />
              ) : (
                <div className="space-y-4">
                  {/* HERO EDITOR */}
                  {selectedSection.type === "hero" && (
                    <>
                      <div>
                        <label className="block text-[11px] font-bold text-[#3D312A] mb-1">
                          {es ? "Dirección Google Maps" : "Google Maps Address"}
                        </label>
                        <input
                          type="text"
                          value={
                            selectedSection.settings.locationAddress ??
                            "976 Broadway, Haverhill, MA 01832"
                          }
                          onChange={(e) =>
                            updateSectionSettings(selectedSection.id, {
                              locationAddress: e.target.value,
                            })
                          }
                          className="w-full px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#EAE4DC] text-xs text-[#2B1B12]"
                        />
                      </div>
                      <BilingualInput
                        label="Título Principal"
                        multiline
                        value={selectedSection.settings.title}
                        onChange={(v) => updateSectionSettings(selectedSection.id, { title: v })}
                      />
                      <BilingualInput
                        label="Subtítulo"
                        multiline
                        value={selectedSection.settings.subtitle}
                        onChange={(v) =>
                          updateSectionSettings(selectedSection.id, { subtitle: v })
                        }
                      />
                      <MediaControl
                        label="Foto Principal (Día)"
                        url={selectedSection.settings.dayImage}
                        onPick={() =>
                          openPicker("image", selectedSection.settings.dayImage, (url) =>
                            updateSectionSettings(selectedSection.id, { dayImage: url })
                          )
                        }
                      />
                      <MediaControl
                        label="Foto Atardecer (Twilight)"
                        url={selectedSection.settings.twilightImage}
                        onPick={() =>
                          openPicker("image", selectedSection.settings.twilightImage, (url) =>
                            updateSectionSettings(selectedSection.id, { twilightImage: url })
                          )
                        }
                      />
                      <BilingualInput
                        label="Etiqueta Botón Tour 3D"
                        value={selectedSection.settings.virtualTourLabel}
                        onChange={(v) =>
                          updateSectionSettings(selectedSection.id, { virtualTourLabel: v })
                        }
                      />
                      <BilingualInput
                        label="Texto Botón Formulario"
                        value={selectedSection.settings.formButtonLabel}
                        onChange={(v) =>
                          updateSectionSettings(selectedSection.id, { formButtonLabel: v })
                        }
                      />
                      <ColorControl
                        label="Fondo Tarjeta Formulario"
                        value={selectedSection.settings.formBackgroundColor || "#0b1528"}
                        onChange={(v) =>
                          updateSectionSettings(selectedSection.id, { formBackgroundColor: v })
                        }
                      />
                    </>
                  )}

                  {/* SPECS BAR EDITOR */}
                  {selectedSection.type === "specs_bar" && (
                    <div className="space-y-3">
                      <span className="block text-[11px] font-bold text-[#3D312A]">
                        Indicadores de la Cinta
                      </span>
                      {(selectedSection.settings.items || []).map(
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        (item: any, i: number) => (
                          <div
                            key={item.id || i}
                            className="p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] space-y-2"
                          >
                            <div className="flex justify-between items-center">
                              <span className="text-[10px] font-bold text-[#8C7B70]">
                                Ítem #{i + 1}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  const next = [...selectedSection.settings.items];
                                  next.splice(i, 1);
                                  updateSectionSettings(selectedSection.id, { items: next });
                                }}
                                className="text-[10px] text-[#BE123C] font-semibold"
                              >
                                Quitar
                              </button>
                            </div>
                            <BilingualInput
                              label="Texto"
                              value={item.label}
                              onChange={(v) => {
                                const next = [...selectedSection.settings.items];
                                next[i] = { ...next[i], label: v };
                                updateSectionSettings(selectedSection.id, { items: next });
                              }}
                            />
                          </div>
                        )
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          const next = [
                            ...(selectedSection.settings.items || []),
                            {
                              id: `sp_${Date.now()}`,
                              icon: "check",
                              label: { en: "New Spec", es: "Nuevo Dato" },
                            },
                          ];
                          updateSectionSettings(selectedSection.id, { items: next });
                        }}
                        className="w-full py-2 rounded-lg border border-dashed border-[#7D4028]/50 text-xs font-bold text-[#7D4028]"
                      >
                        + Agregar Indicador
                      </button>
                    </div>
                  )}

                  {/* INTERIOR UPGRADES EDITOR */}
                  {selectedSection.type === "interior_upgrades" && (
                    <div className="space-y-4">
                      <BilingualInput
                        label="Título de Sección"
                        value={selectedSection.settings.heading}
                        onChange={(v) =>
                          updateSectionSettings(selectedSection.id, { heading: v })
                        }
                      />

                      <div className="space-y-3">
                        <span className="block text-[11px] font-bold text-[#3D312A]">
                          Tarjetas Destacadas
                        </span>
                        {(selectedSection.settings.items || []).map(
                          // eslint-disable-next-line @typescript-eslint/no-explicit-any
                          (card: any, i: number) => (
                            <div
                              key={card.id || i}
                              className="p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] space-y-2.5"
                            >
                              <div className="flex justify-between items-center">
                                <span className="text-[11px] font-bold text-[#7D4028]">
                                  Tarjeta #{i + 1}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    const next = [...selectedSection.settings.items];
                                    next.splice(i, 1);
                                    updateSectionSettings(selectedSection.id, { items: next });
                                  }}
                                  className="text-[10px] text-[#BE123C] font-semibold"
                                >
                                  Eliminar
                                </button>
                              </div>
                              <MediaControl
                                label="Foto de Tarjeta"
                                url={card.image}
                                onPick={() =>
                                  openPicker("image", card.image, (url) => {
                                    const next = [...selectedSection.settings.items];
                                    next[i] = { ...next[i], image: url };
                                    updateSectionSettings(selectedSection.id, { items: next });
                                  })
                                }
                              />
                              <BilingualInput
                                label="Título"
                                value={card.title}
                                onChange={(v) => {
                                  const next = [...selectedSection.settings.items];
                                  next[i] = { ...next[i], title: v };
                                  updateSectionSettings(selectedSection.id, { items: next });
                                }}
                              />
                              <BilingualInput
                                label="Descripción"
                                multiline
                                value={card.desc}
                                onChange={(v) => {
                                  const next = [...selectedSection.settings.items];
                                  next[i] = { ...next[i], desc: v };
                                  updateSectionSettings(selectedSection.id, { items: next });
                                }}
                              />
                            </div>
                          )
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            const next = [
                              ...(selectedSection.settings.items || []),
                              {
                                id: `up_${Date.now()}`,
                                title: { en: "New Room", es: "Nuevo Espacio" },
                                desc: { en: "Luxury upgrades", es: "Acabados de lujo" },
                                image: "/images/property/dining-room.jpg",
                                category: "Living Spaces",
                              },
                            ];
                            updateSectionSettings(selectedSection.id, { items: next });
                          }}
                          className="w-full py-2 rounded-lg border border-dashed border-[#7D4028]/50 text-xs font-bold text-[#7D4028]"
                        >
                          + Agregar Tarjeta
                        </button>
                      </div>
                    </div>
                  )}

                  {/* PROPERTY LAYOUT EDITOR */}
                  {selectedSection.type === "property_layout" && (
                    <div className="space-y-4">
                      <BilingualInput
                        label="Título de Sección"
                        value={selectedSection.settings.heading}
                        onChange={(v) =>
                          updateSectionSettings(selectedSection.id, { heading: v })
                        }
                      />
                      <MediaControl
                        label="Foto Izquierda (Distribución)"
                        url={selectedSection.settings.featuredImage}
                        onPick={() =>
                          openPicker("image", selectedSection.settings.featuredImage, (url) =>
                            updateSectionSettings(selectedSection.id, { featuredImage: url })
                          )
                        }
                      />
                      <BilingualInput
                        label="Título sobre Foto"
                        value={selectedSection.settings.photoTitle}
                        onChange={(v) =>
                          updateSectionSettings(selectedSection.id, { photoTitle: v })
                        }
                      />
                      <BilingualInput
                        label="Descripción sobre Foto"
                        multiline
                        value={selectedSection.settings.photoDesc}
                        onChange={(v) =>
                          updateSectionSettings(selectedSection.id, { photoDesc: v })
                        }
                      />
                      <MediaControl
                        label="Archivo PDF Descargable"
                        type="pdf"
                        url={selectedSection.settings.pdfUrl}
                        onPick={() =>
                          openPicker("pdf", selectedSection.settings.pdfUrl, (url) =>
                            updateSectionSettings(selectedSection.id, { pdfUrl: url })
                          )
                        }
                      />
                      <BilingualInput
                        label="Texto del Botón Descarga"
                        value={selectedSection.settings.downloadBtnLabel}
                        onChange={(v) =>
                          updateSectionSettings(selectedSection.id, { downloadBtnLabel: v })
                        }
                      />
                    </div>
                  )}

                  {/* WALKTHROUGH BOOKING EDITOR */}
                  {selectedSection.type === "walkthrough_booking" && (
                    <div className="space-y-4">
                      <BilingualInput
                        label="Título Calendario"
                        value={selectedSection.settings.heading}
                        onChange={(v) =>
                          updateSectionSettings(selectedSection.id, { heading: v })
                        }
                      />
                      <BilingualInput
                        label="Subtítulo Calendario"
                        multiline
                        value={selectedSection.settings.subheading}
                        onChange={(v) =>
                          updateSectionSettings(selectedSection.id, { subheading: v })
                        }
                      />
                      <div>
                        <label className="block text-[11px] font-bold text-[#3D312A] mb-1">
                          Nombre del Especialista
                        </label>
                        <input
                          type="text"
                          value={selectedSection.settings.agentName || ""}
                          onChange={(e) =>
                            updateSectionSettings(selectedSection.id, { agentName: e.target.value })
                          }
                          className="w-full px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#EAE4DC] text-xs"
                        />
                      </div>
                      <MediaControl
                        label="Foto del Especialista (opcional)"
                        url={selectedSection.settings.agentImage || ""}
                        onPick={() =>
                          openPicker("image", selectedSection.settings.agentImage || "", (url) =>
                            updateSectionSettings(selectedSection.id, { agentImage: url })
                          )
                        }
                      />
                      <BilingualInput
                        label="Cita / Testimonio"
                        multiline
                        value={selectedSection.settings.quote}
                        onChange={(v) => updateSectionSettings(selectedSection.id, { quote: v })}
                      />
                      <BilingualInput
                        label="Garantía (Subtítulo)"
                        value={selectedSection.settings.warrantySub}
                        onChange={(v) =>
                          updateSectionSettings(selectedSection.id, { warrantySub: v })
                        }
                      />
                    </div>
                  )}

                  {/* EXTRA MODULES EDITORS */}
                  {selectedSection.type === "offer_banner" && (
                    <div className="space-y-3">
                      <BilingualInput
                        label="Etiqueta Superior"
                        value={selectedSection.settings.badge}
                        onChange={(v) => updateSectionSettings(selectedSection.id, { badge: v })}
                      />
                      <BilingualInput
                        label="Título de Oferta"
                        value={selectedSection.settings.heading}
                        onChange={(v) =>
                          updateSectionSettings(selectedSection.id, { heading: v })
                        }
                      />
                      <BilingualInput
                        label="Descripción"
                        multiline
                        value={selectedSection.settings.description}
                        onChange={(v) =>
                          updateSectionSettings(selectedSection.id, { description: v })
                        }
                      />
                      <BilingualInput
                        label="Texto Botón CTA"
                        value={selectedSection.settings.ctaLabel}
                        onChange={(v) =>
                          updateSectionSettings(selectedSection.id, { ctaLabel: v })
                        }
                      />
                    </div>
                  )}

                  {selectedSection.type === "before_after" && (
                    <div className="space-y-3">
                      <BilingualInput
                        label="Título"
                        value={selectedSection.settings.heading}
                        onChange={(v) =>
                          updateSectionSettings(selectedSection.id, { heading: v })
                        }
                      />
                      <MediaControl
                        label="Imagen Antes"
                        url={selectedSection.settings.beforeImage}
                        onPick={() =>
                          openPicker("image", selectedSection.settings.beforeImage, (url) =>
                            updateSectionSettings(selectedSection.id, { beforeImage: url })
                          )
                        }
                      />
                      <MediaControl
                        label="Imagen Después"
                        url={selectedSection.settings.afterImage}
                        onPick={() =>
                          openPicker("image", selectedSection.settings.afterImage, (url) =>
                            updateSectionSettings(selectedSection.id, { afterImage: url })
                          )
                        }
                      />
                    </div>
                  )}

                  {selectedSection.type === "faq_list" && (
                    <div className="space-y-3">
                      <BilingualInput
                        label="Título FAQ"
                        value={selectedSection.settings.heading}
                        onChange={(v) =>
                          updateSectionSettings(selectedSection.id, { heading: v })
                        }
                      />
                      {(selectedSection.settings.items || []).map(
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        (faq: any, i: number) => (
                          <div
                            key={faq.id || i}
                            className="p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE4DC] space-y-2"
                          >
                            <BilingualInput
                              label={`Pregunta #${i + 1}`}
                              value={faq.question}
                              onChange={(v) => {
                                const next = [...selectedSection.settings.items];
                                next[i] = { ...next[i], question: v };
                                updateSectionSettings(selectedSection.id, { items: next });
                              }}
                            />
                            <BilingualInput
                              label="Respuesta"
                              multiline
                              value={faq.answer}
                              onChange={(v) => {
                                const next = [...selectedSection.settings.items];
                                next[i] = { ...next[i], answer: v };
                                updateSectionSettings(selectedSection.id, { items: next });
                              }}
                            />
                          </div>
                        )
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          const next = [
                            ...(selectedSection.settings.items || []),
                            {
                              id: `faq_${Date.now()}`,
                              question: { en: "New Question?", es: "¿Nueva Pregunta?" },
                              answer: { en: "Detailed answer here.", es: "Respuesta aquí." },
                            },
                          ];
                          updateSectionSettings(selectedSection.id, { items: next });
                        }}
                        className="w-full py-2 rounded-lg border border-dashed border-[#7D4028]/50 text-xs font-bold text-[#7D4028]"
                      >
                        + Agregar Pregunta
                      </button>
                    </div>
                  )}

                  {selectedSection.type === "rich_text" && (
                    <div className="space-y-3">
                      <BilingualInput
                        label="Antetítulo"
                        value={selectedSection.settings.eyebrow}
                        onChange={(v) =>
                          updateSectionSettings(selectedSection.id, { eyebrow: v })
                        }
                      />
                      <BilingualInput
                        label="Título"
                        value={selectedSection.settings.heading}
                        onChange={(v) =>
                          updateSectionSettings(selectedSection.id, { heading: v })
                        }
                      />
                      <BilingualInput
                        label="Contenido"
                        multiline
                        value={selectedSection.settings.body}
                        onChange={(v) => updateSectionSettings(selectedSection.id, { body: v })}
                      />
                      <BilingualInput
                        label="Botón CTA"
                        value={selectedSection.settings.ctaLabel}
                        onChange={(v) =>
                          updateSectionSettings(selectedSection.id, { ctaLabel: v })
                        }
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <p className="text-xs text-[#8C7B70]">
              {es ? "Selecciona una sección para editar." : "Select a section to edit."}
            </p>
          )}
        </div>
        )}
      </div>

      {/* Add Section Catalog Modal (Mobifyx-inspired split list) */}
      {addModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#EAE4DC] shadow-2xl max-w-2xl w-full overflow-hidden">
            <div className="px-6 py-4 border-b border-[#F2EDE6] flex items-center justify-between">
              <div>
                <h3 className="font-serif font-bold text-lg text-[#2B1B12]">
                  Agregar Módulo a la Landing Page
                </h3>
                <p className="text-xs text-[#8C7B70]">
                  Elige cualquier bloque modular para insertarlo en tu página.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                className="p-1.5 rounded-lg text-[#8C7B70] hover:bg-[#FAF7F2]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 border-b border-[#F2EDE6] bg-[#FAF7F2]">
              <div className="relative">
                <Search className="w-4 h-4 text-[#8C7B70] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={catalogSearch}
                  onChange={(e) => setCatalogSearch(e.target.value)}
                  placeholder="Buscar módulo (oferta, faq, hero, comparativa...)"
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-[#EAE4DC] text-xs"
                />
              </div>
            </div>

            <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#F2EDE6]">
              {SECTION_CATALOG.filter((item) => {
                if (!catalogSearch.trim()) return true;
                const q = catalogSearch.toLowerCase();
                return (
                  item.label.toLowerCase().includes(q) ||
                  item.description.toLowerCase().includes(q) ||
                  item.category.toLowerCase().includes(q)
                );
              }).map((item) => (
                <div
                  key={item.type}
                  className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-[#FAF7F2] transition"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-[#2B1B12]">{item.label}</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F6ECE6] text-[#7D4028]">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-xs text-[#6B5D54] mt-0.5">{item.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => addNewSection(item.type)}
                    className="px-4 py-2 rounded-xl bg-[#7D4028] hover:bg-[#66331F] text-white text-xs font-bold shrink-0"
                  >
                    Agregar
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Media Picker Modal connected to Recursos */}
      <MediaPickerModal
        isOpen={mediaPicker.open}
        onClose={() => setMediaPicker((prev) => ({ ...prev, open: false }))}
        assets={assets}
        filterType={mediaPicker.filterType}
        currentUrl={mediaPicker.currentUrl}
        onSelect={mediaPicker.onSelect}
        onRefreshAssets={onRefreshAssets}
      />
    </div>
  );
}
