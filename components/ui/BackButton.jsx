"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="px-2 py-2 rounded text-gray-900 border-[0.1px] hover:text-white border-gray-900 hover:bg-gray-700 transition cursor-pointer"
    >
      ← ফিরে যান
    </button>
  );
}
