import React from "react";

interface ImagePlaceholderProps {
  description: string;
  type?: "phones" | "laptop" | "chart";
}

export default function ImagePlaceholder({ description, type }: ImagePlaceholderProps) {
  return (
    <div className="image-placeholder group relative w-full overflow-hidden transition-all duration-300">
      {/* Background radial highlight */}
      <div className="absolute inset-0 bg-radial from-brand-blue/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      
      {/* Visual content placeholder based on type */}
      {type === "phones" && (
        <div className="relative mb-6 flex h-48 items-end justify-center gap-4">
          <div className="h-44 w-24 rounded-t-xl border border-slate-200 bg-white/50 p-2 shadow-xs dark:border-slate-800 dark:bg-zinc-900/50">
            <div className="h-full w-full rounded-t-lg bg-slate-100 dark:bg-zinc-800/50 flex flex-col justify-between p-1">
              <div className="h-1 w-8 mx-auto rounded-full bg-slate-200 dark:bg-zinc-700" />
              <div className="h-3 w-full rounded bg-slate-200/50 dark:bg-zinc-700/50" />
            </div>
          </div>
          <div className="relative z-10 h-48 w-28 rounded-t-2xl border-2 border-brand-blue/30 bg-white p-2 shadow-md dark:border-brand-green/30 dark:bg-zinc-900">
            <div className="h-full w-full rounded-t-xl bg-slate-50 dark:bg-zinc-800/80 flex flex-col justify-between p-1">
              <div className="h-1.5 w-10 mx-auto rounded-full bg-slate-200 dark:bg-zinc-700" />
              <div className="flex-1 flex items-center justify-center">
                <span className="text-[10px] font-semibold text-brand-blue dark:text-brand-green">Carosa App</span>
              </div>
              <div className="h-4 w-full rounded bg-brand-blue/10 dark:bg-brand-green/10" />
            </div>
          </div>
          <div className="h-44 w-24 rounded-t-xl border border-slate-200 bg-white/50 p-2 shadow-xs dark:border-slate-800 dark:bg-zinc-900/50">
            <div className="h-full w-full rounded-t-lg bg-slate-100 dark:bg-zinc-800/50 flex flex-col justify-between p-1">
              <div className="h-1 w-8 mx-auto rounded-full bg-slate-200 dark:bg-zinc-700" />
              <div className="h-3 w-full rounded bg-slate-200/50 dark:bg-zinc-700/50" />
            </div>
          </div>
        </div>
      )}

      {type === "laptop" && (
        <div className="relative mb-6 flex h-48 w-full max-w-md flex-col items-center justify-end">
          {/* Laptop Screen */}
          <div className="relative h-36 w-72 rounded-t-xl border-4 border-slate-800 bg-zinc-900 p-1 shadow-lg sm:w-80">
            <div className="h-full w-full rounded bg-slate-950 p-2 flex flex-col gap-2">
              <div className="flex items-center gap-1 border-b border-zinc-850 pb-1">
                <div className="h-1.5 w-1.5 rounded-full bg-red-500" />
                <div className="h-1.5 w-1.5 rounded-full bg-yellow-500" />
                <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
                <div className="h-2 w-20 rounded bg-zinc-800 mx-auto" />
              </div>
              <div className="flex-1 flex gap-2">
                <div className="w-1/4 rounded bg-zinc-900 flex flex-col gap-1 p-1">
                  <div className="h-2 w-full rounded bg-zinc-850" />
                  <div className="h-2 w-full rounded bg-zinc-850" />
                  <div className="h-2 w-full rounded bg-zinc-850" />
                </div>
                <div className="flex-1 rounded bg-zinc-900/50 p-1 flex flex-col gap-2">
                  <div className="h-3 w-1/2 rounded bg-brand-blue/20 dark:bg-brand-green/20" />
                  <div className="h-8 w-full rounded bg-zinc-800" />
                </div>
              </div>
            </div>
          </div>
          {/* Laptop Base */}
          <div className="h-3 w-80 rounded-b-xl bg-slate-400 dark:bg-zinc-700 sm:w-96" />
          <div className="h-1 w-20 rounded-b-md bg-slate-500 dark:bg-zinc-650" />
        </div>
      )}

      {type === "chart" && (
        <div className="relative mb-6 flex h-48 w-full max-w-sm items-end justify-between gap-2 px-4">
          <div className="h-1/5 w-8 rounded-t bg-slate-200 dark:bg-zinc-800 transition-all duration-300 group-hover:bg-brand-blue/30" />
          <div className="h-2/5 w-8 rounded-t bg-slate-200 dark:bg-zinc-800 transition-all duration-300 group-hover:bg-brand-blue/40" />
          <div className="h-3/5 w-8 rounded-t bg-slate-200 dark:bg-zinc-800 transition-all duration-300 group-hover:bg-brand-green/40" />
          <div className="h-4/5 w-8 rounded-t bg-brand-blue/20 dark:bg-brand-blue/30 transition-all duration-300 group-hover:bg-brand-blue/60" />
          <div className="h-full w-8 rounded-t bg-brand-green/30 dark:bg-brand-green/25 transition-all duration-300 group-hover:bg-brand-green/70 animate-pulse" />
        </div>
      )}

      {/* Main Required Text */}
      <p className="text-sm font-semibold tracking-wider uppercase text-slate-400 dark:text-zinc-500">
        Image will be inserted here
      </p>
      
      {/* Description Context */}
      <span className="mt-2 text-xs text-slate-500 dark:text-zinc-400 font-medium">
        [{description}]
      </span>
    </div>
  );
}
