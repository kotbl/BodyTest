"use client";

import { Tariff } from "@/types";
import { calculateDiscount } from "@/utils";

interface TariffCardProps {
  tariff: Tariff;
  isSelected: boolean;
  onSelect: (id: string) => void;
  discountExpired: boolean;
  isBest: boolean;
}

function DiscountBadge({ discount }: { discount: number }) {
  return (
    <span className="badge badge-mobile right-5 lg:badge-desktop lg:right-auto lg:left-8">
      -{discount}%
    </span>
  );
}

function PriceBlock({
  price,
  fullPrice,
  discountExpired,
  accent = false,
  size = "text-2xl",
  strikeSize = "text-sm",
}: {
  price: number;
  fullPrice: number;
  discountExpired: boolean;
  accent?: boolean;
  size?: string;
  strikeSize?: string;
}) {
  const color = accent && !discountExpired ? "text-accent-gold" : "text-white";

  return (
    <>
      <span className={`font-extrabold ${size} block transition-all duration-500 ${color}`}>
        {discountExpired ? fullPrice : price} ₽
      </span>
      {!discountExpired && (
        <p className={`text-strikethrough ${strikeSize} line-through mt-0.5`}>
          {fullPrice} ₽
        </p>
      )}
    </>
  );
}

export default function TariffCard({
  tariff,
  isSelected,
  onSelect,
  discountExpired,
  isBest,
}: TariffCardProps) {
  const discount = calculateDiscount(tariff.price, tariff.full_price);
  const uniqueId = tariff.id + tariff.period;
  const cardState = isSelected ? "card-selected" : "card-default";

  if (isBest) {
    return (
      <button
        onClick={() => onSelect(uniqueId)}
        className={`card-base ${cardState}
          rounded-[19px] lg:rounded-[35px]
          px-5 py-4 lg:pl-32 lg:pr-8 lg:pt-6 lg:pb-4`}
      >
        {!discountExpired && <DiscountBadge discount={discount} />}

        <span className="hidden lg:block absolute top-5 right-8 text-accent-gold text-lg font-bold italic">
          хит!
        </span>

        {/* Mobile */}
        <div className="lg:hidden">
          <h3 className="text-base font-bold text-white mb-1">{tariff.period}</h3>
          <div className="flex items-baseline gap-3">
            <PriceBlock
              price={tariff.price}
              fullPrice={tariff.full_price}
              discountExpired={discountExpired}
              accent
            />
          </div>
          <p className="text-white/70 text-xs mt-1">{tariff.text}</p>
        </div>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="flex-shrink-0">
            <h3 className="text-xl font-bold text-white mb-2 text-center">{tariff.period}</h3>
            <PriceBlock
              price={tariff.price}
              fullPrice={tariff.full_price}
              discountExpired={discountExpired}
              accent
              size="text-5xl"
              strikeSize="text-xl text-right"
            />
          </div>
          <p className="text-white text-xs leading-snug pr-8">{tariff.text}</p>
        </div>
      </button>
    );
  }

  return (
    <button
      onClick={() => onSelect(uniqueId)}
      className={`card-base ${cardState} text-white
        rounded-[19px] lg:rounded-[39px]
        px-5 py-4 lg:px-8 lg:py-6 lg:pt-5 lg:pb-8 lg:min-h-[280px]
        flex flex-col`}
    >
      {!discountExpired && <DiscountBadge discount={discount} />}

      {/* Mobile */}
      <div className="flex items-baseline gap-3 lg:hidden w-full">
        <div className="flex-1">
          <h3 className="text-base font-bold">{tariff.period}</h3>
          <div className="flex items-baseline gap-3 mt-1">
            <PriceBlock
              price={tariff.price}
              fullPrice={tariff.full_price}
              discountExpired={discountExpired}
              strikeSize="text-sm text-white/40"
            />
          </div>
        </div>
        <p className="text-white/70 text-xs max-w-[100px] text-right">{tariff.text}</p>
      </div>

      {/* Desktop */}
      <div className="hidden lg:flex flex-col items-center w-full pt-10 flex-1">
        <h3 className="text-xl font-bold mb-3">{tariff.period}</h3>
        <div className="inline-flex flex-col items-end">
          <PriceBlock
            price={tariff.price}
            fullPrice={tariff.full_price}
            discountExpired={discountExpired}
            size="text-4xl"
            strikeSize="text-xl text-white/40"
          />
        </div>
      </div>
      <p className="hidden lg:block text-xs leading-snug mt-auto">{tariff.text}</p>
    </button>
  );
}
