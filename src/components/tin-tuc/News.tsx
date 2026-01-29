"use client";
import { Calendar, Newspaper } from "lucide-react";

export default function News() {
  const newsList = [
    {
      id: 1,
      title: "Công bố thành lập xã Khúc Thừa Dụ",
      summary:
        "Thực hiện Nghị quyết của Ủy ban Thường vụ Quốc hội về sắp xếp đơn vị hành chính cấp xã năm 2025, xã Khúc Thừa Dụ chính thức được thành lập trên cơ sở sáp nhập các xã Bình Xuyên, Kiến Phúc và Hồng Phong.",
      date: "Tháng 6/2025",
    },
    {
      id: 2,
      title: "Ổn định tổ chức bộ máy hành chính sau sáp nhập",
      summary:
        "UBND xã Khúc Thừa Dụ tập trung kiện toàn tổ chức bộ máy, bố trí cán bộ, công chức và triển khai các nhiệm vụ trọng tâm nhằm đảm bảo hoạt động hành chính thông suốt, phục vụ tốt nhu cầu của nhân dân.",
      date: "Tháng 7/2025",
    },
    {
      id: 3,
      title: "Triển khai các nhiệm vụ phát triển kinh tế – xã hội",
      summary:
        "Xã Khúc Thừa Dụ triển khai kế hoạch phát triển kinh tế – xã hội giai đoạn mới, chú trọng nâng cao đời sống nhân dân, phát triển hạ tầng nông thôn và giữ vững an ninh trật tự trên địa bàn.",
      date: "Tháng 8/2025",
    },
    {
      id: 4,
      title: "Tăng cường công tác bảo vệ môi trường",
      summary:
        "Chính quyền và nhân dân xã Khúc Thừa Dụ tích cực triển khai các hoạt động thu gom rác thải, chỉnh trang đường làng ngõ xóm, trồng cây xanh, góp phần xây dựng môi trường nông thôn xanh – sạch – đẹp.",
      date: "Tháng 9/2025",
    },
    {
      id: 5,
      title: "Đẩy mạnh xây dựng đời sống văn hóa ở khu dân cư",
      summary:
        "Phong trào xây dựng đời sống văn hóa ở khu dân cư tiếp tục được xã Khúc Thừa Dụ đẩy mạnh, gắn với việc gìn giữ phong tục, tập quán truyền thống và phát huy tinh thần đoàn kết cộng đồng.",
      date: "Tháng 10/2025",
    },
    {
      id: 6,
      title: "Chuẩn bị các hoạt động chào mừng ngày hội đại đoàn kết",
      summary:
        "Xã Khúc Thừa Dụ tích cực chuẩn bị các hoạt động văn hóa, thể thao chào mừng Ngày hội Đại đoàn kết toàn dân tộc, tạo không khí phấn khởi, tăng cường sự gắn bó trong cộng đồng dân cư.",
      date: "Tháng 11/2025",
    },
  ];

  return (
    <div className="w-full py-[80px] bg-white flex items-center justify-center">
      <div className="w-full max-w-[1200px] flex flex-wrap gap-[30px] items-stretch">
        {newsList.map((news) => (
          <div
            key={news.id}
            className="site-carousel-item flex flex-col gap-[30px] px-[30px] py-[40px] rounded-[15px] border border-gray-300 max-w-[374px]"
          >
            <div className="flex items-center justify-center w-full shrink-0">
              <div className="flex items-center justify-center w-[80px] h-[80px] rounded-full bg-[#0D47A1] text-white">
                <Newspaper />
              </div>
            </div>
            <div className="flex flex-col gap-[20px] items-center justify-center flex-1 min-h-0">
              <div className="text-[24px] font-semibold text-center text-[#0D47A1]">
                {news.title}
              </div>
              <div className="text-[16px] text-center text-[#495057]">
                {news.summary}
              </div>
            </div>
            <div className="text-[14px] text-center flex items-center justify-center gap-[10px] text-[#495057]">
              <Calendar size={14} />
              {news.date}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
