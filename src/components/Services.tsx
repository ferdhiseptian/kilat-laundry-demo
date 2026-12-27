"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Check, Copy, Minus, Plus, Truck } from "lucide-react";
import {
  buildWhatsAppUrl,
  formatRupiah,
  siteConfig,
} from "@/config/site";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Services() {
  const {
    eyebrow,
    title,
    subtitle,
    note,
    items,
    satuanAddons,
    fragranceOptions,
    pickupSlots: regularSlots,
    sundayPickupSlots,
    pickupFeeUnderMin,
  } = siteConfig.services;

  const [selectedPkgId, setSelectedPkgId] = useState(
    items.find((i) => i.isPopular)?.id ?? items[0]!.id,
  );
  const [weightKg, setWeightKg] = useState(4);
  const [addonQty, setAddonQty] = useState<Record<string, number>>({});
  const [fragrance, setFragrance] = useState(fragranceOptions[0] ?? "Sakura Fresh");
  const days = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
  const [day, setDay] = useState("");
  const [slotIndex, setSlotIndex] = useState(0);
  const pickupSlots = day === "Minggu" ? sundayPickupSlots : regularSlots;
  const pickupSlot = day ? day + ", " + pickupSlots[slotIndex] : "Konfirmasi dengan admin";
  const [customerName, setCustomerName] = useState("");
  const [addressArea, setAddressArea] = useState("");
  const [copied, setCopied] = useState(false);

  const selectedPkg = useMemo(
    () => items.find((i) => i.id === selectedPkgId) ?? items[0]!,
    [items, selectedPkgId],
  );

  const addonLines = useMemo(
    () =>
      satuanAddons
        .filter((a) => (addonQty[a.id] ?? 0) > 0)
        .map((a) => {
          const qty = addonQty[a.id]!;
          return { ...a, qty, subtotal: a.priceValue * qty };
        }),
    [addonQty, satuanAddons],
  );

  const kiloSubtotal = selectedPkg.priceValue * weightKg;
  const addonSubtotal = addonLines.reduce((sum, l) => sum + l.subtotal, 0);
  const qualifiesFreePickup = weightKg >= selectedPkg.minFreePickupKg;
  const missingKgForFree = Math.max(0, selectedPkg.minFreePickupKg - weightKg);
  const pickupFee = qualifiesFreePickup ? 0 : pickupFeeUnderMin;
  const estimatedTotal = kiloSubtotal + addonSubtotal + pickupFee;
  const pickupProgress = Math.min(
    100,
    Math.round((weightKg / selectedPkg.minFreePickupKg) * 100),
  );

  const updateAddon = (id: string, delta: number) => {
    setAddonQty((prev) => {
      const next = Math.max(0, Math.min(20, (prev[id] ?? 0) + delta));
      const copy = { ...prev };
      if (next === 0) {
        delete copy[id];
      } else {
        copy[id] = next;
      }
      return copy;
    });
  };

  const selectPackageAndScroll = (id: string) => {
    setSelectedPkgId(id);
    document
      .getElementById("kalkulator")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const waMessage = useMemo(() => {
    const lines = [
      `Halo ${siteConfig.business.name}, saya ingin menjadwalkan penjemputan:`,
      "",
      `Paket: ${selectedPkg.name} (${formatRupiah(selectedPkg.priceValue)}/kg)`,
      `Estimasi berat: ${weightKg} kg (${formatRupiah(kiloSubtotal)})`,
    ];

    if (addonLines.length > 0) {
      lines.push("Tambahan satuan:");
      addonLines.forEach((l) => {
        lines.push(`- ${l.name} x${l.qty} (${formatRupiah(l.subtotal)})`);
      });
    }

    lines.push(
      `Aroma: ${fragrance}`,
      `Slot jemput: ${pickupSlot}`,
      `Antar jemput: ${qualifiesFreePickup ? "Gratis (radius 5 km)" : formatRupiah(pickupFee)}`,
      `Estimasi total: ${formatRupiah(estimatedTotal)}`,
      "Mohon konfirmasi jadwal, radius dan biaya akhir.",
      `Nama: ${customerName.trim() || "-"}`,
      `Area / Alamat: ${addressArea.trim() || "-"}`,
    );

    return lines.join("\n");
  }, [
    addonLines,
    addressArea,
    customerName,
    estimatedTotal,
    fragrance,
    kiloSubtotal,
    pickupFee,
    pickupSlot,
    qualifiesFreePickup,
    selectedPkg,
    weightKg,
  ]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(waMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="layanan"
      className="border-b border-[#E2E8EE] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />

        {/* Clean 3-column Package Matrix */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
          {items.map((pkg) => {
            const isPopular = Boolean(pkg.isPopular);
            const isSelected = pkg.id === selectedPkgId;

            return (
              <article
                key={pkg.id}
                className={`flex flex-col rounded-2xl border p-6 transition-colors duration-150 ${
                  isPopular
                    ? "border-brand-600 bg-brand-50/40 ring-1 ring-brand-600/20"
                    : "border-[#DCE5EC] bg-white hover:border-[#B9C8D4]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-brand-700 tabular-nums">
                    Selesai {pkg.estimate}
                  </span>
                  {isPopular ? (
                    <span className="rounded-md bg-brand-700 px-2 py-0.5 text-[11px] font-medium text-white">
                      {pkg.popularLabel ?? "Rekomendasi"}
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold text-[#111827]">
                  {pkg.name}
                </h3>
                <p className="mt-1.5 text-sm text-[#4B5563]">
                  {pkg.description}
                </p>

                <div className="mt-5 flex items-baseline gap-1">
                  <span className="font-display text-3xl font-semibold tabular-nums text-[#111827]">
                    {formatRupiah(pkg.priceValue)}
                  </span>
                  <span className="text-sm text-[#6B7280]">{pkg.unit}</span>
                </div>

                <ul className="mt-5 flex flex-1 flex-col gap-2.5 border-t border-[#E2E8EE] pt-5 text-sm text-[#374151]">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                        strokeWidth={2.25}
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => selectPackageAndScroll(pkg.id)}
                  className={`mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${
                    isSelected
                      ? "bg-brand-700 text-white hover:bg-brand-800"
                      : "border border-[#CBD5E1] bg-white text-[#111827] hover:bg-brand-50 hover:text-brand-800"
                  }`}
                >
                  <span>{isSelected ? "Sedang dipilih" : "Pilih & hitung biaya"}</span>
                </button>
              </article>
            );
          })}
        </div>

        {/* Interactive Cost Estimator & Pickup Scheduler */}
        <div
          id="kalkulator"
          className="mt-12 scroll-mt-24 grid grid-cols-1 gap-8 rounded-2xl border border-[#DCE5EC] bg-[#F7F9FB] p-5 sm:p-7 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10"
        >
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#111827]">
                Kalkulator estimasi &amp; jadwal jemput
              </h3>
              <p className="mt-1 text-sm text-[#4B5563]">
                Atur perkiraan berat cucian dan tambahan satuan sebelum mengirim jadwal ke kurir.
              </p>
            </div>

            {/* Package Selector */}
            <fieldset>
              <legend className="text-sm font-semibold text-[#111827]">
                1. Pilih paket kiloan
              </legend>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {items.map((pkg) => {
                  const active = pkg.id === selectedPkgId;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedPkgId(pkg.id)}
                      className={`flex flex-col items-start rounded-lg border px-3.5 py-2.5 text-left transition-colors duration-150 ${
                        active
                          ? "border-brand-700 bg-brand-700 text-white"
                          : "border-[#CBD5E1] bg-white text-[#111827] hover:border-brand-400"
                      }`}
                    >
                      <span className="text-xs font-semibold">{pkg.name}</span>
                      <span
                        className={`mt-0.5 text-xs tabular-nums ${
                          active ? "text-brand-100" : "text-[#6B7280]"
                        }`}
                      >
                        {formatRupiah(pkg.priceValue)}/kg
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Weight Stepper + Range Slider */}
            <div>
              <div className="flex items-center justify-between gap-4">
                <label
                  htmlFor="weight-range"
                  className="text-sm font-semibold text-[#111827]"
                >
                  2. Perkiraan berat cucian
                </label>
                <div className="inline-flex items-center rounded-lg border border-[#CBD5E1] bg-white p-0.5">
                  <button
                    type="button"
                    onClick={() => setWeightKg((w) => Math.max(1, w - 1))}
                    aria-label="Kurangi berat 1 kg"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#111827] hover:bg-[#F3F4F6]"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span
                    className="min-w-14 text-center text-sm font-semibold tabular-nums text-[#111827]"
                    aria-live="polite"
                  >
                    {weightKg} kg
                  </span>
                  <button
                    type="button"
                    onClick={() => setWeightKg((w) => Math.min(20, w + 1))}
                    aria-label="Tambah berat 1 kg"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-brand-700 text-white hover:bg-brand-800"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <input
                id="weight-range"
                type="range"
                min={1}
                max={20}
                step={1}
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer accent-brand-700"
              />

              {/* Free Pickup Progress */}
              <div className="mt-3 rounded-lg border border-[#DCE5EC] bg-white p-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#111827]">
                    <Truck className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
                    {qualifiesFreePickup
                      ? "Gratis antar jemput terpenuhi (radius 5 km)"
                      : `Tambah ${missingKgForFree} kg lagi untuk gratis antar jemput`}
                  </span>
                  <span className="font-semibold tabular-nums text-brand-700">
                    Min. {selectedPkg.minFreePickupKg} kg
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                  <div
                    className={`h-full rounded-full transition-[width] duration-150 ${
                      qualifiesFreePickup ? "bg-brand-600" : "bg-accent-500"
                    }`}
                    style={{ width: `${pickupProgress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Satuan Add-ons */}
            <div>
              <p className="text-sm font-semibold text-[#111827]">
                3. Tambahan item satuan (opsional)
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {satuanAddons.map((addon) => {
                  const qty = addonQty[addon.id] ?? 0;
                  return (
                    <div
                      key={addon.id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-[#DCE5EC] bg-white px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#111827]">
                          {addon.name}
                        </p>
                        <p className="text-xs tabular-nums text-[#6B7280]">
                          {formatRupiah(addon.priceValue)} / {addon.unit}
                        </p>
                      </div>
                      <div className="inline-flex shrink-0 items-center rounded-md border border-[#CBD5E1] bg-[#F7F9FB] p-0.5">
                        <button
                          type="button"
                          onClick={() => updateAddon(addon.id, -1)}
                          aria-label={`Kurangi ${addon.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded text-[#111827] hover:bg-white"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="min-w-6 text-center text-xs font-semibold tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateAddon(addon.id, 1)}
                          aria-label={`Tambah ${addon.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded bg-brand-700 text-white hover:bg-brand-800"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Fragrance & Pickup Slot */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <fieldset>
                <legend className="text-sm font-semibold text-[#111827]">
                  4. Pilihan aroma
                </legend>
                <div className="mt-2 flex flex-col gap-1.5">
                  {fragranceOptions.map((opt) => {
                    const active = fragrance === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setFragrance(opt)}
                        className={`min-h-9 rounded-lg border px-3 py-1.5 text-left text-xs font-medium transition-colors duration-150 ${
                          active
                            ? "border-brand-700 bg-brand-50 text-brand-900"
                            : "border-[#DCE5EC] bg-white text-[#374151] hover:border-brand-300"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-sm font-semibold text-[#111827]">
                  5. Slot penjemputan
                </legend>
                <div className="mt-2 flex flex-col gap-1.5">
                  <select
                    aria-label="Hari jemput"
                    value={day}
                    onChange={(event) => setDay(event.target.value)}
                    className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm"
                  >
                    <option value="">Pilih hari atau konfirmasi via WA</option>
                    {days.map((name) => <option key={name}>{name}</option>)}
                  </select>
                  {day && pickupSlots.map((slot, index) => {
                    const active = index === slotIndex;
                    return (
                      <button
                        key={slot}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSlotIndex(index)}
                        className={`min-h-9 rounded-lg border px-3 py-1.5 text-left text-xs font-medium tabular-nums transition-colors duration-150 ${
                          active
                            ? "border-brand-700 bg-brand-50 text-brand-900"
                            : "border-[#DCE5EC] bg-white text-[#374151] hover:border-brand-300"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>

            {/* Optional Name & Address */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="pickup-name"
                  className="block text-xs font-semibold text-[#374151]"
                >
                  Nama (opsional)
                </label>
                <input
                  id="pickup-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Misalnya: Budi"
                  autoComplete="name"
                  className="mt-1 min-h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
              </div>
              <div>
                <label
                  htmlFor="pickup-area"
                  className="block text-xs font-semibold text-[#374151]"
                >
                  Area / alamat jemput (opsional)
                </label>
                <input
                  id="pickup-area"
                  type="text"
                  value={addressArea}
                  onChange={(e) => setAddressArea(e.target.value)}
                  placeholder="Jl. Dipatiukur No. 12"
                  autoComplete="street-address"
                  className="mt-1 min-h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
              </div>
            </div>
          </div>

          {/* Sticky Summary Receipt */}
          <div className="flex flex-col justify-between rounded-xl border border-[#DCE5EC] bg-white p-5 sm:p-6 lg:sticky lg:top-24 lg:self-start">
            <div>
              <h4 className="font-display text-lg font-semibold text-[#111827]">
                Ringkasan estimasi
              </h4>
              <p className="mt-0.5 text-xs text-[#6B7280]">
                Estimasi selesai {selectedPkg.estimate} · {pickupSlot}
              </p>

              <dl className="mt-5 divide-y divide-[#EEF2F6] border-y border-[#EEF2F6] text-sm">
                <div className="flex items-baseline justify-between gap-3 py-2.5">
                  <dt className="text-[#4B5563]">
                    {selectedPkg.name} ({weightKg} kg)
                  </dt>
                  <dd className="font-medium tabular-nums text-[#111827]">
                    {formatRupiah(kiloSubtotal)}
                  </dd>
                </div>
                {addonLines.map((line) => (
                  <div
                    key={line.id}
                    className="flex items-baseline justify-between gap-3 py-2.5"
                  >
                    <dt className="text-[#4B5563]">
                      {line.name} x{line.qty}
                    </dt>
                    <dd className="font-medium tabular-nums text-[#111827]">
                      {formatRupiah(line.subtotal)}
                    </dd>
                  </div>
                ))}
                <div className="flex items-baseline justify-between gap-3 py-2.5">
                  <dt className="text-[#4B5563]">Aroma</dt>
                  <dd className="text-right font-medium text-[#111827]">
                    {fragrance}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3 py-2.5">
                  <dt className="text-[#4B5563]">Ongkos antar jemput</dt>
                  <dd
                    className={`font-medium tabular-nums ${
                      qualifiesFreePickup ? "text-brand-700" : "text-[#111827]"
                    }`}
                  >
                    {qualifiesFreePickup ? "Gratis" : formatRupiah(pickupFee)}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 flex items-baseline justify-between gap-3">
                <span className="text-sm font-medium text-[#4B5563]">
                  Estimasi total
                </span>
                <span
                  className="font-display text-2xl font-semibold tabular-nums text-[#111827]"
                  aria-live="polite"
                >
                  {formatRupiah(estimatedTotal)}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-[#6B7280]">
                Estimasi untuk radius 5 km. Di bawah minimum paket, ongkos {formatRupiah(pickupFeeUnderMin)}. Di luar radius, tanyakan biaya ke admin. Total akhir mengikuti hasil timbang dan konfirmasi WhatsApp.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={buildWhatsAppUrl(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-wa px-4 py-3 text-sm font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-wa-hover active:scale-[0.97]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Jadwalkan jemput via WA</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-[#F7F9FB] px-4 py-2.5 text-sm font-medium text-[#111827] transition-colors hover:bg-[#EDF2F7] active:scale-[0.97]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-brand-700" aria-hidden="true" />
                    <span>Rincian tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Salin rincian</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <p className="mt-6 max-w-[65ch] text-sm leading-relaxed text-[#6B7280]">
          {note}
        </p>
      </div>
    </section>
  );
}
