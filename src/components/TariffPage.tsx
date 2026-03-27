"use client";

import { useState, useEffect } from "react";
import { Tariff } from "@/types";
import { API_URL, TIMER_SECONDS } from "@/constants";
import Timer from "./Timer";
import TariffCard from "./TariffCard";
import AthleteImage from "./AthleteImage";
import GuaranteeBlock from "./GuaranteeBlock";

function getUniqueId(t: Tariff) {
  return t.id + t.period;
}

export default function TariffPage() {
  const [tariffs, setTariffs] = useState<Tariff[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [agreed, setAgreed] = useState(false);
  const [checkboxError, setCheckboxError] = useState(false);
  const [discountExpired, setDiscountExpired] = useState(false);
  const [priceTransitioning, setPriceTransitioning] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data: Tariff[]) => {
        setTariffs(data);
        const best = data.find((t) => t.is_best);
        if (best) setSelectedId(getUniqueId(best));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleTimerExpire = () => {
    setPriceTransitioning(true);
    setTimeout(() => {
      setDiscountExpired(true);
      setPriceTransitioning(false);
    }, 500);
  };

  const handleBuy = () => {
    if (!agreed) {
      setCheckboxError(true);
      setTimeout(() => setCheckboxError(false), 1000);
      return;
    }
    const selected = tariffs.find((t) => getUniqueId(t) === selectedId);
    alert(`Покупка тарифа: ${selected?.period}`);
  };

  const bestTariff = tariffs.find((t) => t.is_best);
  const otherTariffs = tariffs.filter((t) => !t.is_best).reverse();
  const fadeClass = priceTransitioning ? "animate-price-fade-out" : "";

  if (loading) {
    return (
      <div className="min-h-screen bg-bg-page flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent-gold" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-page">
      <Timer initialSeconds={TIMER_SECONDS} onExpire={handleTimerExpire} />

      <div className="max-w-[1035px] mx-auto px-4 sm:px-8 py-4 lg:py-10">
        <h1 className="text-xl sm:text-2xl lg:text-4xl font-extrabold mb-4 lg:mb-24 text-center lg:text-left">
          Выбери подходящий для себя{" "}
          <span className="text-accent-gold">тариф</span>
        </h1>

        <div className="flex flex-col lg:flex-row items-center lg:items-end gap-0 lg:gap-8">
          {/* Athlete */}
          <div className="flex-shrink-0 w-[124px] lg:w-72 lg:self-end relative lg:bottom-48 overflow-hidden">
            <AthleteImage />
          </div>

          {/* Tariffs + controls */}
          <div className="w-full flex flex-col gap-[10px] lg:gap-3 flex-1">
            {/* Best tariff */}
            {bestTariff && (
              <div className={fadeClass}>
                <TariffCard
                  tariff={bestTariff}
                  isSelected={selectedId === getUniqueId(bestTariff)}
                  onSelect={setSelectedId}
                  discountExpired={discountExpired}
                  isBest
                />
              </div>
            )}

            {/* Other tariffs */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-[10px] lg:gap-4">
              {otherTariffs.map((tariff) => (
                <div key={getUniqueId(tariff)} className={fadeClass}>
                  <TariffCard
                    tariff={tariff}
                    isSelected={selectedId === getUniqueId(tariff)}
                    onSelect={setSelectedId}
                    discountExpired={discountExpired}
                    isBest={false}
                  />
                </div>
              ))}
            </div>

            {/* Info block */}
            <div className="flex items-start gap-3 bg-bg-info rounded-[20px] p-4 mt-2 lg:w-[70%]">
              <span className="text-accent-gold text-xl font-bold flex-shrink-0 leading-none mt-0.5">!</span>
              <p className="text-xs lg:text-sm text-white">
                Следуя плану на 3 месяца и более, люди получают
                в 2 раза лучший результат, чем за 1 месяц
              </p>
            </div>

            {/* Checkbox */}
            <label
              className={`flex items-start gap-3 cursor-pointer mt-1 lg:mt-2 p-2 lg:p-3 rounded-xl transition-all duration-300 lg:w-[80%] ${
                checkboxError
                  ? "bg-red-500/10 border border-red-500 animate-shake"
                  : "border border-transparent"
              }`}
            >
              <div
                className={`w-5 h-5 lg:w-6 lg:h-6 rounded-md border-2 flex-shrink-0 flex items-center justify-center transition-all duration-200 mt-0.5 ${
                  checkboxError
                    ? "border-red-500"
                    : agreed
                    ? "border-accent-gold bg-checkbox-fill"
                    : "border-checkbox-border"
                }`}
              >
                {agreed && (
                  <svg
                    className="w-3 h-3 lg:w-4 lg:h-4 text-accent-gold"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <input
                type="checkbox"
                className="hidden"
                checked={agreed}
                onChange={(e) => {
                  setAgreed(e.target.checked);
                  if (e.target.checked) setCheckboxError(false);
                }}
              />
              <span className="text-xs lg:text-sm text-text-muted">
                Я согласен с{" "}
                <a href="#" className="underline hover:text-accent-gold transition-colors">
                  офертой рекуррентных платежей
                </a>{" "}
                и{" "}
                <a href="#" className="underline hover:text-accent-gold transition-colors">
                  Политикой конфиденциальности
                </a>
              </span>
            </label>

            {/* Buy button */}
            <div className="flex justify-start mt-1">
              <button onClick={handleBuy} className="btn-purchase lg:max-w-[352px]">
                Купить
              </button>
            </div>

            {/* Legal text */}
            <p className="text-[9px] lg:text-[11px] text-text-legal mt-2 leading-relaxed">
              Нажимая кнопку «Купить», Пользователь соглашается на разовое
              списание денежных средств для получения пожизненного доступа к
              приложению. Пользователь соглашается, что данные кредитной/дебетовой
              карты будут сохранены для осуществления покупок дополнительных услуг
              сервиса в случае желания пользователя.
            </p>
          </div>
        </div>
      </div>

      {/* Guarantee */}
      <div className="max-w-[1035px] mx-auto mt-4 px-4 sm:px-8 pb-12">
        <GuaranteeBlock />
      </div>
    </div>
  );
}
