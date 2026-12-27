import { useEffect, useMemo, useState } from 'react';
import { INITIAL_USERS, ROLES, STATUSES } from './data/initialUsers';
import Sidebar from './components/Sidebar';
import UserTable from './components/UserTable';
import UserFormModal from './components/UserFormModal';
import ConfirmDeleteModal from './components/ConfirmDeleteModal';
import './App.css';

const STORAGE_KEY = 'practical8_admin_users_v2';
const PAGE_SIZE = 5;

function loadSavedUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_USERS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_USERS;
  } catch {
    return INITIAL_USERS;
  }
}

export default function App() {
  const [users, setUsers] = useState(loadSavedUsers);
  const [activeNav, setActiveNav] = useState('users');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [sortField, setSortField] = useState('joinedAt');
  const [sortDir, setSortDir] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedIds, setSelectedIds] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [deletingUser, setDeletingUser] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    } catch {
      // Ignore storage quota errors
    }
  }, [users]);

  const stats = useMemo(() => {
    const total = users.length;
    const active = users.filter((u) => u.status === 'Active').length;
    const inactive = total - active;
    const admins = users.filter((u) => u.role === 'Super Admin').length;
    return { total, active, inactive, admins };
  }, [users]);

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return users
      .filter((user) => {
        const matchesQuery =
          !q ||
          user.name.toLowerCase().includes(q) ||
          user.email.toLowerCase().includes(q) ||
          user.department.toLowerCase().includes(q);
        const matchesRole = roleFilter === 'All' || user.role === roleFilter;
        const matchesStatus =
          statusFilter === 'All' || user.status === statusFilter;
        return matchesQuery && matchesRole && matchesStatus;
      })
      .sort((a, b) => {
        const valA = String(a[sortField] || '').toLowerCase();
        const valB = String(b[sortField] || '').toLowerCase();
        if (valA < valB) return sortDir === 'asc' ? -1 : 1;
        if (valA > valB) return sortDir === 'asc' ? 1 : -1;
        return 0;
      });
  }, [users, searchQuery, roleFilter, statusFilter, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + PAGE_SIZE);

  const visibleIds = paginatedUsers.map((u) => u.id);
  const allVisibleSelected =
    visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id));

  function handleSort(field) {
    if (sortField === field) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('asc');
    }
    setCurrentPage(1);
  }

  function handleToggleSelectAll() {
    if (allVisibleSelected) {
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  }

  function handleToggleSelectOne(id) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function handleBulkStatus(nextStatus) {
    setUsers((prev) =>
      prev.map((u) =>
        selectedIds.includes(u.id) ? { ...u, status: nextStatus } : u
      )
    );
    setToastMessage(
      `Marked ${selectedIds.length} selected user(s) as ${nextStatus}.`
    );
    setSelectedIds([]);
  }

  function handleBulkDelete() {
    const count = selectedIds.length;
    setUsers((prev) => prev.filter((u) => !selectedIds.includes(u.id)));
    setSelectedIds([]);
    setToastMessage(`Removed ${count} selected user(s).`);
  }

  function handleSaveUser(userData) {
    if (userData.id) {
      setUsers((prev) =>
        prev.map((u) => (u.id === userData.id ? userData : u))
      );
      setToastMessage(`Updated "${userData.name}".`);
    } else {
      const newUser = {
        ...userData,
        id: `usr-${Date.now()}`,
      };
      setUsers((prev) => [newUser, ...prev]);
      setCurrentPage(1);
      setToastMessage(`Added "${newUser.name}" to User Management.`);
    }
    setIsFormOpen(false);
    setEditingUser(null);
  }

  function handleToggleStatus(userId) {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== userId) return u;
        const nextStatus = u.status === 'Active' ? 'Inactive' : 'Active';
        setToastMessage(`${u.name} is now ${nextStatus}.`);
        return { ...u, status: nextStatus };
      })
    );
  }

  function handleConfirmDelete(userId) {
    const target = users.find((u) => u.id === userId);
    setUsers((prev) => prev.filter((u) => u.id !== userId));
    setSelectedIds((prev) => prev.filter((id) => id !== userId));
    setDeletingUser(null);
    if (target) {
      setToastMessage(`Deleted "${target.name}".`);
    }
  }

  function handleClearFilters() {
    setSearchQuery('');
    setRoleFilter('All');
    setStatusFilter('All');
    setCurrentPage(1);
  }

  function handleResetDemo() {
    setUsers(INITIAL_USERS);
    setSelectedIds([]);
    handleClearFilters();
    setToastMessage('Restored default demo user records.');
  }

  const hasActiveFilters =
    searchQuery.trim() !== '' || roleFilter !== 'All' || statusFilter !== 'All';

  const showingFrom = filteredUsers.length === 0 ? 0 : startIndex + 1;
  const showingTo = Math.min(startIndex + PAGE_SIZE, filteredUsers.length);

  return (
    <div className="admin-layout">
      {/* Left Sidebar */}
      <Sidebar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        onLogout={() =>
          setToastMessage('Signed out of Admin session (demo preview).')
        }
        isOpenMobile={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {mobileMenuOpen && (
        <div
          className="mobile-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Right Workspace */}
      <div className="workspace">
        {/* Top White Utility Bar */}
        <header className="topbar">
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            ☰
          </button>

          <div className="topbar-right">
            <div className="notif-wrap">
              <button
                type="button"
                className="bell-btn"
                onClick={() => setNotifOpen((prev) => !prev)}
                aria-label="Notifications"
                aria-expanded={notifOpen}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" width="20" height="20" aria-hidden="true">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                <span className="notif-dot" aria-hidden="true" />
              </button>

              {notifOpen && (
                <div className="notif-popover">
                  <p className="notif-title">Recent Activity</p>
                  <p className="notif-item">
                    {stats.total} users synced in directory
                  </p>
                  <p className="notif-item">
                    {stats.admins} Super Admin account(s) active
                  </p>
                </div>
              )}
            </div>

            <div className="admin-profile">
              <span className="admin-avatar" aria-hidden="true">
                PN
              </span>
              <div className="admin-meta">
                <span className="admin-name">Admin</span>
                <span className="admin-role">Super Admin</span>
              </div>
              <span className="admin-chevron" aria-hidden="true">
                ⌄
              </span>
            </div>
          </div>
        </header>

        {/* Main Scroll Content */}
        <main className="main-content">
          {activeNav !== 'users' ? (
            <section className="placeholder-panel">
              <div className="page-head">
                <div>
                  <h1 className="page-title">
                    {activeNav.charAt(0).toUpperCase() + activeNav.slice(1)}
                  </h1>
                  <p className="page-subtitle">
                    Overview module inside the Admin Panel. Switch back to User
                    Management to manage accounts.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => setActiveNav('users')}
                >
                  Go to User Management
                </button>
              </div>
            </section>
          ) : (
            <>
              {/* Title + CTA */}
              <div className="page-head">
                <div>
                  <h1 className="page-title">User Management</h1>
                  <p className="page-subtitle">
                    Manage website users, roles and permissions.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    setEditingUser(null);
                    setIsFormOpen(true);
                  }}
                >
                  + Add New User
                </button>
              </div>

              {/* 4 KPI Cards */}
              <section className="kpi-grid" aria-label="User statistics">
                <article className="kpi-card">
                  <div className="kpi-icon kpi-blue" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" width="22" height="22">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </div>
                  <div>
                    <span className="kpi-label">Total Users</span>
                    <strong className="kpi-value">{stats.total}</strong>
                    <span className="kpi-trend trend-up">
                      ▲ +12% from last month
                    </span>
                  </div>
                </article>

                <article className="kpi-card">
                  <div className="kpi-icon kpi-green" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" width="22" height="22">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                  <div>
                    <span className="kpi-label">Active Users</span>
                    <strong className="kpi-value">{stats.active}</strong>
                    <span className="kpi-trend trend-up">
                      ▲ +8% from last month
                    </span>
                  </div>
                </article>

                <article className="kpi-card">
                  <div className="kpi-icon kpi-slate" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" width="22" height="22">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                  <div>
                    <span className="kpi-label">Inactive Users</span>
                    <strong className="kpi-value">{stats.inactive}</strong>
                    <span className="kpi-trend trend-down">
                      ▼ -4% from last month
                    </span>
                  </div>
                </article>

                <article className="kpi-card">
                  <div className="kpi-icon kpi-purple" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" width="22" height="22">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </div>
                  <div>
                    <span className="kpi-label">Administrators</span>
                    <strong className="kpi-value">{stats.admins}</strong>
                    <span className="kpi-trend trend-up">
                      ▲ +1% from last month
                    </span>
                  </div>
                </article>
              </section>

              {toastMessage && (
                <div className="toast-banner" role="status" aria-live="polite">
                  <span>{toastMessage}</span>
                  <button
                    type="button"
                    className="toast-dismiss"
                    onClick={() => setToastMessage('')}
                    aria-label="Dismiss message"
                  >
                    ✕
                  </button>
                </div>
              )}

              {/* Users Directory Card */}
              <section className="directory-card" aria-label="Users table panel">
                <search>
                  <form
                    className="toolbar"
                    onSubmit={(e) => e.preventDefault()}
                  >
                    <div className="search-wrap">
                      <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="17" height="17" aria-hidden="true">
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.3-4.3" />
                      </svg>
                      <label htmlFor="user-search" className="visually-hidden">
                        Search users by name or email
                      </label>
                      <input
                        id="user-search"
                        type="search"
                        className="search-input"
                        placeholder="Search users by name, email..."
                        value={searchQuery}
                        onChange={(e) => {
                          setSearchQuery(e.target.value);
                          setCurrentPage(1);
                        }}
                        spellCheck={false}
                      />
                    </div>

                    <div className="toolbar-controls">
                      <label htmlFor="role-filter" className="visually-hidden">
                        Filter by role
                      </label>
                      <select
                        id="role-filter"
                        className="filter-select"
                        value={roleFilter}
                        onChange={(e) => {
                          setRoleFilter(e.target.value);
                          setCurrentPage(1);
                        }}
                      >
                        <option value="All">All Roles</option>
                        {ROLES.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>

                      <label htmlFor="status-filter" className="visually-hidden">
                        Filter by status
                      </label>
                      <select
                        id="status-filter"
                        className="filter-select"
                        value={statusFilter}
                        onChange={(e) => {
                          setStatusFilter(e.target.value);
                          setCurrentPage(1);
                        }}
                      >
                        <option value="All">All Statuses</option>
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        className={`btn-filters ${showAdvancedFilters ? 'active' : ''}`}
                        onClick={() => setShowAdvancedFilters((prev) => !prev)}
                      >
                        Filters
                      </button>
                    </div>
                  </form>
                </search>

                {showAdvancedFilters && (
                  <div className="extra-filters-bar">
                    <span>
                      Sorted by <strong>{sortField}</strong> ({sortDir})
                    </span>
                    <div className="extra-filter-actions">
                      {hasActiveFilters && (
                        <button
                          type="button"
                          className="btn-link"
                          onClick={handleClearFilters}
                        >
                          Clear Filters
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn-link"
                        onClick={handleResetDemo}
                      >
                        Reset Demo Data
                      </button>
                    </div>
                  </div>
                )}

                {selectedIds.length > 0 && (
                  <div className="bulk-bar">
                    <span>{selectedIds.length} user(s) selected</span>
                    <div className="bulk-actions">
                      <button
                        type="button"
                        className="btn-sm"
                        onClick={() => handleBulkStatus('Active')}
                      >
                        Activate
                      </button>
                      <button
                        type="button"
                        className="btn-sm"
                        onClick={() => handleBulkStatus('Inactive')}
                      >
                        Deactivate
                      </button>
                      <button
                        type="button"
                        className="btn-sm danger"
                        onClick={handleBulkDelete}
                      >
                        Delete Selected
                      </button>
                    </div>
                  </div>
                )}

                <UserTable
                  users={paginatedUsers}
                  selectedIds={selectedIds}
                  allVisibleSelected={allVisibleSelected}
                  onToggleSelectAll={handleToggleSelectAll}
                  onToggleSelectOne={handleToggleSelectOne}
                  sortField={sortField}
                  sortDir={sortDir}
                  onSort={handleSort}
                  onEdit={(u) => {
                    setEditingUser(u);
                    setIsFormOpen(true);
                  }}
                  onToggleStatus={handleToggleStatus}
                  onDeleteRequest={setDeletingUser}
                  onClearFilters={handleClearFilters}
                  hasActiveFilters={hasActiveFilters}
                />

                {/* Pagination Footer */}
                <div className="table-footer">
                  <span className="showing-text">
                    Showing {showingFrom}-{showingTo} of {filteredUsers.length}{' '}
                    users
                  </span>

                  <div className="pagination" role="navigation" aria-label="Table pagination">
                    <button
                      type="button"
                      className="page-btn"
                      disabled={safePage === 1}
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      aria-label="Previous page"
                    >
                      ‹
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (pageNum) => (
                        <button
                          key={pageNum}
                          type="button"
                          className={`page-btn ${
                            safePage === pageNum ? 'active' : ''
                          }`}
                          onClick={() => setCurrentPage(pageNum)}
                        >
                          {pageNum}
                        </button>
                      )
                    )}

                    <button
                      type="button"
                      className="page-btn"
                      disabled={safePage === totalPages}
                      onClick={() =>
                        setCurrentPage((p) => Math.min(totalPages, p + 1))
                      }
                      aria-label="Next page"
                    >
                      ›
                    </button>
                  </div>
                </div>
              </section>
            </>
          )}
        </main>
      </div>

      <UserFormModal
        key={editingUser?.id || (isFormOpen ? 'create' : 'idle')}
        isOpen={isFormOpen}
        editingUser={editingUser}
        existingUsers={users}
        onSave={handleSaveUser}
        onClose={() => {
          setIsFormOpen(false);
          setEditingUser(null);
        }}
      />

      <ConfirmDeleteModal
        user={deletingUser}
        onConfirm={handleConfirmDelete}
        onClose={() => setDeletingUser(null)}
      />
    </div>
  );
}
