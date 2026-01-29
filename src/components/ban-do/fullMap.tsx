"use client";

import type { Map as LeafletMapType, Marker as LeafletMarker } from "leaflet";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Minus,
  Plus,
} from "lucide-react";

import PopupDetailModal from "./PopupDetailModal";

type HistoricalSite = {
  id: number;
  name: string;
  location: string;
  lat: number;
  lng: number;
  description: string;
  image?: string;
};

const historicalSites: HistoricalSite[] = [
  {
    id: 1,
    name: "Đền thờ Khúc Thừa Dụ",
    location: "Xã Khúc Thừa Dụ, thành phố Hải Phòng",
    lat: 20.866,
    lng: 106.316,
    image: "/images/khuc-thua-du.jpg",
    description:
      "Đền thờ Khúc Thừa Dụ là một địa điểm lịch sử và văn hóa quan trọng của Hải Phòng. Đền thờ được xây dựng vào thế kỷ 19, nằm trong khuôn viên của một ngôi đền lớn và được coi là một trong những biểu tượng của văn hóa Hải Phòng.",
  },
  {
    id: 2,
    name: "Đình Cúc Bồ",
    location: "Thôn Cúc Bồ, xã Khúc Thừa Dụ, thành phố Hải Phòng",
    lat: 20.862,
    lng: 106.312,
    image: "/images/cucbo.jpg",
    description:
      "Đình Cúc Bồ là một địa điểm lịch sử và văn hóa quan trọng của Hải Phòng. Đình Cúc Bồ được xây dựng vào thế kỷ 19, nằm trong khuôn viên của một ngôi đền lớn và được coi là một trong những biểu tượng của văn hóa Hải Phòng.",
  },
];

type FullMapProps = {
  center: [number, number];
  zoom: number;
};

