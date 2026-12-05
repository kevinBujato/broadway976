import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { requireAdminRequest } from "@/lib/adminAuth";
import { getSupabaseAdmin, SUPABASE_MEDIA_BUCKET } from "@/lib/supabaseServer";

export interface MediaAsset {
  id: string;
  name: string;
  url: string;
  category: "property" | "gallery" | "documents" | "uploads";
  type: "image" | "pdf";
  sizeKb: number;
  deletable: boolean;
}

const PUBLIC_DIR = path.join(process.cwd(), "public");
const UPLOADS_DIR = path.join(PUBLIC_DIR, "uploads");
const BUCKET_PUBLIC_MARKER = `/storage/v1/object/public/${SUPABASE_MEDIA_BUCKET}/`;

function scanDirectory(
  dirPath: string,
  urlPrefix: string,
  category: MediaAsset["category"],
  deletable: boolean
): MediaAsset[] {
  if (!fs.existsSync(dirPath)) return [];
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  const results: MediaAsset[] = [];

  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const ext = path.extname(entry.name).toLowerCase();
    const isImage = [".jpg", ".jpeg", ".png", ".webp", ".gif"].includes(ext);
    const isPdf = ext === ".pdf";
    if (!isImage && !isPdf) continue;

    const fullPath = path.join(dirPath, entry.name);
    const stat = fs.statSync(fullPath);
    const url = `${urlPrefix}/${entry.name}`;
    results.push({
      id: `${category}_${entry.name}`,
      name: entry.name,
      url,
      category,
      type: isPdf ? "pdf" : "image",
      sizeKb: Math.max(1, Math.round(stat.size / 1024)),
      deletable,
    });
  }
  return results;
}

function getContentTypeForExt(ext: string, fallbackType: string): string {
  if (fallbackType) return fallbackType;
  switch (ext) {
    case ".jpg":
    case ".jpeg":
      return "image/jpeg";
    case ".png":
      return "image/png";
    case ".webp":
      return "image/webp";
    case ".gif":
      return "image/gif";
    case ".pdf":
      return "application/pdf";
    default:
      return "application/octet-stream";
  }
}

