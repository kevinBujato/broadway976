"use client";

import { useState, useEffect, useCallback } from "react";
import AdminSidebar, { AdminTopBar } from "@/components/admin/AdminSidebar";
import DashboardModule from "@/components/admin/DashboardModule";
import CalendarModule from "@/components/admin/CalendarModule";
import ProspectsModule from "@/components/admin/ProspectsModule";
import LandingBuilderModule from "@/components/admin/LandingBuilderModule";
import ResourcesModule from "@/components/admin/ResourcesModule";
import {
  EmailFunnelModule,
  WhatsAppCloudModule,
} from "@/components/admin/SettingsModules";
import {
  AdminModuleId,
  AdminSettings,
  Lead,
  MediaAsset,
} from "@/components/admin/adminTypes";

export default function AdminDashboard() {
  const [activeModule, setActiveModule] = useState<AdminModuleId>("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  const [leads, setLeads] = useState<Lead[]>([]);
  const [settings, setSettings] = useState<AdminSettings | null>(null);
  const [assets, setAssets] = useState<MediaAsset[]>([]);

  const [loading, setLoading] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState("");

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [leadsRes, settingsRes, mediaRes] = await Promise.all([
        fetch("/api/lead"),
        fetch("/api/settings"),
        fetch("/api/media"),
      ]);
      const leadsData = await leadsRes.json();
      const settingsData = await settingsRes.json();
      const mediaData = await mediaRes.json();

      if (leadsData.leads) setLeads(leadsData.leads);
      if (settingsData.settings) setSettings(settingsData.settings);
      if (mediaData.assets) setAssets(mediaData.assets);
    } catch (err) {
      console.error("Failed to fetch admin data", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshMedia = useCallback(async () => {
    try {
      const mediaRes = await fetch("/api/media");
      const mediaData = await mediaRes.json();
      if (mediaData.assets) setAssets(mediaData.assets);
    } catch (err) {
      console.error("Failed to fetch media assets", err);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSavingSettings(true);
    setSaveFeedback("");
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        setSaveFeedback("¡Configuración guardada correctamente!");
        setTimeout(() => setSaveFeedback(""), 4000);
      }
    } catch {
      setSaveFeedback("Error al guardar configuración.");
    } finally {
      setSavingSettings(false);
    }
  };

  const upcomingVisitsCount = leads.filter(
    (l) => (l.scheduledDateIso || l.preferredDate) && l.visitStatus !== "cancelled"
  ).length;
  const hotPendingCount = leads.filter(
    (l) => l.temperature === "hot" && l.status === "new"
  ).length;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#2B1B12]">
      <AdminTopBar
        loading={loading}
        onRefresh={fetchAll}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <div className="flex-1 flex min-w-0">
        <AdminSidebar
          activeModule={activeModule}
          onSelectModule={setActiveModule}
          totalLeads={leads.length}
          upcomingVisitsCount={upcomingVisitsCount}
          hotPendingCount={hotPendingCount}
          resourcesCount={assets.length}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
        />

        <main
          className={`flex-1 min-w-0 ${
            activeModule === "landing_builder"
              ? "p-3 sm:p-5"
              : "p-4 sm:p-6 lg:p-8 max-w-[1440px]"
          }`}
        >
          {activeModule === "dashboard" && (
            <DashboardModule
              leads={leads}
              onNavigate={setActiveModule}
              whatsappEnabled={Boolean(settings?.whatsapp?.enabled)}
            />
          )}

          {activeModule === "calendar" && (
            <CalendarModule
              leads={leads}
              onRefresh={fetchAll}
              onNavigate={setActiveModule}
              whatsappTargetPhone={settings?.whatsapp?.recipientPhone || ""}
            />
          )}

          {activeModule === "prospects" && (
            <ProspectsModule
              leads={leads}
              onRefresh={fetchAll}
              whatsappTargetPhone={settings?.whatsapp?.recipientPhone || ""}
            />
          )}

          {activeModule === "landing_builder" && (
            <LandingBuilderModule
              assets={assets}
              onRefreshAssets={refreshMedia}
            />
          )}

          {activeModule === "email_funnel" && settings && (
            <EmailFunnelModule
              settings={settings}
              setSettings={setSettings}
              onSave={handleSaveSettings}
              saving={savingSettings}
              saveFeedback={saveFeedback}
              onRefreshLeads={fetchAll}
            />
          )}

          {activeModule === "whatsapp_cloud" && settings && (
            <WhatsAppCloudModule
              settings={settings}
              setSettings={setSettings}
              onSave={handleSaveSettings}
              saving={savingSettings}
              saveFeedback={saveFeedback}
            />
          )}

          {activeModule === "resources" && (
            <ResourcesModule assets={assets} onRefreshAssets={refreshMedia} />
          )}

          {(activeModule === "email_funnel" || activeModule === "whatsapp_cloud") &&
            !settings && (
              <div className="bg-white rounded-2xl border border-[#EAE4DC] p-10 text-center text-sm text-[#8C7B70]">
                Cargando configuración...
              </div>
            )}
        </main>
      </div>
    </div>
  );
}
