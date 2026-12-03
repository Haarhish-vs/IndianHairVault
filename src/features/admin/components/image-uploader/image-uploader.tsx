"use client";

import Image from "next/image";
import { UploadCloud, X } from "lucide-react";
import { useRef, useState } from "react";

const MAX_FILE_SIZE_BYTES = 4 * 1024 * 1024;
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];

interface ImageUploaderProps {
  folder: "indian-hair-vault/categories" | "indian-hair-vault/hair-samples";
  imageUrl: string;
  imagePublicId: string;
  onChange: (next: { imageUrl: string; imagePublicId: string }) => void;
  label?: string;
}

export function ImageUploader({
  folder,
  imageUrl,
  imagePublicId,
  onChange,
  label = "Upload Image",
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);

    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      setError("Only JPG, PNG, and WebP images are allowed.");
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setError("Image size must be 4 MB or less.");
      return;
    }

    setIsUploading(true);
    setProgress(0);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const uploadResult = await new Promise<{
        secure_url: string;
        public_id: string;
      }>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("POST", "/api/admin/uploads");

        xhr.upload.onprogress = (event) => {
          if (event.lengthComputable) {
            setProgress(Math.round((event.loaded / event.total) * 100));
          }
        };

        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            try {
              const parsed = JSON.parse(xhr.responseText) as {
                secure_url?: unknown;
                public_id?: unknown;
              };
              if (
                typeof parsed.secure_url !== "string" ||
                typeof parsed.public_id !== "string"
              ) {
                reject(new Error("Cloudinary returned incomplete image data."));
                return;
              }
              resolve({
                secure_url: parsed.secure_url,
                public_id: parsed.public_id,
              });
            } catch {
              reject(new Error("Invalid response from Cloudinary."));
            }
          } else {
            try {
              const parsed = JSON.parse(xhr.responseText) as { error?: unknown };
              reject(
                new Error(
                  typeof parsed.error === "string"
                    ? parsed.error
                    : "Image upload failed."
                )
              );
            } catch {
              reject(new Error("Image upload failed."));
            }
          }
        };

        xhr.onerror = () => reject(new Error("Network error during upload."));
        xhr.send(formData);
      });

      onChange({
        imageUrl: uploadResult.secure_url,
        imagePublicId: uploadResult.public_id,
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Image upload failed. Try again."
      );
    } finally {
      setIsUploading(false);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="block text-xs font-semibold tracking-wide text-ink uppercase">
          {label}
        </span>
        {imageUrl && !isUploading && (
          <button
            type="button"
            onClick={() => onChange({ imageUrl: "", imagePublicId: "" })}
            className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:underline"
          >
            <X className="h-3.5 w-3.5" />
            <span>Remove Image</span>
          </button>
        )}
      </div>

      {imageUrl && (
        <div className="relative aspect-[4/3] w-full max-w-xs overflow-hidden rounded-xl border border-silver bg-pearl">
          <Image
            src={imageUrl}
            alt="Uploaded preview"
            fill
            sizes="(max-width: 384px) 100vw, 384px"
            className="object-cover"
          />
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileSelect}
          disabled={isUploading}
          className="hidden"
          id={`upload-${folder}`}
        />
        <label
          htmlFor={`upload-${folder}`}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-silver bg-pearl px-4 py-2 text-xs font-semibold text-navy transition-colors hover:border-deep-blue hover:bg-white"
        >
          <UploadCloud className="h-4 w-4 text-deep-blue" />
          <span>
            {isUploading
              ? `Uploading... ${progress}%`
              : imageUrl
                ? "Replace Image"
                : "Choose Image (JPG, PNG, WebP, max 4 MB)"}
          </span>
        </label>
        {imagePublicId && (
          <span className="text-[11px] text-ink/55">
            ID: {imagePublicId}
          </span>
        )}
      </div>

      {isUploading && (
        <div className="h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-silver/40">
          <div
            className="h-full bg-deep-blue transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {error && (
        <p role="alert" className="text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
