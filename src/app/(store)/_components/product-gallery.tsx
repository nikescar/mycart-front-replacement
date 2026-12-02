"use client";

import { useState } from "react";

import { resolveRuntimeUrl } from "@/config/runtime-config";

interface Image {
  id?: string;
  name: string;
  ext: string;
}

interface ProductGalleryProps {
  images?: Image[];
  productId: string;
  productName: string;
}

export function ProductGallery({ images, productId, productName }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-xl bg-muted">
        <span className="text-5xl text-muted-foreground">?</span>
      </div>
    );
  }

  const toUrl = (img: Image) => resolveRuntimeUrl(`/uploads/products/${productId}/${img.name}.${img.ext}`);

  return (
    <div className="space-y-3">
      <div className="aspect-square overflow-hidden rounded-xl bg-muted">
        <img
          src={toUrl(images[selectedIndex])}
          alt={`${productName} - view ${selectedIndex + 1}`}
          className="h-full w-full object-cover"
        />
      </div>
      {images.length > 1 && (
        <div className="flex gap-2">
          {images.map((img, i) => (
            <button
              key={img.id ?? i}
              type="button"
              onClick={() => setSelectedIndex(i)}
              className={`h-16 w-16 overflow-hidden rounded-md border-2 transition-colors ${
                i === selectedIndex ? "border-primary" : "border-transparent hover:border-border"
              }`}
            >
              <img src={toUrl(img)} alt={`${productName} thumbnail ${i + 1}`} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
