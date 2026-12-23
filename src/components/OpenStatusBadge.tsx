"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";

type StatusState = {
  isOpen: boolean;
  label: string;
};

export function OpenStatusBadge() {
  const { schedule } = siteConfig.location;
  const [status, setStatus] = useState<StatusState | null>(null);

  useEffect(() => {
    const updateStatus = () => {
      try {
        const parts = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          weekday: "short",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).formatToParts(new Date());

        const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
        const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
        const minute = Number(
          parts.find((p) => p.type === "minute")?.value ?? "0",
        );
        const nowMinutes = hour * 60 + minute;

        const today =
          weekday === "Sun"
            ? schedule.sunday
            : weekday === "Sat"
              ? schedule.saturday
              : schedule.weekday;

        const isOpen =
          nowMinutes >= today.open * 60 && nowMinutes < today.close * 60;

        setStatus({
          isOpen,
          label: isOpen
            ? `Buka sekarang · Tutup ${String(today.close).padStart(2, "0")}.00 WIB`
            : `Tutup · Buka pukul ${String(today.open).padStart(2, "0")}.00 WIB`,
        });
      } catch {
        setStatus({
          isOpen: true,
          label: "Senin - Jumat 07.00 - 21.00 WIB",
        });
      }
    };

    updateStatus();
    const timer = window.setInterval(updateStatus, 60_000);
    return () => window.clearInterval(timer);
  }, [schedule]);

  const label = status?.label ?? "Buka setiap hari mulai 07.00 WIB";

  return (
    <span className="inline-flex items-center gap-2 text-sm font-medium text-[#374151]">
      <span
        aria-hidden="true"
        className={`h-2 w-2 shrink-0 rounded-full ${
          status === null
            ? "bg-brand-600"
            : status.isOpen
              ? "bg-brand-600"
              : "bg-accent-600"
        }`}
      />
      <span className="tabular-nums">{label}</span>
    </span>
  );
}
