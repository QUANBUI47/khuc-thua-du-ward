import { notFound } from "next/navigation";
import HistoricalSitesDetail from "@/components/ban-do/historicalSitesDetail";

const historicalSites: Array<{
  id: number;
  name: string;
  description: string;
  location: string;
  lat: number;
  lng: number;
  image: string;
}> = [
    {
      id: 1,
      name: "Đền thờ Khúc Thừa Dụ",
      description:
        "Đền thờ Khúc Thừa Dụ là công trình tín ngưỡng tưởng niệm vị anh hùng dân tộc Khúc Thừa Dụ – người đặt nền móng cho nền tự chủ của dân tộc Việt Nam đầu thế kỷ X. Đền là nơi nhân dân địa phương thể hiện lòng tri ân, đồng thời giáo dục truyền thống lịch sử và tinh thần yêu nước cho các thế hệ.",
      location: "Xã Khúc Thừa Dụ, thành phố Hải Phòng",
      lat: 20.866,
      lng: 106.316,
      image: "/images/khuc-thua-du.jpg",
    },
    {
      id: 2,
      name: "Đình Cúc Bồ",
      description:
        "Đình Cúc Bồ là công trình kiến trúc truyền thống của làng Cúc Bồ, gắn liền với đời sống văn hóa – tinh thần của cộng đồng dân cư. Đình là nơi thờ thành hoàng làng, đồng thời là trung tâm sinh hoạt văn hóa, tổ chức các nghi lễ, lễ hội và hội họp của nhân dân địa phương.",
      location: "Thôn Cúc Bồ, xã Khúc Thừa Dụ, thành phố Hải Phòng",
      lat: 20.862,
      lng: 106.312,
      image: "/images/cucbo.jpg",
    },
  ];

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function DiTichDetailPage(props: PageProps) {
  const params = await props.params;
  const id = parseInt(params.id ?? "", 10);
  const site = historicalSites.find((s) => s.id === id);
  if (!site || !Number.isFinite(id)) notFound();

  return <HistoricalSitesDetail site={site} />;
}
