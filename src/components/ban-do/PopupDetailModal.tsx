"use client";

import { MapPin, X } from "lucide-react";

export type SiteForModal = {
  id: number;
  name: string;
  location: string;
  description: string;
  image?: string;
};

type PopupDetailModalProps = {
  site: SiteForModal;
  onClose: () => void;
  onViewOnMap: () => void;
  onViewDetail: () => void;
};

export default function PopupDetailModal({
  site,
  onClose,
  onViewOnMap,
  onViewDetail,
}: PopupDetailModalProps) {
  const imgSrc = site.image?.startsWith("http")
    ? site.image
    : typeof window !== "undefined"
      ? window.location.origin + (site.image ?? "")
      : (site.image ?? "");

  return (
    <div
      aria-labelledby="popup-detail-title"
      aria-modal="true"
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
    >
      {/* Backdrop clickable, dùng button native để đảm bảo a11y */}
      <button
        aria-label="Đóng hộp thoại"
        className="absolute inset-0 h-full w-full cursor-default bg-transparent"
        type="button"
        onClick={onClose}
      />
      <div className="relative w-full max-w-[800px] h-[600px] overflow-hidden rounded-2xl bg-white shadow-xl">
        <button
          aria-label="Đóng"
          className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white transition hover:bg-black/60"
          type="button"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        {site.image ? (
          <div
            className="h-[300px] w-full shrink-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${imgSrc})` }}
          />
        ) : null}
        <div className="flex flex-col justify-between gap-4 p-7 h-[300px]">
          <div className="flex flex-col gap-3">
            <h2
              className="text-[28px] font-bold text-[#0D47A1]"
              id="popup-detail-title"
            >
              {site.name}
            </h2>
            <div className="flex items-start gap-2 text-base font-medium text-gray-600">
              <MapPin className="mt-0.5 shrink-0 text-[#0D47A1]" size={16} />
              <span>{site.location}</span>
            </div>
            <div className="flex items-start gap-2 text-base font-medium text-gray-600">
              {site.description}
            </div>
          </div>
          <div className="flex items-center justify-center gap-2">
            <button
              className="flex-1 rounded-lg bg-[#0D47A1] px-6 py-3 text-base font-medium text-white transition hover:bg-[#0D47A1]/90"
              type="button"
              onClick={onViewOnMap}
            >
              Xem trên bản đồ
            </button>
            <button
              className="flex-1 rounded-lg border border-[#0D47A1] bg-white px-6 py-3 text-base text-[#0D47A1] transition hover:bg-[#0D47A1]/5"
              type="button"
              onClick={onViewDetail}
            >
              Xem chi tiết đầy đủ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
