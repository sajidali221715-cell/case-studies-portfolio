type FeatureItemProps = {
  title: string;
  description?: string;
  icon?: "green" | "blue";
};

export default function FeatureItem({
  title,
  description,
  icon = "green"
}: FeatureItemProps) {
  const color = icon === "green" ? "bg-carosaGreen" : "bg-carosaBlue";

  return (
    <div className="flex gap-4">
      <span
        className={`${color} mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full text-[17px] font-black text-white shadow-md`}
      >
        {icon === "green" ? "✓" : "›"}
      </span>
      <div>
        <h3 className="text-[22px] font-extrabold leading-tight text-ink">{title}</h3>
        {description ? (
          <p className="mt-1 max-w-[420px] text-[16px] font-medium leading-6 text-neutral-700">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
