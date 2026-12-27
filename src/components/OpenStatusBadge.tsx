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

        const nextDay = weekday === "Fri" ? schedule.saturday
          : weekday === "Sat" ? schedule.sunday : schedule.weekday;
        const closedForDay = nowMinutes >= today.close * 60;
        const nextOpen = closedForDay ? nextDay.open : today.open;
        const isOpen =
          nowMinutes >= today.open * 60 && nowMinutes < today.close * 60;

        setStatus({
          isOpen,
          label: isOpen
            ? `Buka sekarang · Tutup ${String(today.close).padStart(2, "0")}.00 WIB`
            : `Tutup · Buka ${closedForDay ? "besok " : ""}pukul ${String(nextOpen).padStart(2, "0")}.00 WIB`,
        });
      } catch {
        setStatus({
          isOpen: false,
          label: "Lihat jadwal outlet (WIB)",
        });
      }
    };

    updateStatus();
    const timer = window.setInterval(updateStatus, 60_000);
    return () => window.clearInterval(timer);
  }, [schedule]);

  const label = status?.label ?? "Lihat jadwal outlet (WIB)";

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
