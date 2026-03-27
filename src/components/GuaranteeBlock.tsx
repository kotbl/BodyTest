export default function GuaranteeBlock() {
  return (
    <div className="border border-guarantee-border rounded-[20px] lg:rounded-[31px] p-5 lg:p-8">
      <div className="flex justify-start mb-3 lg:mb-4">
        <span className="border border-guarantee-green bg-bg-info rounded-full px-4 lg:px-6 py-1.5 lg:py-2 text-guarantee-green font-bold text-sm lg:text-lg">
          гарантия возврата 30 дней
        </span>
      </div>
      <p className="text-text-guarantee text-xs lg:text-base leading-relaxed">
        Мы уверены, что наш план сработает для тебя и ты увидишь видимые
        результаты уже через 4 недели! Мы даже готовы полностью вернуть твои
        деньги в течение 30 дней с момента покупки, если ты не получишь
        видимых результатов.
      </p>
    </div>
  );
}