export async function GET(req: NextRequest) {
  const authError = await requireAdminRequest(req);
  if (authError) return authError;
  try {
    const staticAssets: MediaAsset[] = [
      ...scanDirectory(path.join(PUBLIC_DIR, "images", "property"), "/images/property", "property", false),
      ...scanDirectory(
        path.join(PUBLIC_DIR, "images", "property", "gallery"),
        "/images/property/gallery",
        "gallery",
        false
      ),
      ...scanDirectory(path.join(PUBLIC_DIR, "documents"), "/documents", "documents", false),
    ];

    const supabase = getSupabaseAdmin();
    let uploadAssets: MediaAsset[] = [];

    if (supabase) {
      const { data, error } = await supabase.storage
        .from(SUPABASE_MEDIA_BUCKET)
        .list("", { limit: 200, sortBy: { column: "created_at", order: "desc" } });

      if (error) {
        throw new Error(`Supabase storage list failed: ${error.message}`);
      }

      uploadAssets = (data || [])
        .filter((item) => item.name && item.name !== ".emptyFolderPlaceholder")
        .map((item) => {
          const ext = path.extname(item.name).toLowerCase();
          const isPdf = ext === ".pdf";
          const { data: pub } = supabase.storage.from(SUPABASE_MEDIA_BUCKET).getPublicUrl(item.name);
          const metaSize =
            item.metadata && typeof item.metadata.size === "number" ? item.metadata.size : 1024;
          return {
            id: `uploads_${item.name}`,
            name: item.name,
            url: pub.publicUrl,
            category: "uploads" as const,
            type: isPdf ? ("pdf" as const) : ("image" as const),
            sizeKb: Math.max(1, Math.round(metaSize / 1024)),
            deletable: true,
          };
        });
    } else {
      uploadAssets = scanDirectory(UPLOADS_DIR, "/uploads", "uploads", true);
    }

    const assets: MediaAsset[] = [...staticAssets, ...uploadAssets];
    return NextResponse.json({ success: true, count: assets.length, assets });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to list media";
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const authError = await requireAdminRequest(req);
  if (authError) return authError;
  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ success: false, message: "No file uploaded" }, { status: 400 });
    }

    const ext = path.extname(file.name).toLowerCase();
    const allowedExts = [".jpg", ".jpeg", ".png", ".webp", ".pdf"];
    if (!allowedExts.includes(ext)) {
      return NextResponse.json(
        { success: false, message: "Only JPG, PNG, WebP, or PDF files are allowed" },
        { status: 400 }
      );
    }

    const maxBytes = 15 * 1024 * 1024;
    if (file.size > maxBytes) {
      return NextResponse.json(
        { success: false, message: "File exceeds 15 MB maximum limit" },
        { status: 400 }
      );
    }

    const baseName = path
      .basename(file.name, ext)
      .replace(/[^a-zA-Z0-9_-]/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 60);
    const finalName = `${baseName || "asset"}-${Date.now()}${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    const supabase = getSupabaseAdmin();
    if (supabase) {
      const { error } = await supabase.storage
        .from(SUPABASE_MEDIA_BUCKET)
        .upload(finalName, buffer, {
          contentType: getContentTypeForExt(ext, file.type),
          upsert: false,
        });

      if (error) {
        throw new Error(`Supabase upload failed: ${error.message}`);
      }

      const { data: pub } = supabase.storage.from(SUPABASE_MEDIA_BUCKET).getPublicUrl(finalName);
      const asset: MediaAsset = {
        id: `uploads_${finalName}`,
        name: finalName,
        url: pub.publicUrl,
        category: "uploads",
        type: ext === ".pdf" ? "pdf" : "image",
        sizeKb: Math.max(1, Math.round(file.size / 1024)),
        deletable: true,
      };
      return NextResponse.json({ success: true, asset });
    }

    if (!fs.existsSync(UPLOADS_DIR)) {
      fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    }

    const destPath = path.join(UPLOADS_DIR, finalName);
    fs.writeFileSync(destPath, buffer);

    const asset: MediaAsset = {
      id: `uploads_${finalName}`,
      name: finalName,
      url: `/uploads/${finalName}`,
      category: "uploads",
      type: ext === ".pdf" ? "pdf" : "image",
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
      deletable: true,
    };

    return NextResponse.json({ success: true, asset });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to upload file";
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const authError = await requireAdminRequest(req);
  if (authError) return authError;
  try {
    const { searchParams } = new URL(req.url);
    const fileUrl = searchParams.get("url") || "";

    const supabase = getSupabaseAdmin();
    if (supabase && fileUrl.includes(BUCKET_PUBLIC_MARKER)) {
      const rawName = decodeURIComponent(fileUrl.split(BUCKET_PUBLIC_MARKER)[1]?.split("?")[0] || "");
      const safeName = path.basename(rawName);
      if (!safeName || safeName !== rawName) {
        return NextResponse.json(
          { success: false, message: "Invalid storage file path" },
          { status: 400 }
        );
      }

      const { error } = await supabase.storage.from(SUPABASE_MEDIA_BUCKET).remove([safeName]);
      if (error) {
        throw new Error(`Supabase delete failed: ${error.message}`);
      }
      return NextResponse.json({ success: true });
    }

    if (!fileUrl.startsWith("/uploads/")) {
      return NextResponse.json(
        { success: false, message: "Only custom uploaded files can be deleted" },
        { status: 403 }
      );
    }

    const safeName = path.basename(fileUrl);
    const targetPath = path.join(UPLOADS_DIR, safeName);
    if (!fs.existsSync(targetPath)) {
      return NextResponse.json({ success: false, message: "File not found" }, { status: 404 });
    }

    fs.unlinkSync(targetPath);
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to delete file";
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}
