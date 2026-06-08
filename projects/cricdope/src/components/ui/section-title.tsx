export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-4 flex flex-col gap-1">
      <div className="text-[11px] font-bold uppercase text-[#FF8AA8]">Cricdope</div>
      <div className="text-[22px] font-extrabold leading-tight text-[#11121A]">{title}</div>
      {subtitle ? <p className="max-w-sm text-xs leading-5 text-[#6d627b]">{subtitle}</p> : null}
    </div>
  );
}
