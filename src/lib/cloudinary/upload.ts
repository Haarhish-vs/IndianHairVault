import { getCloudinaryConfig } from "@/lib/cloudinary/config";

export function extractCloudinaryPublicId(imageUrl?: string | null): string | null {
  if (!imageUrl) return null;
  try {
    const parsed = new URL(imageUrl);
    if (parsed.hostname !== "res.cloudinary.com") {
      return null;
    }
    const marker = "/upload/";
    const idx = parsed.pathname.indexOf(marker);
    if (idx === -1) return null;
    let rest = parsed.pathname.slice(idx + marker.length);
    rest = rest.replace(/^v\d+\//, "");
    return rest.replace(/\.[^/.]+$/, "");
  } catch {
    return null;
  }
}

export async function deleteCloudinaryImage(
  publicId?: string | null,
  fallbackUrl?: string | null
): Promise<{ error: string } | null> {
  const targetId = publicId || extractCloudinaryPublicId(fallbackUrl);
  if (!targetId) return null;

  const isManagedImage =
    targetId.startsWith("indian-hair-vault/categories/") ||
    targetId.startsWith("indian-hair-vault/hair-samples/");
  const hasSafePath = targetId
    .split("/")
    .every((segment) => segment && segment !== "." && segment !== "..");
  if (!isManagedImage || !hasSafePath || targetId.includes("\\")) {
    return {
      error: "Cloudinary cleanup skipped: image is outside the managed folders.",
    };
  }

  try {
    const { cloudinary } = getCloudinaryConfig();
    const result = await cloudinary.uploader.destroy(targetId);
    if (result.result !== "ok" && result.result !== "not found") {
      return { error: `Cloudinary cleanup failed (${result.result}).` };
    }
    return null;
  } catch (err) {
    return {
      error:
        err instanceof Error
          ? `Cloudinary cleanup failed: ${err.message}`
          : "Cloudinary cleanup failed.",
    };
  }
}
