import Link from 'next/link';
import {
  LayoutDashboard,
  ClipboardList,
  FileText,
  FilePlus,
  Users,
  DollarSign,
  MapPin,
  Globe2,
  Award,
  FileSignature,
  Settings,
  Info,
  LogOut,
} from 'lucide-react';

const mainItems = [
  { label: 'Dashboard', href: '/', icon: LayoutDashboard },
  { label: 'Transaction Logs', href: '/transactions', icon: ClipboardList },
];

const requestItems = [
  { label: 'Good Moral', href: '/requests/good-moral', icon: FileText },
  { label: 'ID Replacement', href: '/requests/id-replacement', icon: FilePlus },
  { label: 'Student Development Permission', href: '/requests/student-development-permission', icon: Users },
  { label: 'Fundraising', href: '/requests/fundraising', icon: DollarSign },
  { label: 'On-Campus Activity', href: '/requests/on-campus-activity', icon: MapPin },
  { label: 'Off-Campus Activity', href: '/requests/off-campus-activity', icon: Globe2 },
  { label: 'Student Medal Request', href: '/requests/student-medal-request', icon: Award },
  { label: 'New ID Application', href: '/requests/new-id-application', icon: FileSignature },
];

export function Sidebar() {
  return (
    <aside className="hidden lg:flex lg:w-[280px] lg:flex-col lg:fixed lg:left-0 lg:top-0 lg:h-screen lg:border-r lg:border-slate-200/70 lg:bg-white lg:px-6 lg:py-8">
      <div className="mb-10 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[#580000] text-white shadow-soft">
          <span className="text-lg font-semibold">PUP</span>
        </div>
        <div>
          <p className="text-base font-semibold text-slate-950">PUP Caloocan</p>
          <p className="text-sm text-slate-500">OSAS Management System</p>
        </div>
      </div>

      <div className="space-y-3">
        {mainItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 rounded-3xl border border-transparent px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-200 hover:bg-slate-50"
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </Link>
        ))}
      </div>

      <div className="mt-10 border-t border-slate-200/70 pt-8">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Student Service Requests</p>
        <div className="space-y-2">
          {requestItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-3xl px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-50"
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-auto space-y-2 pt-8">
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-3xl px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-50"
        >
          <Settings className="h-4 w-4" />
          User Settings
        </Link>
        <Link
          href="/about"
          className="flex items-center gap-3 rounded-3xl px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-50"
        >
          <Info className="h-4 w-4" />
          About System
        </Link>
        <Link
          href="/login"
          className="flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-semibold text-[#580000] transition hover:bg-slate-50"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Link>
      </div>
    </aside>
  );
}
