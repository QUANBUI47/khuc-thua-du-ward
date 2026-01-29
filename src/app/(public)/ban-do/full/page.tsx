import FullMapClient from "@/components/ban-do/FullMapClient";

type FullMapPageProps = {
  searchParams?: Promise<{ lat?: string; lng?: string; zoom?: string }>;
};

export default async function FullMapPage(props: FullMapPageProps) {
  const searchParams = (await (props.searchParams ?? Promise.resolve({}))) as {
    lat?: string;
    lng?: string;
    zoom?: string;
  };

  const lat = parseFloat(searchParams.lat ?? "20.864");
  const lng = parseFloat(searchParams.lng ?? "106.314");
  const zoom = parseInt(searchParams.zoom ?? "13", 10);

  const center: [number, number] = [
    Number.isFinite(lat) ? lat : 20.864,
    Number.isFinite(lng) ? lng : 106.314,
  ];
  const safeZoom = Number.isFinite(zoom)
    ? Math.min(19, Math.max(10, zoom))
    : 13;

  return <FullMapClient center={center} zoom={safeZoom} />;
}
