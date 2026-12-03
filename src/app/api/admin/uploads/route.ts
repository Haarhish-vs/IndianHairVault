import { NextResponse } from "next/server";
import { Readable } from "node:stream";
import { getAdminSession, verifySameOrigin } from "@/lib/auth/admin-guard";
import {
  ALLOWED_UPLOAD_FOLDERS,
  getCloudinaryConfig,
} from "@/lib/cloudinary/config";

const MAX_FILE_SIZE_BYTES = 4 * 1024 * 1024;
const MAX_REQUEST_SIZE_BYTES = MAX_FILE_SIZE_BYTES + 64 * 1024;

function hasValidImageSignature(buffer: Buffer, mimeType: string): boolean {
  if (mimeType === "image/jpeg") {
    return buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimeType === "image/png") {
    return (
      buffer.length >= 8 &&
      buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
    );
  }
  if (mimeType === "image/webp") {
    return (
      buffer.length >= 12 &&
      buffer.toString("ascii", 0, 4) === "RIFF" &&
      buffer.toString("ascii", 8, 12) === "WEBP"
    );
  }
  return false;
}

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (contentLength > MAX_REQUEST_SIZE_BYTES) {
    return NextResponse.json(
      { error: "Image size must be 4 MB or less." },
      { status: 413 }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid upload request." }, { status: 400 });
  }

  const folderValue = formData.get("folder");
  const folder =
    typeof folderValue === "string"
      ? ALLOWED_UPLOAD_FOLDERS.find((allowedFolder) => allowedFolder === folderValue)
      : undefined;
  const file = formData.get("file");

  if (!folder) {
    return NextResponse.json({ error: "Invalid upload folder." }, { status: 400 });
  }
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Select an image to upload." }, { status: 400 });
  }
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    return NextResponse.json(
      { error: "Only JPG, PNG, and WebP images are allowed." },
      { status: 415 }
    );
  }
  if (file.size === 0 || file.size > MAX_FILE_SIZE_BYTES) {
    return NextResponse.json(
      { error: "Image size must be greater than 0 and no more than 4 MB." },
      { status: 413 }
    );
  }

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    if (!hasValidImageSignature(buffer, file.type)) {
      return NextResponse.json(
        { error: "The uploaded file does not match a supported image format." },
        { status: 415 }
      );
    }

    const { cloudinary } = getCloudinaryConfig();
    const image = await new Promise<{ secure_url: string; public_id: string }>(
      (resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          { folder, resource_type: "image" },
          (error, result) => {
            if (error) {
              reject(new Error(error.message));
              return;
            }
            if (!result?.secure_url || !result.public_id) {
              reject(new Error("Cloudinary returned incomplete image data."));
              return;
            }
            resolve({
              secure_url: result.secure_url,
              public_id: result.public_id,
            });
          }
        );
        Readable.from([buffer]).pipe(uploadStream);
      }
    );

    return NextResponse.json(image);
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Image upload failed.",
      },
      { status: 500 }
    );
  }
}
