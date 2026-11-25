import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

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

export async function GET() {
  try {
    const assets: MediaAsset[] = [
      ...scanDirectory(path.join(PUBLIC_DIR, "images", "property"), "/images/property", "property", false),
      ...scanDirectory(
        path.join(PUBLIC_DIR, "images", "property", "gallery"),
        "/images/property/gallery",
        "gallery",
        false
      ),
      ...scanDirectory(path.join(PUBLIC_DIR, "documents"), "/documents", "documents", false),
      ...scanDirectory(UPLOADS_DIR, "/uploads", "uploads", true),
    ];

    return NextResponse.json({ success: true, count: assets.length, assets });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to list media";
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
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

    if (!fs.existsSync(UPLOADS_DIR)) {
      fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    }

    const baseName = path
      .basename(file.name, ext)
      .replace(/[^a-zA-Z0-9_-]/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 60);
    const finalName = `${baseName || "asset"}-${Date.now()}${ext}`;
    const destPath = path.join(UPLOADS_DIR, finalName);

    const arrayBuffer = await file.arrayBuffer();
    fs.writeFileSync(destPath, Buffer.from(arrayBuffer));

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
  try {
    const { searchParams } = new URL(req.url);
    const fileUrl = searchParams.get("url") || "";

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
