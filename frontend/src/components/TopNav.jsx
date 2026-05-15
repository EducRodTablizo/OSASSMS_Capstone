import { useMemo } from 'react';
import { Bell } from 'lucide-react';

export default function TopNav({ user }) {
  const initials = useMemo(() => {
    if (!user?.name) return 'OS';
    return user.name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2);
  }, [user]);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <div>
          <div className="topbar-logo">Office of Student Affairs and Services Management System</div>
          <div className="topbar-title">Polytechnic University of the Philippines — Caloocan Campus</div>
        </div>
      </div>
      <div className="topbar-actions">
        <button className="icon-button" aria-label="Notifications">
          <Bell size={18} />
        </button>
        <div className="user-chip">
          <span>{initials}</span>
          <div>
            <div className="user-name">Office Staff</div>
            <div className="user-role">Student Affairs</div>
          </div>
        </div>
      </div>
    </header>
  );
}
