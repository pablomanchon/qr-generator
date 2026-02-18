"use client";

import { useState } from "react";
import { useQrCode } from "../hooks/useQrCode";

export default function QrGenerator() {
  const [raw, setRaw] = useState("https://example.com");

  const { value, dataUrl, error, loading, download } = useQrCode(raw, {
    width: 320,
    margin: 2,
    errorCorrectionLevel: "M",
  });

  const copyLink = async () => {
    if (!value) return;
    await navigator.clipboard.writeText(value);
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-black/8 p-4 dark:border-white/[.145]">
      <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200">
        URL
      </label>

      <input
        value={raw}
        onChange={(e) => setRaw(e.target.value)}
        placeholder="https://tusitio.com"
        className="mt-2 w-full rounded-xl border border-black/8 bg-transparent px-3 py-2 text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-zinc-400 dark:border-white/[.145] dark:text-zinc-50 dark:placeholder:text-zinc-500"
      />

      <div className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
        Se usará:{" "}
        <span className="break-all font-medium text-zinc-900 dark:text-zinc-50">
          {value || "—"}
        </span>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <button
          onClick={() => download("qr.png")}
          disabled={!dataUrl || loading}
          className="flex h-10 w-full items-center justify-center rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] disabled:opacity-50 dark:hover:bg-[#ccc] sm:w-auto"
        >
          {loading ? "Generando…" : "Descargar PNG"}
        </button>

        <button
          onClick={copyLink}
          disabled={!value}
          className="flex h-10 w-full items-center justify-center rounded-full border border-solid border-black/8 px-5 transition-colors hover:bg-black/4 disabled:opacity-50 dark:border-white/[.145] dark:hover:bg-[#1a1a1a] sm:w-auto"
        >
          Copiar link
        </button>
      </div>

      <div className="mt-6 flex w-full items-center justify-center">
        {error ? (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-600 dark:text-red-300">
            {error}
          </div>
        ) : dataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={dataUrl}
            alt="QR"
            className="h-55 w-55 rounded-xl border border-black/8 bg-white p-2 dark:border-white/[.145]"
          />
        ) : (
          <div className="text-sm text-zinc-500">Escribí una URL…</div>
        )}
      </div>
    </div>
  );
}
