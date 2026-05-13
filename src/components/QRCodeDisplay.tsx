"use client";

import { useEffect, useRef } from "react";

interface Props {
  url: string;
}

export default function QRCodeDisplay({ url }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    import("qrcode").then((QRCode) => {
      QRCode.toCanvas(canvasRef.current!, url, {
        width: 180,
        margin: 2,
        color: { dark: "#ffffff", light: "#0e1219" },
      });
    });
  }, [url]);

  return (
    <div className="flex flex-col items-center gap-2 pt-2">
      <p className="text-xs text-sp-muted">Scan to pay on mobile</p>
      <div className="p-3 bg-sp-card border border-sp-border rounded-xl">
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}