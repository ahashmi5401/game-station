"use client";

import { useState } from "react";
import Image from "next/image";
import { IProductImage } from "@/lib/models/Product";

interface ImageUploaderProps {
  images: IProductImage[];
  onChange: (images: IProductImage[]) => void;
}

export default function ImageUploader({ images, onChange }: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setError("");

    try {
      const newUploadedImages: IProductImage[] = [...images];

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch("/api/admin/upload", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Failed to upload file");
        }

        newUploadedImages.push({
          url: data.url,
          publicId: data.publicId,
        });
      }

      onChange(newUploadedImages);
    } catch (err) {
      console.error("Upload error:", err);
      setError(err instanceof Error ? err.message : "Failed to upload image");
    } finally {
      setUploading(false);
      // Reset input value so re-selecting same file works
      e.target.value = "";
    }
  }

  async function handleRemove(index: number) {
    const imgToRemove = images[index];

    // If it has a publicId, optionally destroy from Cloudinary
    if (imgToRemove.publicId) {
      try {
        await fetch("/api/admin/upload", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ publicId: imgToRemove.publicId }),
        });
      } catch (err) {
        console.error("Failed to delete image from Cloudinary:", err);
      }
    }

    const updated = images.filter((_, i) => i !== index);
    onChange(updated);
  }

  return (
    <div className="flex flex-col gap-4">
      <label className="text-xs font-body font-bold tracking-widest uppercase text-[var(--color-obsidian)] block">
        Product Images ({images.length})
      </label>

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-body">
          {error}
        </div>
      )}

      {/* Image Thumbnails Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {images.map((img, idx) => (
          <div
            key={idx}
            className="relative aspect-[4/3] bg-white border border-[var(--color-titanium)]/20 overflow-hidden group"
          >
            <Image
              src={img.url}
              alt={`Product preview ${idx + 1}`}
              fill
              className="object-cover"
              sizes="160px"
            />
            {idx === 0 && (
              <span className="absolute top-1 left-1 px-1.5 py-0.5 bg-[var(--color-volt)] text-white text-[9px] font-body font-bold uppercase z-10">
                Main
              </span>
            )}
            <button
              type="button"
              onClick={() => handleRemove(idx)}
              className="absolute top-1 right-1 w-6 h-6 bg-black/70 hover:bg-red-600 text-white flex items-center justify-center rounded transition-colors z-10 opacity-90 group-hover:opacity-100"
              title="Remove image"
            >
              ✕
            </button>
          </div>
        ))}

        {/* Upload Button Box */}
        <label className="relative aspect-[4/3] border-2 border-dashed border-[var(--color-titanium)]/40 hover:border-[var(--color-obsidian)] bg-white/50 hover:bg-white flex flex-col items-center justify-center gap-1 cursor-pointer transition-all p-2 text-center">
          {uploading ? (
            <div className="flex flex-col items-center gap-2">
              <div className="w-5 h-5 border-2 border-[var(--color-obsidian)] border-t-transparent rounded-full animate-spin" />
              <span className="text-[10px] font-body font-bold text-[var(--color-obsidian)] uppercase">
                Uploading…
              </span>
            </div>
          ) : (
            <>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-[var(--color-slate)]"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              <span className="text-[11px] font-body font-bold text-[var(--color-obsidian)] uppercase">
                Add Images
              </span>
              <span className="text-[9px] font-body text-[var(--color-slate)]">
                Cloudinary Upload
              </span>
            </>
          )}
          <input
            type="file"
            accept="image/*"
            multiple
            disabled={uploading}
            onChange={handleFileSelect}
            className="hidden"
          />
        </label>
      </div>
    </div>
  );
}