export default function FullMap({ center, zoom }: FullMapProps) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMapType | null>(null);
  const markersRef = useRef<LeafletMarker[]>([]);
  const [selectedSite, setSelectedSite] = useState<HistoricalSite | null>(null);
  const [modalSite, setModalSite] = useState<HistoricalSite | null>(null);
  const openModalRef = useRef<(s: HistoricalSite) => void>(() => {});

  openModalRef.current = (s) => setModalSite(s);

  const goBack = useCallback(() => {
    router.push("/ban-do");
  }, [router]);

  const zoomIn = useCallback(() => {
    if (mapRef.current) mapRef.current.zoomIn();
  }, []);

  const zoomOut = useCallback(() => {
    if (mapRef.current) mapRef.current.zoomOut();
  }, []);

  const locateUser = useCallback(() => {
    if (!mapRef.current || !navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        mapRef.current!.setView(
          [pos.coords.latitude, pos.coords.longitude],
          16,
          { animate: true },
        );
      },
      () => alert("Không thể lấy vị trí của bạn"),
    );
  }, []);

  const focusOnSite = useCallback((site: HistoricalSite) => {
    setSelectedSite(site);
    if (!mapRef.current) return;
    mapRef.current.setView([site.lat, site.lng], 18, {
      animate: true,
      duration: 0.5,
    });
    setTimeout(() => {
      const m = markersRef.current.find(
        (mk) =>
          (mk as unknown as { siteData?: HistoricalSite }).siteData?.id ===
          site.id,
      );

      if (m) m.openPopup();
    }, 600);
  }, []);

  const scrollCarousel = useCallback((dir: number) => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 300 * dir, behavior: "smooth" });
    }
  }, []);

  // Chỉ khóa scroll; không set touch-action để Leaflet nhận kéo
  useEffect(() => {
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.body.setAttribute("data-full-map-open", "true");

    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
      document.body.removeAttribute("data-full-map-open");
    };
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    let cancelled = false;
    let popupPaneEl: HTMLElement | null = null;
    let onPopupPaneClick: ((e: MouseEvent) => void) | null = null;

    (async () => {
      const L = (await import("leaflet")).default;

      // @ts-expect-error – CSS import, bundler handles it
      await import("leaflet/dist/leaflet.css");
      if (cancelled || !containerRef.current) return;

      // Dọn map cũ (StrictMode/HMR/đổi center-zoom) để tránh trạng thái lỗi kéo
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      markersRef.current = [];

      const container = containerRef.current as HTMLElement & {
        _leaflet_id?: number;
      };

      if (container._leaflet_id != null) {
        // Leaflet gắn id lên DOM node; xóa để init lại an toàn
        delete (container as unknown as { _leaflet_id?: number })._leaflet_id;
      }

      const map = L.map(container, {
        center,
        zoom,
        zoomControl: false,
        minZoom: 10,
        maxZoom: 19,
        dragging: true,
      });

      mapRef.current = map;

      const satellite = L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
          attribution:
            '&copy; <a href="https://www.esri.com/">Esri</a>, Tiles &copy; Esri',
          maxZoom: 19,
        },
      );

      satellite.addTo(map);

      const base = typeof window !== "undefined" ? window.location.origin : "";
      const icon = L.icon({
        iconUrl: `${base}/images/map-pin.svg`,
        iconSize: [28, 36],
        iconAnchor: [14, 36],
        popupAnchor: [0, -36],
        className: "leaflet-custom-marker",
      });

      const markers: LeafletMarker[] = [];
      const baseUrl =
        typeof window !== "undefined" ? window.location.origin : "";

      historicalSites.forEach((site) => {
        const marker = L.marker([site.lat, site.lng], { icon }).addTo(map);
        const imgSrc = site.image?.startsWith("http")
          ? site.image
          : baseUrl + (site.image ?? "");
        const popupBody = site.image
          ? `<div class="popup-card popup-card-clickable" data-site-id="${site.id}" role="button" tabindex="0">
              <div class="popup-card-img" style="background-image:url('${imgSrc}')"></div>
              <div class="popup-card-body">
                <b class="popup-card-title">${site.name}</b>
                <span class="popup-card-location">📍 ${site.location}</span>
              </div>
            </div>`
          : `<div class="popup-card-clickable" data-site-id="${site.id}" role="button" tabindex="0" style="cursor:pointer;padding:4px 0"><b>${site.name}</b><br><span class="popup-card-location">${site.location}</span></div>`;

        marker.bindPopup(popupBody, {
          maxWidth: 280,
          minWidth: 280,
          closeButton: true,
          className: "leaflet-popup-custom-wrap",
        });
        (marker as unknown as { siteData: HistoricalSite }).siteData = site;
        markers.push(marker);
      });
      markersRef.current = markers;

      // Click popup → mở modal (lắng nghe trong popupPane để không ảnh hưởng kéo map)
      popupPaneEl = map.getPane("popupPane") as unknown as HTMLElement | null;
      if (popupPaneEl) {
        onPopupPaneClick = (e: MouseEvent) => {
          const target = e.target as HTMLElement;

          if (target.closest?.(".leaflet-popup-close-button")) return;
          const siteEl = target.closest?.(
            "[data-site-id]",
          ) as HTMLElement | null;

          if (!siteEl) return;
          const id = siteEl.getAttribute("data-site-id");
          const site = historicalSites.find((s) => s.id === Number(id));

          if (!site) return;
          e.preventDefault();
          e.stopPropagation();
          openModalRef.current?.(site);
        };
        popupPaneEl.addEventListener("click", onPopupPaneClick);
      }

      // Sau khi layout ổn định, invalidateSize để drag hoạt động đúng
      requestAnimationFrame(() => {
        if (cancelled || !mapRef.current) return;
        mapRef.current.invalidateSize();
      });
    })();

    return () => {
      cancelled = true;
      if (popupPaneEl && onPopupPaneClick) {
        popupPaneEl.removeEventListener("click", onPopupPaneClick);
      }
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      markersRef.current = [];
    };
  }, [center, zoom]);

  const fullscreenContent = (
    <div
      className="fixed inset-0 z-[9999] flex flex-col bg-white"
      style={{ width: "100vw", height: "100dvh" }}
    >
      {/* Map full màn hình - z-index thấp nhưng vẫn nhận pointer events */}
      <div
        ref={containerRef}
        className="absolute inset-0 w-full h-full"
        id="map-fullscreen"
      />

      {/* Thanh trên: cao cố định, pointer-events-none; chỉ nút mới bắt event */}
      <div
        className="pointer-events-none absolute left-0 right-0 top-0 z-[1000] flex h-14 flex-shrink-0 items-center justify-end bg-gradient-to-b from-black/50 to-transparent px-4"
        style={{ height: "3.5rem" }}
      >
        <div className="pointer-events-auto flex gap-2">
          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-md transition hover:bg-[#0D47A1] hover:text-white"
            title="Vị trí của tôi"
            type="button"
            onClick={locateUser}
          >
            <MapPin size={20} />
          </button>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-md transition hover:bg-[#0D47A1] hover:text-white"
            title="Phóng to"
            type="button"
            onClick={zoomIn}
          >
            <Plus size={20} />
          </button>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-md transition hover:bg-[#0D47A1] hover:text-white"
            title="Thu nhỏ"
            type="button"
            onClick={zoomOut}
          >
            <Minus size={20} />
          </button>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-md transition hover:bg-[#0D47A1] hover:text-white"
            title="Quay lại"
            type="button"
            onClick={goBack}
          >
            <ArrowLeft size={20} />
          </button>
        </div>
      </div>

      {/* Thanh dưới: cao cố định, pointer-events-none; chỉ nút + carousel bắt event */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-[1000] flex h-44 flex-shrink-0 items-center gap-2 bg-gradient-to-t from-black/70 to-transparent px-4 py-2"
        style={{ height: "11rem" }}
      >
        <button
          aria-label="Trước"
          className="pointer-events-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-[#0D47A1] hover:text-white"
          type="button"
          onClick={() => scrollCarousel(-1)}
        >
          <ChevronLeft size={20} />
        </button>
        <div
          ref={carouselRef}
          className="pointer-events-auto flex flex-1 gap-3 overflow-x-auto overflow-y-hidden px-2 py-2 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {historicalSites.map((site) => (
            <button
              key={site.id}
              className={`flex shrink-0 flex-col overflow-hidden rounded-xl bg-white shadow transition hover:-translate-y-1 hover:shadow-lg ${
                selectedSite?.id === site.id
                  ? "ring-1 ring-[#0D47A1] shadow-[#0D47A1]/30"
                  : ""
              }`}
              style={{ width: "180px" }}
              type="button"
              onClick={() => focusOnSite(site)}
            >
              {site.image ? (
                <div
                  className="h-[120px] w-full shrink-0 rounded-t-xl"
                  style={{
                    backgroundImage: `url(${site.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
              ) : null}
              <div className="flex items-center gap-2 p-3">
                <MapPin className="shrink-0 text-[#0D47A1]" size={14} />
                <span className="truncate text-left text-sm font-semibold text-gray-800">
                  {site.name}
                </span>
              </div>
            </button>
          ))}
        </div>
        <button
          aria-label="Sau"
          className="pointer-events-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-[#0D47A1] hover:text-white"
          type="button"
          onClick={() => scrollCarousel(1)}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {modalSite && (
        <PopupDetailModal
          site={{
            id: modalSite.id,
            name: modalSite.name,
            location: modalSite.location,
            description: modalSite.description,
            image: modalSite.image,
          }}
          onClose={() => setModalSite(null)}
          onViewDetail={() => {
            if (modalSite?.id) router.push(`/di-tich-lich-su/${modalSite.id}`);
            setModalSite(null);
          }}
          onViewOnMap={() => {
            if (modalSite && mapRef.current) {
              mapRef.current.setView([modalSite.lat, modalSite.lng], 18, {
                animate: true,
              });
            }
            setModalSite(null);
          }}
        />
      )}
    </div>
  );

  // Render trực tiếp trong cây DOM (không portal) để Leaflet nhận đủ sự kiện kéo
  return fullscreenContent;
}
