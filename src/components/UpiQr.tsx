'use client';

import qrcode from 'qrcode-generator';
import { useMemo } from 'react';

/** Builds the QR matrix once per value. High error correction leaves room for the heart in the middle. */
export function qrMatrix(value: string) {
  const qr = qrcode(0, 'H');
  qr.addData(value);
  qr.make();
  const n = qr.getModuleCount();
  const dark: boolean[][] = Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => qr.isDark(r, c)));
  return { n, dark };
}

/** Square-module QR (most reliable to scan) in brand plum, with a small heart badge in the centre. */
export default function UpiQr({ value, label }: { value: string; label: string }) {
  const { n, dark } = useMemo(() => qrMatrix(value), [value]);
  const q = 4; // quiet zone
  const size = n + q * 2;
  const d = useMemo(() => {
    let path = '';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (dark[r][c]) path += `M${c + q} ${r + q}h1v1h-1z`;
    return path;
  }, [n, dark]);
  const b = Math.round(n * 0.2); // badge size: well within H-level recovery
  const o = q + (n - b) / 2;
  return (
    <svg className="upi-qr" viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label} shapeRendering="crispEdges">
      <rect width={size} height={size} fill="#fff" />
      <path d={d} fill="#2a1230" />
      <rect x={o - 0.5} y={o - 0.5} width={b + 1} height={b + 1} rx={1.6} fill="#fff" />
      <rect x={o + 0.4} y={o + 0.4} width={b - 0.8} height={b - 0.8} rx={1.2} fill="#c2477f" />
      <path
        transform={`translate(${o + b / 2 - 3} ${o + b / 2 - 2.8}) scale(0.25)`}
        d="M12 21s-7.5-4.6-9.6-9.4C.9 8 3 4 6.9 4c2.2 0 3.7 1.2 5.1 3 1.4-1.8 2.9-3 5.1-3C21 4 23.1 8 21.6 11.6 19.5 16.4 12 21 12 21z"
        fill="#fff"
        shapeRendering="geometricPrecision"
      />
    </svg>
  );
}
