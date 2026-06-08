import type { ReactNode } from "react";

export type TableColumn<T> = {
  key: keyof T;
  label: string;
};

export function GlassCard({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`glass rounded-2xl ${className}`}>{children}</div>;
}

export function Section({
  children,
  id,
  className = ""
}: {
  children: ReactNode;
  id: string;
  className?: string;
}) {
  return (
    <section id={id} className={`py-16 md:py-24 ${className}`}>
      <div className="section-shell">{children}</div>
    </section>
  );
}

export function ResponsiveTable<T extends object>({
  columns,
  rows
}: {
  columns: TableColumn<T>[];
  rows: T[];
}) {
  return (
    <div className="table-scroll overflow-x-auto rounded-2xl border border-white/10">
      <table className="min-w-[760px] w-full border-collapse bg-white/[0.035] text-left text-sm">
        <thead>
          <tr className="border-b border-white/10 bg-white/[0.06] text-xs uppercase tracking-[0.18em] text-slate-300">
            {columns.map((column) => (
              <th key={String(column.key)} className="px-5 py-4 font-semibold">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {rows.map((row, index) => (
            <tr key={index} className="transition hover:bg-white/[0.045]">
              {columns.map((column) => (
                <td key={String(column.key)} className="px-5 py-4 text-slate-200">
                  {row[column.key] as ReactNode}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
