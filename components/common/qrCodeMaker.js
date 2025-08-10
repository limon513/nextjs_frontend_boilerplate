"use client";

import { QRCodeSVG } from "qrcode.react";

export default function QrCodeGenerator({
  value,
  size = 128,
  level = "M",
  includeMargin = false,
  bgColor = "#ffffff",
  fgColor = "#000000",
}) {
  if (!value) return null;

  return (
    <div className="border-2 border-gray-300 rounded-lg p-1 shadow-md transition-all duration-200 hover:shadow-lg hover:border-blue-400">
      <QRCodeSVG
        value={value}
        size={size}
        level={level}
        includeMargin={includeMargin}
        bgColor={bgColor}
        fgColor={fgColor}
      />
    </div>
  );
}
