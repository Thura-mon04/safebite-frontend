export const ResultStat = ({
  value,
  label,
  tone,
}: {
  value: number;
  label: string;
  tone: "primary" | "muted";
}) => {
  return (
    <div className="px-2 text-center">
      <p
        className={`text-[22px] leading-7 font-bold tabular-nums ${
          tone === "primary" ? "text-primary" : "text-text"
        }`}
      >
        {value}
      </p>
      <p className="mt-0.5 text-[12px] leading-4.5 font-semibold text-muted">
        {label}
      </p>
    </div>
  );
};
