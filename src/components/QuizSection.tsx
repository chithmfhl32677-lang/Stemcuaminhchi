import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight, Award } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/hanoiData';

export const QuizSection: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQ = QUIZ_QUESTIONS[currentIdx];
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQ.correctIndex;

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    if (idx === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const getRankLabel = (finalScore: number) => {
    if (finalScore === 5) return 'Thổ địa Hà Thành chính hiệu';
    if (finalScore >= 3) return 'Nhà thám hiểm Thăng Long';
    return 'Người bạn mới của Hà Nội';
  };

  return (
    <section id="quiz" className="py-16 sm:py-20 border-t border-[#E6DFD3]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#9E2A2B]">
              Trò chơi đố vui tương tác
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] mt-1">
              Thử tài Thổ địa Hà Nội
            </h2>
          </div>
          {!finished && (
            <div className="text-sm font-mono tabular-nums text-[#57534E]">
              Câu {currentIdx + 1} / {QUIZ_QUESTIONS.length} · Điểm: {score}
            </div>
          )}
        </div>

        <div className="rounded-2xl bg-[#F3EDE2] border border-[#DFD5C3] p-6 sm:p-8">
          {!finished ? (
            <div className="space-y-6">
              {/* Progress Bar */}
              <div className="w-full h-1.5 rounded-full bg-[#DFD5C3] overflow-hidden">
                <div
                  className="h-full bg-[#9E2A2B] transition-transform duration-300 origin-left"
                  style={{
                    transform: `scaleX(${(currentIdx + (isAnswered ? 1 : 0)) / QUIZ_QUESTIONS.length})`,
                  }}
                />
              </div>

              {/* Topic & Question */}
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#78716C]">
                  Chủ đề: {currentQ.topic}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] leading-snug">
                  {currentQ.question}
                </h3>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQ.options.map((option, idx) => {
                  const isThisSelected = selectedOption === idx;
                  const isThisCorrect = idx === currentQ.correctIndex;

                  let btnStyle =
                    'bg-[#FAF7F2] border-[#DFD5C3] text-[#1C1917] hover:border-[#9E2A2B]/60 hover:bg-white';

                  if (isAnswered) {
                    if (isThisCorrect) {
                      btnStyle = 'bg-[#ECFDF5] border-[#059669] text-[#065F46]';
                    } else if (isThisSelected && !isThisCorrect) {
                      btnStyle = 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]';
                    } else {
                      btnStyle = 'bg-[#FAF7F2]/60 border-[#DFD5C3] text-[#78716C]';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelect(idx)}
                      className={`flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border text-left text-sm sm:text-[15px] font-medium transition-colors ${btnStyle}`}
                    >
                      <span className="flex items-start gap-2.5">
                        <span className="font-mono text-xs mt-0.5 text-[#78716C] tabular-nums">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span>{option}</span>
                      </span>
                      {isAnswered && isThisCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" />
                      )}
                      {isAnswered && isThisSelected && !isThisCorrect && (
                        <XCircle className="w-5 h-5 text-[#DC2626] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation & Next Action */}
              {isAnswered && (
                <div className="pt-4 border-t border-[#DFD5C3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p
                      className={`text-sm font-semibold ${
                        isCorrect ? 'text-[#065F46]' : 'text-[#991B1B]'
                      }`}
                    >
                      {isCorrect ? 'Chính xác!' : 'Chưa đúng rồi!'}
                    </p>
                    <p className="text-sm text-[#44403C] leading-relaxed">
                      {currentQ.explanation}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#9E2A2B] text-white text-sm font-medium hover:bg-[#822021] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>
                      {currentIdx + 1 < QUIZ_QUESTIONS.length ? 'Câu tiếp theo' : 'Xem kết quả'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="py-6 text-center space-y-5">
              <div className="w-12 h-12 rounded-full bg-[#9E2A2B]/10 text-[#9E2A2B] flex items-center justify-center mx-auto">
                <Award className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#78716C]">Hoàn thành thử thách</p>
                <h3 className="font-serif text-3xl font-semibold text-[#1C1917]">
                  {getRankLabel(score)}
                </h3>
                <p className="text-base text-[#44403C] font-mono tabular-nums">
                  Bạn trả lời đúng {score} / {QUIZ_QUESTIONS.length} câu hỏi về Hà Nội
                </p>
              </div>
              <p className="max-w-lg mx-auto text-sm text-[#57534E] leading-relaxed">
                {score === 5
                  ? 'Tuyệt vời! Kiến thức của bạn về lịch sử ngàn năm và tinh hoa ẩm thực Hà Thành thật đáng nể.'
                  : 'Bạn đã nắm được nhiều nét văn hóa thú vị của Thủ đô. Hãy khám phá thêm các địa danh phía trên và thử lại nhé!'}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#9E2A2B] text-white text-sm font-medium hover:bg-[#822021] transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Chơi lại từ đầu</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
