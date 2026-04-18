import { useState, useMemo } from 'react';
import type { Page } from './types';
import { metrics, revenueData, trafficData, users, activities } from './data';
import './index.css';

/* SVG Icons */
const I = {
  dashboard: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></svg>,
  users: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  chart: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  settings: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>,
  search: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  plus: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  download: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  menu: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  bolt: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
};

const chartColors = ['#6366f1', '#8b5cf6', '#3b82f6', '#22c55e', '#f59e0b'];

export default function App() {
  const [authed, setAuthed] = useState(false);
  const [page, setPage] = useState<Page>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userSearch, setUserSearch] = useState('');

  const maxRevenue = Math.max(...revenueData.map(d => d.value));

  const filteredUsers = useMemo(() => {
    if (!userSearch) return users;
    const q = userSearch.toLowerCase();
    return users.filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
  }, [userSearch]);

  /* ---- Login Screen ---- */
  if (!authed) {
    return (
      <div className="login-page">
        <div className="login-card">
          <div className="brand">
            <div className="icon">{I.bolt}</div>
            <h1>FluxBoard</h1>
          </div>
          <h2>Welcome back</h2>
          <p>Sign in to access your dashboard</p>

          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="admin@fluxboard.io" defaultValue="admin@fluxboard.io" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="••••••••" defaultValue="password123" />
          </div>

          <button className="login-btn" onClick={() => setAuthed(true)}>
            Sign In
          </button>
          <p className="login-hint">Demo: Click Sign In with any credentials</p>
        </div>
      </div>
    );
  }

  const navItems: { id: Page; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: I.dashboard },
    { id: 'users', label: 'Users', icon: I.users },
    { id: 'analytics', label: 'Analytics', icon: I.chart },
    { id: 'settings', label: 'Settings', icon: I.settings },
  ];

  return (
    <div className="app">
      {/* Overlay */}
      <div className={`sidebar-overlay ${sidebarOpen ? 'visible' : ''}`} onClick={() => setSidebarOpen(false)} />

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="icon">{I.bolt}</div>
          <h1>FluxBoard</h1>
          <span>Pro</span>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-label">Main</div>
          {navItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${page === item.id ? 'active' : ''}`}
              onClick={() => { setPage(item.id); setSidebarOpen(false); }}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="avatar-sm">SC</div>
          <div className="user-info">
            <h4>Sarah Chen</h4>
            <p>Admin</p>
          </div>
        </div>
      </aside>

      {/* Content */}
      <div className="content">
        <div className="content-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button className="mobile-menu-btn" onClick={() => setSidebarOpen(true)}>{I.menu}</button>
            <div>
              <h2>{page === 'dashboard' ? 'Dashboard' : page === 'users' ? 'Users' : page === 'analytics' ? 'Analytics' : 'Settings'}</h2>
              <p>{page === 'dashboard' ? 'Welcome back, Sarah. Here\'s your overview.' : page === 'users' ? 'Manage team members and permissions.' : page === 'analytics' ? 'Deep dive into your metrics.' : 'Manage your account preferences.'}</p>
            </div>
          </div>
          <div className="header-actions">
            <button className="btn btn-outline">{I.download} Export</button>
            <button className="btn btn-primary">{I.plus} Add New</button>
          </div>
        </div>

        {/* ---- DASHBOARD PAGE ---- */}
        {page === 'dashboard' && (
          <>
            {/* Metrics */}
            <div className="metrics-grid">
              {metrics.map(m => (
                <div key={m.label} className="metric-card">
                  <div className="metric-header">
                    <span className="metric-icon">{m.icon}</span>
                    <span className={`metric-change ${m.change >= 0 ? 'up' : 'down'}`}>
                      {m.change >= 0 ? '↑' : '↓'} {Math.abs(m.change)}%
                    </span>
                  </div>
                  <div className="metric-value">{m.value}</div>
                  <div className="metric-label">{m.label}</div>
                </div>
              ))}
            </div>

            {/* Charts */}
            <div className="charts-row">
              <div className="chart-card">
                <div className="chart-header">
                  <h3>Revenue Overview</h3>
                  <span>Last 7 months</span>
                </div>
                <div className="bar-chart">
                  {revenueData.map(d => (
                    <div key={d.label} className="bar-col">
                      <div className="bar" style={{ height: `${(d.value / maxRevenue) * 100}%` }}>
                        <span className="bar-value">${(d.value / 1000).toFixed(0)}k</span>
                      </div>
                      <span className="bar-label">{d.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="chart-card">
                <div className="chart-header">
                  <h3>Traffic Sources</h3>
                  <span>This month</span>
                </div>
                <div className="donut-chart">
                  {trafficData.map((d, i) => (
                    <div key={d.label} className="donut-item">
                      <div className="donut-color" style={{ background: chartColors[i] }} />
                      <div className="donut-info">
                        <div className="donut-label">{d.label}</div>
                        <div className="donut-bar-bg">
                          <div className="donut-bar-fill" style={{ width: `${d.value}%`, background: chartColors[i] }} />
                        </div>
                      </div>
                      <span className="donut-pct">{d.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom row */}
            <div className="bottom-row">
              <div className="activity-card">
                <h3>Recent Activity</h3>
                {activities.map(a => (
                  <div key={a.id} className="activity-item">
                    <div className="avatar-sm">{a.avatar}</div>
                    <div>
                      <div className="activity-text">
                        <strong>{a.user}</strong> {a.action} <em>{a.target}</em>
                      </div>
                      <div className="activity-time">{a.time}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="activity-card">
                <h3>Quick Stats</h3>
                <div className="quick-stats">
                  {[
                    { label: 'Server Uptime', value: '99.97%' },
                    { label: 'API Requests (24h)', value: '142,857' },
                    { label: 'Error Rate', value: '0.03%' },
                    { label: 'Active Projects', value: '12' },
                    { label: 'Pending Tasks', value: '28' },
                  ].map(s => (
                    <div key={s.label} className="stat-row">
                      <span className="label">{s.label}</span>
                      <span className="value">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* ---- USERS PAGE ---- */}
        {page === 'users' && (
          <div className="table-card">
            <div className="table-toolbar">
              <h3>Team Members ({filteredUsers.length})</h3>
              <div className="search-wrap">
                {I.search}
                <input
                  className="search-input"
                  placeholder="Search users..."
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                />
              </div>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Last Active</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(u => (
                    <tr key={u.id}>
                      <td>
                        <div className="user-cell">
                          <div className="avatar-sm">{u.avatar}</div>
                          <div>
                            <div className="name">{u.name}</div>
                            <div className="email">{u.email}</div>
                          </div>
                        </div>
                      </td>
                      <td><span className={`role-badge ${u.role.toLowerCase() === 'admin' ? 'admin' : ''}`}>{u.role}</span></td>
                      <td><span className={`status-badge ${u.status.toLowerCase()}`}>{u.status}</span></td>
                      <td style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{u.lastActive}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ---- ANALYTICS PAGE ---- */}
        {page === 'analytics' && (
          <>
            <div className="metrics-grid">
              {metrics.map(m => (
                <div key={m.label} className="metric-card">
                  <div className="metric-header">
                    <span className="metric-icon">{m.icon}</span>
                    <span className={`metric-change ${m.change >= 0 ? 'up' : 'down'}`}>
                      {m.change >= 0 ? '↑' : '↓'} {Math.abs(m.change)}%
                    </span>
                  </div>
                  <div className="metric-value">{m.value}</div>
                  <div className="metric-label">{m.label}</div>
                </div>
              ))}
            </div>
            <div className="charts-row">
              <div className="chart-card">
                <div className="chart-header"><h3>Revenue Trend</h3><span>2025</span></div>
                <div className="bar-chart">
                  {revenueData.map(d => (
                    <div key={d.label} className="bar-col">
                      <div className="bar" style={{ height: `${(d.value / maxRevenue) * 100}%` }}>
                        <span className="bar-value">${(d.value / 1000).toFixed(0)}k</span>
                      </div>
                      <span className="bar-label">{d.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="chart-card">
                <div className="chart-header"><h3>Channel Mix</h3><span>Current</span></div>
                <div className="donut-chart">
                  {trafficData.map((d, i) => (
                    <div key={d.label} className="donut-item">
                      <div className="donut-color" style={{ background: chartColors[i] }} />
                      <div className="donut-info">
                        <div className="donut-label">{d.label}</div>
                        <div className="donut-bar-bg">
                          <div className="donut-bar-fill" style={{ width: `${d.value}%`, background: chartColors[i] }} />
                        </div>
                      </div>
                      <span className="donut-pct">{d.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* ---- SETTINGS PAGE ---- */}
        {page === 'settings' && (
          <div className="chart-card" style={{ maxWidth: 600 }}>
            <div className="chart-header"><h3>Account Settings</h3></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="form-group"><label>Display Name</label><input defaultValue="Sarah Chen" /></div>
              <div className="form-group"><label>Email</label><input defaultValue="sarah@company.com" /></div>
              <div className="form-group"><label>API Endpoint</label><input defaultValue="https://api.fluxboard.io/v1" /></div>
              <div className="form-group"><label>Timezone</label><input defaultValue="UTC+7 (Jakarta)" /></div>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 8 }}>
                <button className="btn btn-outline">Cancel</button>
                <button className="btn btn-primary">Save Changes</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
