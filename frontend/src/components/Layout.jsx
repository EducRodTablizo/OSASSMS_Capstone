import { useState } from 'react';
import Sidebar from './Sidebar';
import TopNav from './TopNav';

export default function Layout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const user = JSON.parse(localStorage.getItem('osasms_user') || 'null');

  return (
    <div className="app-shell">
      <Sidebar collapsed={collapsed} />
      <div className="content-shell">
        <TopNav user={user} />
        <main className="content-area">
          <div className="toolbar-row">
            <button className="sidebar-toggle" onClick={() => setCollapsed((prev) => !prev)}>
              {collapsed ? 'Open Menu' : 'Close Menu'}
            </button>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
