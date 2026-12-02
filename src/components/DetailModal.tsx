import React, { useEffect, useState } from 'react';
import { X, Box, Image as ImageIcon, Compass, Utensils, Clock, Ticket, MapPin } from 'lucide-react';
import { DishItem, LandmarkItem } from '../data/hanoiData';
import { Hanoi3DViewer } from './Hanoi3DViewer';
import { HeritageIllustration } from './SvgIllustrations';

interface DetailModalProps {
  activeLandmark: LandmarkItem | null;
  activeDish: DishItem | null;
  onClose: () => void;
  onSelectDishById: (dishId: DishItem['id']) => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  activeLandmark,
  activeDish,
  onClose,
  onSelectDishById,
}) => {
  const [viewTab, setViewTab] = useState<'3d' | 'photo'>('3d');

  useEffect(() => {
    setViewTab('3d');
  }, [activeLandmark?.id, activeDish?.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (activeLandmark || activeDish) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeLandmark, activeDish, onClose]);

  if (!activeLandmark && !activeDish) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#1C1917]/65"
      role="dialog"
      aria-modal="true"
      aria-label={activeLandmark ? activeLandmark.name : activeDish?.name}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FAF7F2] border border-[#DFD5C3] shadow-2xl text-[#1C1917]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 px-5 sm:px-8 py-4 bg-[#FAF7F2] border-b border-[#E6DFD3]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#78716C]">
              {activeLandmark ? (
                <>
                  <span>{activeLandmark.district}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeLandmark.heritageRank}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeLandmark.era}</span>
                </>
              ) : activeDish ? (
                <>
                  <span>{activeDish.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeDish.originArea}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeDish.priceRange}</span>
                </>
              ) : null}
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] mt-1">
              {activeLandmark ? activeLandmark.name : activeDish?.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 p-2 rounded-lg border border-[#DFD5C3] text-[#44403C] hover:bg-[#EFE8DA] transition-colors"
            aria-label="Đóng cửa sổ"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-8 space-y-8">
          {/* Interactive Visual Switcher: 3D View vs Photo/Illustration */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EFE8DA] border border-[#DFD5C3]">
                <button
                  type="button"
                  onClick={() => setViewTab('3d')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    viewTab === '3d'
                      ? 'bg-[#FAF7F2] text-[#9E2A2B] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  <Box className="w-3.5 h-3.5" />
                  Góc nhìn 3D tương tác
                </button>
                <button
                  type="button"
                  onClick={() => setViewTab('photo')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    viewTab === 'photo'
                      ? 'bg-[#FAF7F2] text-[#9E2A2B] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  Hình ảnh minh họa
                </button>
              </div>
              <span className="text-xs text-[#78716C]">
                {activeLandmark
                  ? 'Mô hình không gian 3D kiến trúc di sản'
                  : 'Mô hình 3D bàn tiệc ẩm thực truyền thống'}
              </span>
            </div>

            {viewTab === '3d' ? (
              <Hanoi3DViewer
                mode={activeLandmark ? 'landmark' : 'dish'}
                itemId={activeLandmark ? activeLandmark.id : activeDish!.id}
                title={activeLandmark ? activeLandmark.name : activeDish!.name}
              />
            ) : (
              <div className="w-full h-72 sm:h-96 rounded-xl overflow-hidden border border-[#DFD5C3] bg-[#EFE8DA]">
                {activeLandmark?.imageUrl ? (
                  <img
                    src={activeLandmark.imageUrl}
                    alt={activeLandmark.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : activeLandmark?.illustrationKey ? (
                  <HeritageIllustration kind={activeLandmark.illustrationKey} />
                ) : activeDish?.imageUrl ? (
                  <img
                    src={activeDish.imageUrl}
                    alt={activeDish.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : activeDish?.illustrationKey ? (
                  <HeritageIllustration kind={activeDish.illustrationKey} />
                ) : null}
              </div>
            )}

            {activeLandmark && (
              <p className="text-xs text-[#57534E] italic">{activeLandmark.architecture3DNote}</p>
            )}
          </section>

          {/* Landmark Detailed Content */}
          {activeLandmark && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] mb-3">
                    Lịch sử &amp; Giá trị văn hóa
                  </h3>
                  <div className="space-y-3 text-[15px] leading-relaxed text-[#44403C]">
                    {activeLandmark.historyAndCulture.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E6DFD3]">
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] mb-3">
                    Điểm tham quan nổi bật
                  </h3>
                  <ul className="space-y-2 text-[15px] text-[#44403C]">
                    {activeLandmark.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs text-[#9E2A2B] mt-1 font-medium tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <aside className="space-y-6 lg:border-l lg:border-[#E6DFD3] lg:pl-6">
                <div className="space-y-3">
                  <h4 className="font-serif text-lg font-semibold text-[#1C1917]">
                    Thông tin tham quan
                  </h4>
                  <div className="space-y-2.5 text-sm text-[#44403C]">
                    <div className="flex items-start gap-2">
                      <Clock className="w-4 h-4 text-[#9E2A2B] shrink-0 mt-0.5" />
                      <span>{activeLandmark.openingHours}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Ticket className="w-4 h-4 text-[#9E2A2B] shrink-0 mt-0.5" />
                      <span>{activeLandmark.ticketInfo}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E6DFD3] space-y-2.5">
                  <h4 className="font-serif text-lg font-semibold text-[#1C1917]">
                    Mẹo đi du lịch
                  </h4>
                  <ul className="space-y-2 text-sm leading-relaxed text-[#44403C]">
                    {activeLandmark.travelTips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Compass className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#E6DFD3]">
                  <p className="text-xs font-medium text-[#78716C] mb-2">
                    Đặc sản nên thử gần địa điểm này
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectDishById(activeLandmark.mustTryDishId)}
                    className="w-full inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg bg-[#9E2A2B] text-white text-sm font-medium hover:bg-[#822021] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2 truncate">
                      <Utensils className="w-4 h-4 shrink-0" />
                      <span className="truncate">{activeLandmark.mustTryDishName}</span>
                    </span>
                    <span className="text-xs shrink-0">Xem món →</span>
                  </button>
                </div>
              </aside>
            </div>
          )}

          {/* Dish Detailed Content */}
          {activeDish && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] mb-2">
                    Mô tả hương vị đặc trưng
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#44403C]">
                    {activeDish.flavorProfile}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E6DFD3]">
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] mb-3">
                    Cách làm đơn giản tại nhà
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-semibold text-[#78716C] mb-1.5">Nguyên liệu chuẩn bị</p>
                      <ul className="space-y-1 text-sm text-[#44403C]">
                        {activeDish.simpleRecipe.ingredients.map((ing, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#9E2A2B]">•</span>
                            <span>{ing}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#78716C] mb-2">Các bước thực hiện</p>
                      <ol className="space-y-2.5 text-sm leading-relaxed text-[#44403C]">
                        {activeDish.simpleRecipe.steps.map((step, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="font-mono text-xs font-semibold text-[#9E2A2B] mt-0.5 tabular-nums">
                              0{i + 1}.
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>
              </div>

              <aside className="space-y-6 lg:border-l lg:border-[#E6DFD3] lg:pl-6">
                <div className="space-y-2">
                  <h4 className="font-serif text-lg font-semibold text-[#1C1917]">
                    Cách thưởng thức chuẩn vị
                  </h4>
                  <p className="text-sm leading-relaxed text-[#44403C]">{activeDish.howToEnjoy}</p>
                </div>

                <div className="pt-4 border-t border-[#E6DFD3] space-y-3">
                  <h4 className="font-serif text-lg font-semibold text-[#1C1917]">
                    Địa chỉ gợi ý tại Hà Nội
                  </h4>
                  <ul className="space-y-3">
                    {activeDish.localSpots.map((spot, idx) => (
                      <li key={idx} className="text-sm space-y-0.5">
                        <p className="font-semibold text-[#1C1917] flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#9E2A2B] shrink-0" />
                          <span>{spot.name}</span>
                        </p>
                        <p className="text-xs text-[#57534E] pl-5">{spot.address}</p>
                        <p className="text-xs text-[#78716C] pl-5 italic">{spot.note}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#E6DFD3] space-y-2">
                  <h4 className="font-serif text-lg font-semibold text-[#1C1917]">
                    Mẹo du lịch ẩm thực
                  </h4>
                  <p className="text-sm leading-relaxed text-[#44403C]">{activeDish.travelTip}</p>
                </div>
              </aside>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
