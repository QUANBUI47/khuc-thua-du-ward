"use client";
import { Hospital, BookOpen, Car, Trees, House, Calendar } from "lucide-react";

export default function Project() {
  const projects = [
    {
      id: 1,
      name: "Tuyến đường trục xã Khúc Thừa Dụ",
      description:
        "Dự án xây dựng và nâng cấp tuyến đường trục chính của xã Khúc Thừa Dụ, kết nối khu trung tâm hành chính với các khu dân cư và vùng sản xuất, góp phần cải thiện giao thông và thúc đẩy phát triển kinh tế địa phương.",
      status: "Đang thi công",
      startDate: "2025",
      icon: <Car />,
    },
    {
      id: 2,
      name: "Nâng cấp hệ thống giao thông nội xã",
      description:
        "Dự án cải tạo, mở rộng các tuyến đường liên thôn, liên xóm trên địa bàn xã Khúc Thừa Dụ, kết hợp nâng cấp hệ thống thoát nước và chiếu sáng công cộng, nâng cao chất lượng đời sống người dân.",
      status: "Đang triển khai",
      startDate: "2025",
      icon: <Car />,
    },
    {
      id: 3,
      name: "Công trình giáo dục",
      description:
        "Đầu tư xây dựng và nâng cấp các cơ sở giáo dục như trường mầm non, tiểu học và trung học cơ sở, đáp ứng nhu cầu học tập ngày càng tăng của con em trên địa bàn xã Khúc Thừa Dụ.",
      status: "Đang thi công",
      startDate: "2025",
      icon: <BookOpen />,
    },
    {
      id: 4,
      name: "Công trình y tế – chăm sóc sức khỏe",
      description:
        "Dự án nâng cấp trạm y tế xã và các công trình phục vụ chăm sóc sức khỏe ban đầu, góp phần nâng cao chất lượng khám chữa bệnh và bảo vệ sức khỏe nhân dân.",
      status: "Đang thi công",
      startDate: "2025",
      icon: <Hospital />,
    },
    {
      id: 5,
      name: "Nhà văn hóa và thiết chế cộng đồng",
      description:
        "Xây dựng và hoàn thiện hệ thống nhà văn hóa, sân sinh hoạt cộng đồng tại các thôn, tạo không gian sinh hoạt văn hóa, thể thao và tăng cường gắn kết cộng đồng dân cư.",
      status: "Hoàn thành một phần",
      startDate: "2024 – 2025",
      icon: <House />,
    },
    {
      id: 6,
      name: "Dự án bảo vệ môi trường và cảnh quan",
      description:
        "Triển khai các dự án thu gom rác thải, cải tạo môi trường, trồng cây xanh và chỉnh trang cảnh quan nông thôn, hướng tới xây dựng xã Khúc Thừa Dụ xanh – sạch – đẹp và phát triển bền vững.",
      status: "Đang triển khai",
      startDate: "2025",
      icon: <Trees />,
    },
  ];

  return (
    <div className="w-full py-[80px] max-w-[1200px] bg-white flex items-center justify-center">
      <div className="flex flex-wrap gap-[30px] items-stretch">
        {projects.map((project) => (
          <div
            key={project.id}
            className="site-carousel-item project-card p-[30px] rounded-[15px] flex flex-col gap-[30px] max-w-[374px]"
          >
            <div className="flex items-center justify-center shrink-0">
              <div className="flex items-center justify-center w-[80px] h-[80px] rounded-full bg-[#0D47A1] text-white">
                {project.icon}
              </div>
            </div>
            <div className="flex flex-col gap-[20px] items-center justify-center flex-1 min-h-0">
              <div className="text-[24px] font-semibold text-center text-[#0D47A1]">
                {project.name}
              </div>
              <div className="text-[16px] text-center text-[#495057]">
                {project.description}
              </div>
            </div>
            <div className="text-[14px] text-center font-semibold text-[#495057]">
              {project.status}
            </div>
            <div className="text-[14px] text-center flex items-center justify-center gap-[10px] text-[#495057]">
              <Calendar size={14} />
              Khởi công: {project.startDate}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
