"use client";

import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";

export function normalizeUrl(input: string) {
  const v = input.trim();
  if (!v) return "";
  if (!/^https?:\/\//i.test(v)) return `https://${v}`;
  return v;
}

type Options = {
  width?: number;
  margin?: number;
  errorCorrectionLevel?: "L" | "M" | "Q" | "H";
};

export function useQrCode(raw: string, options: Options = {}) {
  const value = useMemo(() => normalizeUrl(raw), [raw]);

  const [dataUrl, setDataUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const cfg = useMemo(
    () => ({
      width: options.width ?? 320,
      margin: options.margin ?? 2,
      errorCorrectionLevel: options.errorCorrectionLevel ?? "M",
    }),
    [options.width, options.margin, options.errorCorrectionLevel]
  );

  useEffect(() => {
    let cancelled = false;

    async function run() {
      if (!value) {
        setDataUrl("");
        setError(null);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const url = await QRCode.toDataURL(value, cfg);
        if (!cancelled) setDataUrl(url);
      } catch (e: any) {
        if (!cancelled) {
          setDataUrl("");
          setError(e?.message ?? "No se pudo generar el QR");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [value, cfg]);

  const download = (filename = "qr.png") => {
    if (!dataUrl) return;
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = filename;
    a.click();
  };

  return { raw, value, dataUrl, error, loading, download };
}
