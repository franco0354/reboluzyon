"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { ReactNode } from "react";

type ModelViewerProps = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLElement>,
  HTMLElement
> & {
  src?: string;
  "camera-controls"?: boolean;
  "auto-rotate"?: boolean;
  "auto-rotate-delay"?: string;
  "rotation-per-second"?: string;
  "shadow-intensity"?: string;
  "environment-image"?: string;
  "camera-orbit"?: string;
  "min-field-of-view"?: string;
  "max-field-of-view"?: string;
  exposure?: string;
  loading?: string;
};

declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace -- JSX intrinsic augmentation requires the namespace
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": ModelViewerProps;
    }
  }
}

export function EquipmentCard({
  model,
  name,
  children,
}: {
  model?: string;
  name: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [viewerReady, setViewerReady] = useState(false);

  useEffect(() => {
    if (open && !viewerReady) {
      import("@google/model-viewer").then(() => setViewerReady(true));
    }
  }, [open, viewerReady]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div
        role={model ? "button" : undefined}
        tabIndex={model ? 0 : undefined}
        onClick={() => model && setOpen(true)}
        onKeyDown={(e) => {
          if (model && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className={`group/3d relative h-full ${
          model ? "cursor-pointer" : ""
        }`}
        title={model ? `Click to view ${name} in 3D` : undefined}
      >
        {children}
        {model && (
          <span className="pointer-events-none absolute right-2 top-2 z-10 rounded border border-ember/50 bg-black/60 px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-widest text-ember opacity-0 transition-opacity group-hover/3d:opacity-100">
            3D ⟲
          </span>
        )}
      </div>

      {open &&
        model &&
        createPortal(
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative flex h-[75vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border bg-surface"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border/60 px-5 py-3">
              <p className="font-mono text-xs font-bold tracking-widest text-ember uppercase">
                {name}
              </p>
              <button
                onClick={() => setOpen(false)}
                className="rounded border border-border px-2 py-0.5 font-mono text-xs text-muted transition-colors hover:border-ember hover:text-ember"
                aria-label="Close 3D viewer"
              >
                ESC ✕
              </button>
            </div>
            <div className="relative flex-1 bg-[radial-gradient(circle_at_center,rgb(52_52_60),rgb(13_13_16)_75%)]">
              {viewerReady ? (
                <model-viewer
                  src={model}
                  camera-controls
                  auto-rotate
                  auto-rotate-delay="0"
                  rotation-per-second="24deg"
                  shadow-intensity="1"
                  environment-image="neutral"
                  camera-orbit="30deg 75deg 85%"
                  min-field-of-view="10deg"
                  max-field-of-view="45deg"
                  exposure="1.35"
                  loading="eager"
                  style={{ width: "100%", height: "100%" }}
                />
              ) : (
                <div className="flex h-full items-center justify-center font-mono text-xs tracking-widest text-muted">
                  LOADING VIEWER…
                </div>
              )}
            </div>
            <p className="border-t border-border/60 px-5 py-2.5 text-center font-mono text-[11px] text-muted">
              Drag to orbit · Scroll to zoom · Right-drag to pan
            </p>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
