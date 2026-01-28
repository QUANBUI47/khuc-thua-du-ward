"use client";

import dynamic from "next/dynamic";

const FullMap = dynamic(() => import("./fullMap"), { ssr: false });

type FullMapClientProps = {
  center: [number, number];
  zoom: number;
};

export default function FullMapClient({ center, zoom }: FullMapClientProps) {
  return <FullMap center={center} zoom={zoom} />;
}
