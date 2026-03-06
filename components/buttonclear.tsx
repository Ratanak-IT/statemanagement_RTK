"use client";

import { clearvalue } from "@/lib/features/counterSlice/counterSlice";
import { useAppDispatch } from "@/lib/hooks";

export default function Clear() {
  const dispatch = useAppDispatch();

  return (
    <button
      type="button"
      onClick={() => dispatch(clearvalue())}
      className="inline-flex items-center justify-center rounded-xl bg-red-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-slate-400"
    >
      Clear all
    </button>
  );
}