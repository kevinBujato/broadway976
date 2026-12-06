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
  BrevoSmsModule,
  WhatsAppCloudModule,
} from "@/components/admin/SettingsModules";
import {
  AdminLang,
  AdminModuleId,
  AdminSettings,
  EmailDeliveryStatus,
  SmsDeliveryStatus,
  Lead,
  MediaAsset,
} from "@/components/admin/adminTypes";

export default function AdminDashboard() {
  const [lang, setLang] = useState<AdminLang>("es");
  const [activeModule, setActiveModule] = useState<AdminModuleId>("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  const [leads, setLeads] = useState<Lead[]>([]);
  const [settings, setSettings] = useState<AdminSettings | null>(null);
  const [emailStatus, setEmailStatus] = useState<EmailDeliveryStatus | null>(null);
  const [smsStatus, setSmsStatus] = useState<SmsDeliveryStatus | null>(null);
  const [assets, setAssets] = useState<MediaAsset[]>([]);

  const [savingSettings, setSavingSettings] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("admin_lang");
      if (saved === "en" || saved === "es") setLang(saved);
    } catch {
      // ignore storage unavailability
    }
  }, []);

  const handleSetLang = (next: AdminLang) => {
    setLang(next);
    try {
      window.localStorage.setItem("admin_lang", next);
    } catch {
      // ignore
    }
  };

  const fetchAll = useCallback(async () => {
    try {
      const [leadsRes, settingsRes, mediaRes] = await Promise.all([
        fetch("/api/lead"),
        fetch("/api/settings"),
        fetch("/api/media"),
      ]);
      if (leadsRes.status === 401 || settingsRes.status === 401 || mediaRes.status === 401) {
        window.location.replace("/admin/login");
        return;
      }
      const leadsData = await leadsRes.json();
      const settingsData = await settingsRes.json();
      const mediaData = await mediaRes.json();

      if (leadsData.leads) setLeads(leadsData.leads);
      if (settingsData.settings) setSettings(settingsData.settings);
      if (settingsData.emailStatus) setEmailStatus(settingsData.emailStatus);
      if (settingsData.smsStatus) setSmsStatus(settingsData.smsStatus);
      if (mediaData.assets) setAssets(mediaData.assets);
    } catch (err) {
      console.error("Failed to fetch admin data", err);
    }
  }, []);

  const refreshMedia = useCallback(async () => {
    try {
      const mediaRes = await fetch("/api/media");
      if (mediaRes.status === 401) {
        window.location.replace("/admin/login");
        return;
      }
      const mediaData = await mediaRes.json();
      if (mediaData.assets) setAssets(mediaData.assets);
    } catch (err) {
      console.error("Failed to fetch media assets", err);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
    } finally {
      window.location.assign("/admin/login");
    }
  };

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
      if (res.status === 401) {
        window.location.replace("/admin/login");
        return;
      }
      const data = await res.json();
      if (res.ok) {
        if (data.settings) setSettings(data.settings);
        if (data.emailStatus) setEmailStatus(data.emailStatus);
        if (data.smsStatus) setSmsStatus(data.smsStatus);
        setSaveFeedback(
          lang === "es"
            ? "Configuración guardada correctamente."
            : "Settings saved successfully."
        );
        setTimeout(() => setSaveFeedback(""), 4000);
      }
    } catch {
      setSaveFeedback(
        lang === "es" ? "Error al guardar configuración." : "Failed to save settings."
      );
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
        lang={lang}
        setLang={handleSetLang}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        onLogout={handleLogout}
      />

      <div className="flex-1 flex min-w-0">
        <AdminSidebar
          lang={lang}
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
              lang={lang}
              leads={leads}
              onNavigate={setActiveModule}
              whatsappEnabled={Boolean(settings?.whatsapp?.enabled)}
            />
          )}

          {activeModule === "calendar" && (
            <CalendarModule
              lang={lang}
              leads={leads}
              onRefresh={fetchAll}
              onNavigate={setActiveModule}
              whatsappTargetPhone={settings?.whatsapp?.recipientPhone || ""}
            />
          )}

          {activeModule === "prospects" && (
            <ProspectsModule
              lang={lang}
              leads={leads}
              onRefresh={fetchAll}
              whatsappTargetPhone={settings?.whatsapp?.recipientPhone || ""}
            />
          )}

          {activeModule === "landing_builder" && (
            <LandingBuilderModule
              lang={lang}
              assets={assets}
              onRefreshAssets={refreshMedia}
            />
          )}

          {activeModule === "email_funnel" && settings && (
            <EmailFunnelModule
              lang={lang}
              settings={settings}
              setSettings={setSettings}
              emailStatus={emailStatus}
              onSave={handleSaveSettings}
              saving={savingSettings}
              saveFeedback={saveFeedback}
              onRefreshLeads={fetchAll}
            />
          )}

          {activeModule === "brevo_sms" && settings && (
            <BrevoSmsModule
              lang={lang}
              settings={settings}
              setSettings={setSettings}
              smsStatus={smsStatus}
              onSave={handleSaveSettings}
              saving={savingSettings}
              saveFeedback={saveFeedback}
            />
          )}

          {activeModule === "whatsapp_cloud" && settings && (
            <WhatsAppCloudModule
              lang={lang}
              settings={settings}
              setSettings={setSettings}
              onSave={handleSaveSettings}
              saving={savingSettings}
              saveFeedback={saveFeedback}
            />
          )}

          {activeModule === "resources" && (
            <ResourcesModule
              lang={lang}
              assets={assets}
              onRefreshAssets={refreshMedia}
            />
          )}

          {(activeModule === "email_funnel" ||
            activeModule === "brevo_sms" ||
            activeModule === "whatsapp_cloud") &&
            !settings && (
              <div className="bg-white rounded-2xl border border-[#EAE4DC] p-10 text-center text-sm text-[#8C7B70]">
                {lang === "es" ? "Cargando configuración..." : "Loading settings..."}
              </div>
            )}
        </main>
      </div>
    </div>
  );
}
