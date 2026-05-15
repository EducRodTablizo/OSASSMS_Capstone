import { Bell } from 'lucide-react';

export function TopNav() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-[#F5F7FA] px-4 py-4 shadow-sm sm:px-6 lg:pl-[300px] lg:pr-8">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#580000]">Office of Student Affairs</p>
          <p className="mt-1 text-base font-semibold text-slate-950">
            Polytechnic University of the Philippines — Caloocan Campus
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-slate-300"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-3 rounded-3xl bg-white px-4 py-2 shadow-sm border border-slate-200">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#580000] text-sm font-semibold text-white">
              OS
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-950">Office Staff</p>
              <p className="text-xs text-slate-500">Student Affairs</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
