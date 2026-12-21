"use client";

import { useEffect, useState } from "react";

type QrCodeProps = {
  value: string;
  size?: number;
  label: string;
};

// QR code na SVG (malinaw kahit i-print). Ini-load lang ang library kapag kailangan,
// para hindi lumaki ang pangunahing bundle ng app.
export function QrCode({ value, size = 112, label }: QrCodeProps) {
  const [svg, setSvg] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    import("qrcode")
      .then((mod) =>
        mod.default.toString(value, {
          type: "svg",
          margin: 1,
          errorCorrectionLevel: "M",
        })
      )
      .then((result) => {
        if (active) setSvg(result);
      })
      .catch(() => {
        if (active) setSvg(null);
      });

    return () => {
      active = false;
    };
  }, [value]);

  return (
    <div
      role="img"
      aria-label={label}
      className="shrink-0 bg-white [&>svg]:h-full [&>svg]:w-full"
      style={{ width: size, height: size }}
      // Ang SVG ay gawa ng library mula sa sarili nating link; walang input ng user na direktang isinisingit
      dangerouslySetInnerHTML={svg ? { __html: svg } : undefined}
    />
  );
}
