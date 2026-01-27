"use client";

import { useEffect, useRef } from "react";
import L, { Map as LeafletMapInstance, LayerGroup, Marker } from "leaflet";
import "leaflet/dist/leaflet.css";

type Site = {
  id: number;
  name: string;
  location: string;
  lat: number;
  lng: number;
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
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMapInstance | null>(null);
  const markersLayerRef = useRef<LayerGroup | null>(null);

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
        }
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

    const markerIcon = L.divIcon({
      className: "leaflet-custom-marker",
      html: '<div style="background:#0D47A1;width:24px;height:24px;border-radius:50%;border:3px solid white;box-shadow:0 2px 5px rgba(0,0,0,0.3);"></div>',
      iconSize: [24, 24],
      iconAnchor: [12, 12],
    });

    sites.forEach((site) => {
      const marker: Marker = L.marker([site.lat, site.lng], { icon: markerIcon });
      marker.bindPopup(
        `<b>${site.name}</b><br><span style="font-size:12px">${site.location}</span>`
      );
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
      ref={containerRef}
      className="w-full h-[400px] rounded-[15px] overflow-hidden z-0"
      style={{ minHeight: "400px" }}
    />
  );
}
