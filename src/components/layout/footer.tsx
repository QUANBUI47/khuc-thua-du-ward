"use client";

import Link from "next/link";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { ROUTES } from "@/constants/routes";
import { Mail } from "lucide-react";

const quickLinks = [
  { label: "Trang chủ", href: ROUTES.HOME },
  { label: "Giới thiệu", href: ROUTES.ABOUT },
  { label: "Di tích lịch sử", href: ROUTES.DI_TICH_LICH_SU },
  { label: "Dự án & Công trình", href: ROUTES.DU_AN_CONG_TRINH },
  { label: "Tin tức", href: ROUTES.TIN_TUC },
  { label: "Bản đồ", href: ROUTES.BAN_DO },
];

export const Footer = () => {
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement subscribe functionality
    console.log("Subscribe");
  };

  return (
    <footer className="bg-gradient-to-r from-primary via-primary-dark to-primary text-white">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {/* Cột 1: Thông tin liên hệ */}
          <div>
            <h3 className="text-xl font-bold mb-4 pb-2 border-b-2 border-accent">
              Thông tin liên hệ
            </h3>
            <div className="space-y-2 text-base">
              <p className="font-semibold">UBND Xã Khúc Thừa Dụ</p>
              <p>Địa chỉ: Xã Khúc Thừa Dụ, thành phố Hải Phòng</p>
              <p>Số điện thoại: 024.3868.xxxx</p>
              <p>Email: khucthuadu@hainphong.gov.vn</p>
              <p>Website: khucthuadu.hainphong.gov.vn</p>
            </div>
          </div>

          {/* Cột 2: Liên kết nhanh */}
          <div>
            <h3 className="text-xl font-bold mb-4 pb-2 border-b-2 border-accent">
              Liên kết nhanh
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-base hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cột 3: Đăng ký nhận thông tin */}
          <div>
            <h3 className="text-xl font-bold mb-4 pb-2 border-b-2 border-accent">
              Đăng ký nhận thông tin
            </h3>
            <p className="text-base mb-4">
              Nếu quan tâm hay cần tư vấn thông tin liên quan, Quý khách vui
              lòng điền nội dung theo form trên chúng tôi sẽ trả lời trong thời
              gian sớm nhất.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <Input
                type="email"
                placeholder="Nhập email của bạn"
                classNames={{
                  inputWrapper: "bg-white/10 border-white/20",
                  input: "text-white placeholder:text-white/70",
                }}
                required
              />
              <Button
                type="submit"
                variant="solid"
                className="w-full font-medium bg-accent hover:bg-accent-dark text-white"
                startContent={<Mail size={16} />}
              >
                Đăng ký
              </Button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-white/20 text-center text-base">
          <p>© 2024 UBND Phường Khúc Thừa Dụ. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
