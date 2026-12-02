import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Box,
  Compass,
  MapPin,
  Menu,
  Utensils,
  X,
} from 'lucide-react';
import {
  DISHES,
  DishId,
  DishItem,
  HERO_IMAGE_URL,
  LANDMARKS,
  LandmarkId,
  LandmarkItem,
} from './data/hanoiData';
import { HeritageIllustration } from './components/SvgIllustrations';
import { DetailModal } from './components/DetailModal';
import { QuizSection } from './components/QuizSection';

export default function App() {
  const [selectedLandmarkFilter, setSelectedLandmarkFilter] = useState<'all' | LandmarkId>('all');
  const [selectedDishFilter, setSelectedDishFilter] = useState<
    'all' | 'morning' | 'main' | 'snack'
  >('all');
  const [activeLandmark, setActiveLandmark] = useState<LandmarkItem | null>(null);
  const [activeDish, setActiveDish] = useState<DishItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredLandmarks = useMemo(() => {
    if (selectedLandmarkFilter === 'all') return LANDMARKS;
    return LANDMARKS.filter((item) => item.id === selectedLandmarkFilter);
  }, [selectedLandmarkFilter]);

  const filteredDishes = useMemo(() => {
    if (selectedDishFilter === 'all') return DISHES;
    return DISHES.filter((item) => item.category === selectedDishFilter);
  }, [selectedDishFilter]);

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleQuickSelectPlace = (id: LandmarkId) => {
    setSelectedLandmarkFilter(id);
    scrollToSection('kham-pha');
  };

  const handleOpenDishById = (dishId: DishId) => {
    const found = DISHES.find((d) => d.id === dishId) || null;
    setActiveLandmark(null);
    setActiveDish(found);
  };

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1C1917]">
      {/* Top Bar Contract: 1 row, 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 border-b border-[#E6DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#9E2A2B] whitespace-nowrap shrink-0"
          >
            Thăng Long Ký
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#44403C]"
            aria-label="Điều hướng chính"
          >
            <button
              type="button"
              onClick={() => handleQuickSelectPlace('hoan-kiem')}
              className="hover:text-[#9E2A2B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Hồ Hoàn Kiếm
            </button>
            <button
              type="button"
              onClick={() => handleQuickSelectPlace('van-mieu')}
              className="hover:text-[#9E2A2B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Văn Miếu
            </button>
            <button
              type="button"
              onClick={() => handleQuickSelectPlace('hoang-thanh')}
              className="hover:text-[#9E2A2B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Hoàng Thành
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('am-thuc')}
              className="hover:text-[#9E2A2B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Ẩm thực
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('quiz')}
              className="hover:text-[#9E2A2B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Trò chơi đố vui
            </button>
          </nav>

          {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('kham-pha')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#9E2A2B] text-white text-xs font-medium hover:bg-[#822021] transition-colors whitespace-nowrap shrink-0"
            >
              Bắt đầu hành trình
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg border border-[#DFD5C3] text-[#1C1917] hover:bg-[#EFE8DA] transition-colors"
              aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E6DFD3] bg-[#FAF7F2] px-4 py-4 space-y-2">
            <button
              type="button"
              onClick={() => handleQuickSelectPlace('hoan-kiem')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1C1917] hover:bg-[#EFE8DA]"
            >
              Hồ Hoàn Kiếm &amp; Phố Cổ
            </button>
            <button
              type="button"
              onClick={() => handleQuickSelectPlace('van-mieu')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1C1917] hover:bg-[#EFE8DA]"
            >
              Văn Miếu - Quốc Tử Giám
            </button>
            <button
              type="button"
              onClick={() => handleQuickSelectPlace('hoang-thanh')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1C1917] hover:bg-[#EFE8DA]"
            >
              Hoàng Thành Thăng Long
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('am-thuc')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1C1917] hover:bg-[#EFE8DA]"
            >
              Góc Ẩm thực đặc sắc
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('quiz')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1C1917] hover:bg-[#EFE8DA]"
            >
              Trò chơi đố vui Thổ địa
            </button>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('kham-pha')}
                className="w-full px-4 py-2.5 rounded-lg bg-[#9E2A2B] text-white text-sm font-medium"
              >
                Bắt đầu hành trình
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-10">
          <div className="relative rounded-2xl overflow-hidden border border-[#DFD5C3] bg-[#292524] min-h-[430px] sm:min-h-[520px] flex items-end">
            {!failedImages['hero'] ? (
              <img
                src={HERO_IMAGE_URL}
                alt="Hồ Hoàn Kiếm và Tháp Rùa Hà Nội lúc bình minh"
                referrerPolicy="no-referrer"
                onError={() => markImageFailed('hero')}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-[#3B261D] via-[#5C3A28] to-[#1C1917]" />
            )}

            {/* Measured contrast scrim >= 4.5:1 */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#14110F]/92 via-[#14110F]/48 to-[#14110F]/15"
              aria-hidden="true"
            />

            <div className="relative z-10 w-full p-6 sm:p-10 lg:p-12 max-w-3xl space-y-5">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#FDE68A]">
                Cẩm nang Văn hóa, Du lịch &amp; Ẩm thực Thủ đô
              </p>

              <h1
                className="font-serif font-semibold text-white leading-[1.12] tracking-tight"
                style={{
                  fontSize: 'clamp(2.15rem, 4.4vw, 3.6rem)',
                  textWrap: 'balance',
                }}
              >
                Hà Nội — Ngàn năm văn hiến trong từng góc phố và hương vị
              </h1>

              <p className="text-sm sm:text-base text-[#EAE3D5] leading-relaxed max-w-2xl">
                Hành trình tương tác dành cho học sinh và du khách: khám phá các di tích lịch sử qua mô hình 3D sống động, tìm hiểu tinh hoa ẩm thực Tràng An và thử tài kiến thức cùng trò chơi Thổ địa.
              </p>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection('kham-pha')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#9E2A2B] text-white text-sm sm:text-base font-medium hover:bg-[#822021] transition-colors shadow-sm whitespace-nowrap"
                >
                  <span>Bắt đầu hành trình</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* 4-column institutional overview strip below hero */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-6 pt-6 border-t border-[#E6DFD3]">
            <div className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-medium text-[#9E2A2B] tabular-nums">
                1010
              </p>
              <p className="text-xs sm:text-sm text-[#57534E]">
                Năm Lý Thái Tổ định đô Thăng Long
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-medium text-[#9E2A2B] tabular-nums">
                36
              </p>
              <p className="text-xs sm:text-sm text-[#57534E]">
                Phố phường nghề truyền thống cổ kính
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-medium text-[#9E2A2B] tabular-nums">
                06
              </p>
              <p className="text-xs sm:text-sm text-[#57534E]">
                Địa danh lịch sử kèm mô hình 3D xoay 360°
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-medium text-[#9E2A2B] tabular-nums">
                06
              </p>
              <p className="text-xs sm:text-sm text-[#57534E]">
                Món đặc sản kèm công thức &amp; địa chỉ ngon
              </p>
            </div>
          </div>
        </section>

        {/* Khu vực Khám phá (Tương tác chính) */}
        <section id="kham-pha" className="py-14 sm:py-18 border-t border-[#E6DFD3]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-medium tracking-wide text-[#9E2A2B]">
                  Khu vực Khám phá Địa danh
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
                  Những dấu ấn di sản của Thủ đô
                </h2>
                <p className="text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
                  Chọn từng địa điểm dưới đây để lọc nhanh nội dung. Bấm “Xem chi tiết” để mở góc nhìn 3D tương tác, câu chuyện lịch sử và mẹo tham quan hữu ích.
                </p>
              </div>
              <p className="text-xs font-mono tabular-nums text-[#78716C] shrink-0">
                Đang hiển thị {filteredLandmarks.length} / {LANDMARKS.length} địa danh
              </p>
            </div>

            {/* Interactive Filter Tabs (No page reload) */}
            <div
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#EFE8DA] border border-[#DFD5C3]"
              role="tablist"
              aria-label="Lọc theo địa điểm Hà Nội"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedLandmarkFilter === 'all'}
                onClick={() => setSelectedLandmarkFilter('all')}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedLandmarkFilter === 'all'
                    ? 'bg-[#FAF7F2] text-[#9E2A2B] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                Tất cả địa danh
              </button>
              {LANDMARKS.map((place) => (
                <button
                  key={place.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedLandmarkFilter === place.id}
                  onClick={() => setSelectedLandmarkFilter(place.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selectedLandmarkFilter === place.id
                      ? 'bg-[#FAF7F2] text-[#9E2A2B] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {place.shortLabel}
                </button>
              ))}
            </div>

            {/* Landmark Cards Grid */}
            <div
              className={`grid gap-6 ${
                filteredLandmarks.length === 1
                  ? 'grid-cols-1 max-w-3xl'
                  : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {filteredLandmarks.map((place) => (
                <article
                  key={place.id}
                  className="flex flex-col rounded-2xl bg-[#F3EDE2] border border-[#DFD5C3] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {/* Visual Header */}
                  <div className="relative aspect-[4/3] w-full bg-[#E7DEC8] overflow-hidden border-b border-[#DFD5C3]">
                    {place.imageUrl && !failedImages[place.id] ? (
                      <img
                        src={place.imageUrl}
                        alt={place.name}
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(place.id)}
                        className="w-full h-full object-cover"
                      />
                    ) : place.illustrationKey ? (
                      <HeritageIllustration kind={place.illustrationKey} />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EFE8DA] to-[#DFD5C3]">
                        <Compass className="w-8 h-8 text-[#9E2A2B] mb-2" />
                        <span className="font-serif text-lg font-semibold text-[#1C1917]">
                          {place.name}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="flex-1 flex flex-col p-6 space-y-4">
                    {/* Clean unboxed metadata (Zero-pill discipline) */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C]">
                      <span>{place.district}</span>
                      <span aria-hidden="true">·</span>
                      <span>{place.heritageRank}</span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-serif text-2xl font-semibold text-[#1C1917] leading-snug">
                        {place.name}
                      </h3>
                      <p className="text-sm text-[#44403C] leading-relaxed">{place.summary}</p>
                    </div>

                    {/* Điểm tham quan nổi bật */}
                    <div className="pt-2 border-t border-[#DFD5C3] space-y-1.5">
                      <p className="text-xs font-semibold text-[#57534E]">
                        Điểm tham quan nổi bật
                      </p>
                      <ul className="space-y-1 text-sm text-[#44403C]">
                        {place.highlights.slice(0, 2).map((hl, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#9E2A2B] mt-0.5">•</span>
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Món ăn đặc sản nhất định phải thử */}
                    <div className="pt-2 border-t border-[#DFD5C3] flex items-center justify-between gap-2 text-sm">
                      <span className="text-xs font-medium text-[#78716C] shrink-0">
                        Đặc sản phải thử:
                      </span>
                      <button
                        type="button"
                        onClick={() => handleOpenDishById(place.mustTryDishId)}
                        className="font-semibold text-[#9E2A2B] hover:underline underline-offset-4 truncate text-right"
                      >
                        {place.mustTryDishName}
                      </button>
                    </div>

                    {/* Action Footer */}
                    <div className="pt-2 mt-auto">
                      <button
                        type="button"
                        onClick={() => setActiveLandmark(place)}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1C1917] text-[#FAF7F2] text-sm font-medium hover:bg-[#9E2A2B] transition-colors"
                      >
                        <Box className="w-4 h-4" />
                        <span>Xem chi tiết &amp; Góc nhìn 3D</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Góc Ẩm thực đặc sắc */}
        <section id="am-thuc" className="py-16 sm:py-20 bg-[#F3EDE2]/65 border-t border-[#E6DFD3]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-medium tracking-wide text-[#9E2A2B]">
                  Góc Ẩm thực đặc sắc
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
                  Hương vị tinh tế đất Tràng An
                </h2>
                <p className="text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
                  Mỗi món ăn Hà Nội là một câu chuyện về sự cầu kỳ, thanh nhã và địa chỉ quán ngon gắn liền với ký ức bao thế hệ.
                </p>
              </div>

              {/* Meal time filter */}
              <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EFE8DA] border border-[#DFD5C3]">
                {[
                  { id: 'all', label: 'Tất cả món' },
                  { id: 'morning', label: 'Bữa sáng' },
                  { id: 'main', label: 'Bữa chính' },
                  { id: 'snack', label: 'Ăn vặt & Đồ uống' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() =>
                      setSelectedDishFilter(tab.id as 'all' | 'morning' | 'main' | 'snack')
                    }
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      selectedDishFilter === tab.id
                        ? 'bg-[#FAF7F2] text-[#9E2A2B] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDishes.map((dish) => (
                <article
                  key={dish.id}
                  className="flex flex-col rounded-2xl bg-[#FAF7F2] border border-[#DFD5C3] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="aspect-[4/3] w-full bg-[#EFE8DA] border-b border-[#DFD5C3] overflow-hidden">
                    {dish.imageUrl && !failedImages[dish.id] ? (
                      <img
                        src={dish.imageUrl}
                        alt={dish.name}
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(dish.id)}
                        className="w-full h-full object-cover"
                      />
                    ) : dish.illustrationKey ? (
                      <HeritageIllustration kind={dish.illustrationKey} />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#EFE8DA]">
                        <Utensils className="w-8 h-8 text-[#9E2A2B]" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 flex flex-col p-6 space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C]">
                      <span>{dish.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{dish.priceRange}</span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                        {dish.name}
                      </h3>
                      <p className="text-sm text-[#44403C] leading-relaxed">{dish.shortDesc}</p>
                    </div>

                    {/* Địa điểm thưởng thức tại địa phương */}
                    <div className="pt-3 border-t border-[#E6DFD3] space-y-1.5">
                      <p className="text-xs font-semibold text-[#57534E]">
                        Địa chỉ thưởng thức nổi tiếng
                      </p>
                      <div className="flex items-start gap-2 text-sm text-[#1C1917]">
                        <MapPin className="w-4 h-4 text-[#9E2A2B] shrink-0 mt-0.5" />
                        <div>
                          <span className="font-medium">{dish.localSpots[0].name}</span>
                          <span className="text-[#57534E]"> — {dish.localSpots[0].address}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 mt-auto">
                      <button
                        type="button"
                        onClick={() => setActiveDish(dish)}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#1C1917] text-[#1C1917] text-sm font-medium hover:bg-[#9E2A2B] hover:border-[#9E2A2B] hover:text-white transition-colors"
                      >
                        <Utensils className="w-4 h-4" />
                        <span>Xem chi tiết &amp; Cách làm</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Mini-game "Thử tài Thổ địa" */}
        <QuizSection />
      </main>

      {/* Chân trang (Footer) */}
      <footer className="bg-[#EFE8DA] border-t border-[#DFD5C3] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="font-serif text-lg font-semibold text-[#1C1917]">
              Thăng Long Ký — Dự án học tập của học sinh
            </p>
            <p className="text-sm text-[#57534E] leading-relaxed">
              Sản phẩm học tập tích hợp môn Lịch sử, Địa lí và Tin học: Giới thiệu Du lịch, Kiến trúc 3D và Ẩm thực Thủ đô Hà Nội dành cho học sinh và du khách.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-[#44403C]">
            <button
              type="button"
              onClick={() => scrollToSection('kham-pha')}
              className="hover:text-[#9E2A2B] transition-colors"
            >
              Địa danh 3D
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('am-thuc')}
              className="hover:text-[#9E2A2B] transition-colors"
            >
              Ẩm thực Hà Nội
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('quiz')}
              className="hover:text-[#9E2A2B] transition-colors"
            >
              Thử tài Thổ địa
            </button>
          </div>
        </div>
      </footer>

      {/* Detail Modal (3D View + History + Recipe + Travel Tips) */}
      <DetailModal
        activeLandmark={activeLandmark}
        activeDish={activeDish}
        onClose={() => {
          setActiveLandmark(null);
          setActiveDish(null);
        }}
        onSelectDishById={handleOpenDishById}
      />
    </div>
  );
}
