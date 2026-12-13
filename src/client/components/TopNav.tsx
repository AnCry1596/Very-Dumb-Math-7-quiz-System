import React from "react";
import { BookOpen, ClipboardCheck, Lock, ShieldCheck } from "lucide-react";

export type AppRoute = "home" | "theory" | "admin";

interface TopNavProps {
  route: AppRoute;
  onNavigate: (path: string) => void;
  inActiveQuiz?: boolean;
  lockTheoryNav?: boolean;
}

export const TopNav: React.FC<TopNavProps> = ({
  route,
  onNavigate,
  inActiveQuiz = false,
  lockTheoryNav = false
}) => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    if (inActiveQuiz && path !== "/") {
      const ok = window.confirm(
        "Con đang làm bài thi dở. Rời trang lúc này có thể làm gián đoạn đồng hồ bấm giờ. Con có chắc muốn chuyển trang không?"
      );
      if (!ok) return;
    }
    onNavigate(path);
  };

  return (
    <header className="topbar">
      <div className="container topbar__inner">
        <a
          href="/"
          className="brand"
          onClick={(e) => handleNavClick(e, "/")}
          aria-label="Toán 7 - Trang chủ luyện đề"
        >
          <svg
            className="brand__mark"
            width="28"
            height="28"
            viewBox="0 0 28 28"
            aria-hidden="true"
          >
            <rect
              x="2"
              y="2"
              width="24"
              height="24"
              rx="7"
              fill="var(--color-accent)"
            />
            <polygon
              points="14,7 7.5,20 20.5,20"
              fill="none"
              stroke="var(--color-accent-ink)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
          <span className="brand__name">Toán 7</span>
          <span className="brand__edition">GDPT 2018</span>
        </a>

        <nav className="topnav" aria-label="Điều hướng chính">
          <a
            href="/"
            className={`topnav__link ${route === "home" ? "is-active" : ""}`}
            aria-current={route === "home" ? "page" : undefined}
            onClick={(e) => handleNavClick(e, "/")}
          >
            <ClipboardCheck size={16} strokeWidth={2} aria-hidden="true" />
            <span>Làm đề</span>
          </a>
          {lockTheoryNav ? (
            <span
              className="topnav__locked"
              title="Nhắc lý thuyết đang tắt trong khi làm bài"
            >
              <Lock size={14} strokeWidth={2} aria-hidden="true" />
              <span>Đã khóa lý thuyết</span>
            </span>
          ) : (
            <a
              href="/ly-thuyet"
              className={`topnav__link ${route === "theory" ? "is-active" : ""}`}
              aria-current={route === "theory" ? "page" : undefined}
              onClick={(e) => handleNavClick(e, "/ly-thuyet")}
            >
              <BookOpen size={16} strokeWidth={2} aria-hidden="true" />
              <span>Nhắc lý thuyết</span>
            </a>
          )}
          <a
            href="/admin"
            className={`topnav__link ${route === "admin" ? "is-active" : ""}`}
            aria-current={route === "admin" ? "page" : undefined}
            onClick={(e) => handleNavClick(e, "/admin")}
          >
            <ShieldCheck size={16} strokeWidth={2} aria-hidden="true" />
            <span>Quản trị</span>
          </a>
        </nav>
      </div>
    </header>
  );
};
