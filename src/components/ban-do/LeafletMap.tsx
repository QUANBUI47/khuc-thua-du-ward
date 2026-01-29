"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Fullscreen } from "lucide-react";
import L, { Map as LeafletMapInstance, LayerGroup, Marker } from "leaflet";
import "leaflet/dist/leaflet.css";

type Site = {
  id: number;
  name: string;
  location: string;
  lat: number;
  lng: number;
  image?: string;
};

type LeafletMapProps = {
  center?: [number, number];
  zoom?: number;
  sites: Site[];
};

export default function LeafletMap({
  center = [20.864, 106.314],
  zoom = 13,
  sites,
}: LeafletMapProps) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMapInstance | null>(null);
  const markersLayerRef = useRef<LayerGroup | null>(null);

  const handleFullscreen = () => {
    if (mapRef.current) {
      const c = mapRef.current.getCenter();
      const z = mapRef.current.getZoom();

      router.push(`/ban-do/full?lat=${c.lat}&lng=${c.lng}&zoom=${z}`);
    } else {
      router.push("/ban-do/full");
    }
  };

  // (Optional) có thể cấu hình lại icon mặc định giống dự án Vue
  // L.Icon.Default.mergeOptions({
  //   iconRetinaUrl: "/images/marker-icon-2x.png",
  //   iconUrl: "/images/marker-icon.png",
  //   shadowUrl: "/images/marker-shadow.png",
  // });

  useEffect(() => {
    if (!containerRef.current) return;

    // Khởi tạo map chỉ 1 lần, tránh lỗi "Map container is already initialized"
    if (!mapRef.current) {
      mapRef.current = L.map(containerRef.current, {
        center,
        zoom,
        zoomControl: true,
        minZoom: 10,
        maxZoom: 19,
      });

      // Layer nền vệ tinh giống dự án Ngọc Hồi Ward
      const satelliteLayer = L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
          attribution:
            '&copy; <a href="https://www.esri.com/">Esri</a>, Tiles &copy; Esri',
          maxZoom: 19,
        },
      );

      satelliteLayer.addTo(mapRef.current);
    } else {
      // Nếu map đã tồn tại (ví dụ khi props đổi), chỉ cập nhật view
      mapRef.current.setView(center, zoom);
    }

    // Quản lý markers qua LayerGroup để dễ clear / redraw
    if (markersLayerRef.current) {
      markersLayerRef.current.clearLayers();
    } else {
      markersLayerRef.current = L.layerGroup().addTo(mapRef.current!);
    }

    const markerIcon = L.icon({
      iconUrl: "/images/map-pin.svg",
      iconSize: [28, 36],
      iconAnchor: [14, 36],
      popupAnchor: [0, -36],
      className: "leaflet-custom-marker",
    });

    const baseUrl = typeof window !== "undefined" ? window.location.origin : "";

    sites.forEach((site) => {
      const marker: Marker = L.marker([site.lat, site.lng], {
        icon: markerIcon,
      });
      const imgSrc = site.image?.startsWith("http")
        ? site.image
        : baseUrl + (site.image ?? "");
      const popupBody = site.image
        ? `<div class="popup-card">
            <div class="popup-card-img" style="background-image:url('${imgSrc}')"></div>
            <div class="popup-card-body">
              <b class="popup-card-title">${site.name}</b>
              <span class="popup-card-location">📍 ${site.location}</span>
            </div>
          </div>`
        : `<b>${site.name}</b><br><span style="font-size:12px">${site.location}</span>`;

      marker.bindPopup(popupBody, {
        maxWidth: 280,
        minWidth: 280,
        closeButton: true,
        className: "leaflet-popup-custom-wrap",
      });
      markersLayerRef.current!.addLayer(marker);
    });

    return () => {
      // Dọn map khi component bị unmount (không phải mỗi lần StrictMode double-run)
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      markersLayerRef.current = null;
    };
  }, [center, zoom, sites]);

  return (
    <div
      className="relative w-full rounded-[15px]"
      style={{ height: "600px", minHeight: "600px" }}
    >
      <div
        ref={containerRef}
        className="w-full h-full rounded-[15px] overflow-hidden z-0"
        style={{ minHeight: "600px" }}
      />
      <button
        aria-label="Mở bản đồ toàn màn hình"
        className="absolute top-3 right-3 z-[1000] flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white/90 shadow-md transition hover:bg-white hover:shadow-lg"
        type="button"
        onClick={handleFullscreen}
      >
        <Fullscreen className="text-gray-700" size={24} />
      </button>
    </div>
  );
}
