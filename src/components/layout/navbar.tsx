"use client";

import {
  Navbar as HeroUINavbar,
  NavbarContent,
  NavbarBrand,
  NavbarItem,
  NavbarMenu,
  NavbarMenuToggle,
  NavbarMenuItem,
} from "@heroui/navbar";
import { Link } from "@heroui/link";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { link as linkStyles } from "@heroui/theme";
import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { useState, useEffect } from "react";
import clsx from "clsx";
import { Search, LogIn } from "lucide-react";

import { ROUTES } from "@/constants/routes";

const navItems = [
  { label: "Trang chủ", href: ROUTES.HOME },
  { label: "Giới thiệu", href: ROUTES.ABOUT },
  { label: "Dự án & Công trình", href: ROUTES.DU_AN_CONG_TRINH },
  { label: "Tin tức", href: ROUTES.TIN_TUC },
  { label: "BẢN ĐỒ", href: ROUTES.BAN_DO },
];

export const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [logoError, setLogoError] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // TODO: Implement search functionality
      router.push(`/tim-kiem?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <HeroUINavbar
      maxWidth="xl"
      position="static"
      isBlurred={false}
      height={90}
      className={clsx(
        "transition-all duration-300 fixed top-0 left-0 right-0 z-50",
        isScrolled
          ? "bg-gradient-to-r from-primary via-primary-dark to-primary"
          : "bg-transparent"
      )}
    >
      <NavbarContent className="basis-1/5 sm:basis-full" justify="start">
        <NavbarBrand as="li" className="gap-3 max-w-fit">
          <NextLink
            className="flex justify-start items-center gap-3"
            href={ROUTES.HOME}
          >
            <div className="w-14 h-14 flex items-center justify-center rounded-full overflow-hidden flex-shrink-0">
              {logoError ? (
                <div className="text-white text-xs font-bold text-center">
                  QH
                </div>
              ) : (
                <Image
                  src="/images/quoc-huy.png"
                  alt="Quốc huy Việt Nam"
                  width={64}
                  height={64}
                  className="object-contain"
                  onError={() => setLogoError(true)}
                  unoptimized
                />
              )}
            </div>
            <p
              className={clsx(
                "font-bold text-base text-white hidden sm:block transition-colors"
              )}
            >
              KHÚC THỪA DỤ
            </p>
          </NextLink>
        </NavbarBrand>
        <ul className="hidden lg:flex gap-3 justify-start ml-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <NavbarItem key={item.href}>
                <NextLink
                  className={clsx(
                    linkStyles({ color: "foreground" }),
                    "px-3 py-2 rounded-md text-base font-medium transition-all duration-200 text-white/90",
                    isActive
                      ? isScrolled
                        ? "text-accent bg-accent/30 font-bold shadow-sm"
                        : "text-white bg-white/15 font-bold shadow-sm"
                      : isScrolled
                        ? "text-white/80 hover:text-white hover:bg-white/15"
                        : "text-white/80 hover:text-white hover:bg-white/15"
                  )}
                  color="foreground"
                  href={item.href}
                >
                  {item.label}
                </NextLink>
              </NavbarItem>
            );
          })}
        </ul>
      </NavbarContent>

      <NavbarContent
        className="hidden md:flex basis-1/5 sm:basis-full"
        justify="end"
      >
        <NavbarItem className="hidden lg:flex">
          <form onSubmit={handleSearch} className="flex items-center gap-2">
            <Input
              classNames={{
                base: "max-w-full sm:max-w-[12rem] h-11",
                mainWrapper: "h-full",
                input: clsx(
                  "text-base",
                  isScrolled ? "text-white placeholder:text-white/70" : ""
                ),
                inputWrapper: clsx(
                  "h-full font-normal transition-colors",
                  isScrolled
                    ? "bg-white/20 border-white/30 text-white"
                    : "bg-default-100 dark:bg-default-50 text-default-500"
                ),
              }}
              placeholder="Tìm kiếm..."
              size="md"
              startContent={
                <Search
                  size={20}
                  className={clsx(
                    isScrolled ? "text-white/70" : "text-default-400"
                  )}
                />
              }
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
        </NavbarItem>
        <NavbarItem>
          <Button
            as={NextLink}
            href={ROUTES.LOGIN}
            variant="solid"
            size="md"
            aria-label="Đăng nhập"
            className={clsx(
              "font-medium text-base transition-all duration-200 border-0",
              isScrolled
                ? "bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm"
                : "bg-primary text-white hover:bg-primary-dark shadow-md hover:shadow-lg"
            )}
            startContent={<LogIn size={18} />}
          >
            Đăng nhập
          </Button>
        </NavbarItem>
      </NavbarContent>

      <NavbarContent className="md:hidden basis-1 pl-4" justify="end">
        <NavbarItem>
          <Button
            as={NextLink}
            href={ROUTES.LOGIN}
            variant="solid"
            size="md"
            aria-label="Đăng nhập"
            className={clsx(
              "font-medium text-base transition-all duration-200 border-0",
              isScrolled
                ? "bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm"
                : "bg-primary text-white hover:bg-primary-dark shadow-md hover:shadow-lg"
            )}
            startContent={<LogIn size={18} />}
          >
            Đăng nhập
          </Button>
        </NavbarItem>
        <NavbarMenuToggle
          className={clsx(isScrolled && "text-white [&>span]:bg-white")}
        />
      </NavbarContent>

      <NavbarMenu>
        <div className="mx-4 mt-2 flex flex-col gap-2">
          {/* Search in mobile menu */}
          <NavbarMenuItem className="mb-2">
            <form onSubmit={handleSearch} className="w-full">
              <Input
                classNames={{
                  base: "w-full",
                  mainWrapper: "h-full",
                  input: "text-base",
                  inputWrapper:
                    "h-full font-normal text-default-500 bg-default-100 dark:bg-default-50",
                }}
                placeholder="Tìm kiếm..."
                size="md"
                startContent={<Search size={20} className="text-default-400" />}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>
          </NavbarMenuItem>
          {navItems.map((item, index) => {
            const isActive = pathname === item.href;
            return (
              <NavbarMenuItem key={`${item.href}-${index}`}>
                <Link
                  as={NextLink}
                  href={item.href}
                  color={isActive ? "primary" : "foreground"}
                  className={clsx("w-full", isActive && "font-bold")}
                  size="lg"
                >
                  {item.label}
                </Link>
              </NavbarMenuItem>
            );
          })}
        </div>
      </NavbarMenu>
    </HeroUINavbar>
  );
};
