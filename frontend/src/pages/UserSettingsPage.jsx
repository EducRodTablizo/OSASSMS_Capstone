import { useState } from 'react';
import { User, Lock, Bell, Settings as SettingsIcon, Save } from 'lucide-react';

export default function UserSettingsPage() {
  const [profileData, setProfileData] = useState({
    fullName: 'Maria Santos',
    email: 'maria.santos@pup.edu.ph',
    role: 'Office Staff',
    office: 'Office of Student Affairs',
    contactNumber: '+63 912 345 6789',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    newTransactions: true,
    statusUpdates: true,
    overdueAlerts: true,
  });

  return (
    <div className="page-shell">
      <div className="page-heading">
        <div>
          <h2>User Settings</h2>
          <p>Manage account preferences, notifications, and security settings.</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="panel-card">
          <div className="flex items-center gap-3 mb-6">
            <div className="icon-badge" style={{ backgroundColor: '#58000015' }}>
              <User className="icon-sm" style={{ color: '#580000' }} />
            </div>
            <h3>Profile Information</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="field-label">Full Name <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={profileData.fullName}
                onChange={(e) => setProfileData({ ...profileData, fullName: e.target.value })}
              />
            </div>

            <div>
              <label className="field-label">Email <span className="text-red-500">*</span></label>
              <input
                type="email"
                value={profileData.email}
                onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
              />
            </div>

            <div>
              <label className="field-label">Role</label>
              <input type="text" value={profileData.role} disabled />
            </div>

            <div>
              <label className="field-label">Office</label>
              <input type="text" value={profileData.office} disabled />
            </div>

            <div className="md:col-span-2">
              <label className="field-label">Contact Number</label>
              <input
                type="tel"
                value={profileData.contactNumber}
                onChange={(e) => setProfileData({ ...profileData, contactNumber: e.target.value })}
              />
            </div>
          </div>

          <div className="form-actions justify-end">
            <button className="primary-button" type="button">
              <Save className="icon-sm" />
              Save Profile
            </button>
          </div>
        </div>

        <div className="panel-card">
          <div className="flex items-center gap-3 mb-6">
            <div className="icon-badge" style={{ backgroundColor: '#58000015' }}>
              <Lock className="icon-sm" style={{ color: '#580000' }} />
            </div>
            <h3>Change Password</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="field-label">Current Password <span className="text-red-500">*</span></label>
              <input
                type="password"
                value={passwordData.currentPassword}
                onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
              />
            </div>

            <div>
              <label className="field-label">New Password <span className="text-red-500">*</span></label>
              <input
                type="password"
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
              />
            </div>

            <div>
              <label className="field-label">Confirm New Password <span className="text-red-500">*</span></label>
              <input
                type="password"
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
              />
            </div>
          </div>

          <div className="form-actions justify-end">
            <button className="primary-button" type="button">
              <Lock className="icon-sm" />
              Update Password
            </button>
          </div>
        </div>

        <div className="panel-card">
          <div className="flex items-center gap-3 mb-6">
            <div className="icon-badge" style={{ backgroundColor: '#58000015' }}>
              <Bell className="icon-sm" style={{ color: '#580000' }} />
            </div>
            <h3>Notification Preferences</h3>
          </div>

          <div className="space-y-4">
            {[
              {
                key: 'emailNotifications',
                title: 'Email Notifications',
                description: 'Receive email updates about transactions',
              },
              {
                key: 'newTransactions',
                title: 'New Transactions',
                description: 'Get notified when new transactions are created',
              },
              {
                key: 'statusUpdates',
                title: 'Status Updates',
                description: 'Receive alerts when transaction status changes',
              },
              {
                key: 'overdueAlerts',
                title: 'Overdue Alerts',
                description: 'Get notified about overdue transactions',
              },
            ].map((item) => (
              <label key={item.key} className="toggle-row">
                <div>
                  <div className="text-sm font-medium text-gray-900">{item.title}</div>
                  <div className="text-xs text-gray-500">{item.description}</div>
                </div>
                <input
                  type="checkbox"
                  checked={notifications[item.key]}
                  onChange={(e) =>
                    setNotifications({ ...notifications, [item.key]: e.target.checked })
                  }
                />
              </label>
            ))}
          </div>

          <div className="form-actions justify-end">
            <button className="primary-button" type="button">
              <Save className="icon-sm" />
              Save Preferences
            </button>
          </div>
        </div>

        <div className="panel-card">
          <div className="flex items-center gap-3 mb-6">
            <div className="icon-badge" style={{ backgroundColor: '#58000015' }}>
              <SettingsIcon className="icon-sm" style={{ color: '#580000' }} />
            </div>
            <h3>System Preferences</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="field-label">Default Dashboard View</label>
              <select>
                <option value="summary">Summary View</option>
                <option value="detailed">Detailed View</option>
              </select>
            </div>
            <div>
              <label className="field-label">Rows Per Page</label>
              <select>
                <option value="10">10 rows</option>
                <option value="25">25 rows</option>
                <option value="50">50 rows</option>
                <option value="100">100 rows</option>
              </select>
            </div>
          </div>

          <div className="form-actions justify-end">
            <button className="primary-button" type="button">
              <Save className="icon-sm" />
              Save Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
