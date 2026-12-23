import { useState } from 'react';
import { formatJoinedDate, getInitials } from '../data/initialUsers';

export default function UserTable({
  users,
  selectedIds,
  allVisibleSelected,
  onToggleSelectAll,
  onToggleSelectOne,
  sortField,
  sortDir,
  onSort,
  onEdit,
  onToggleStatus,
  onDeleteRequest,
  onClearFilters,
  hasActiveFilters,
}) {
  const [openMenuId, setOpenMenuId] = useState(null);

  if (users.length === 0) {
    return (
      <div className="empty-state">
        <h2>No matching users found</h2>
        <p>
          {hasActiveFilters
            ? 'Try adjusting your search query, role, or status filter.'
            : 'Add your first user to get started.'}
        </p>
        {hasActiveFilters && (
          <button type="button" className="btn-outline" onClick={onClearFilters}>
            Clear filters
          </button>
        )}
      </div>
    );
  }

  const getSortIcon = (field) => {
    if (sortField !== field) return '⌄';
    return sortDir === 'asc' ? '⌃' : '⌄';
  };

  const getRoleClass = (role) =>
    role.toLowerCase().replace(/\s+/g, '-');

  return (
    <div
      tabIndex={0}
      role="region"
      aria-labelledby="users-table-caption"
      className="table-wrapper"
    >
      <table className="users-table">
        <caption id="users-table-caption" className="visually-hidden">
          Admin panel user management directory
        </caption>
        <thead>
          <tr>
            <th scope="col" className="checkbox-col">
              <input
                type="checkbox"
                aria-label="Select all visible users"
                checked={allVisibleSelected}
                onChange={onToggleSelectAll}
              />
            </th>
            <th scope="col">
              <button
                type="button"
                className="sort-btn"
                onClick={() => onSort('name')}
              >
                User <span aria-hidden="true">{getSortIcon('name')}</span>
              </button>
            </th>
            <th scope="col">
              <button
                type="button"
                className="sort-btn"
                onClick={() => onSort('email')}
              >
                Email <span aria-hidden="true">{getSortIcon('email')}</span>
              </button>
            </th>
            <th scope="col">
              <button
                type="button"
                className="sort-btn"
                onClick={() => onSort('role')}
              >
                Role <span aria-hidden="true">{getSortIcon('role')}</span>
              </button>
            </th>
            <th scope="col">Status</th>
            <th scope="col">
              <button
                type="button"
                className="sort-btn"
                onClick={() => onSort('joinedAt')}
              >
                Joined <span aria-hidden="true">{getSortIcon('joinedAt')}</span>
              </button>
            </th>
            <th scope="col" className="actions-col">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => {
            const isSelected = selectedIds.includes(user.id);
            const isMenuOpen = openMenuId === user.id;

            return (
              <tr key={user.id} className={isSelected ? 'row-selected' : ''}>
                <td className="checkbox-cell">
                  <input
                    type="checkbox"
                    aria-label={`Select ${user.name}`}
                    checked={isSelected}
                    onChange={() => onToggleSelectOne(user.id)}
                  />
                </td>
                <th scope="row" className="user-cell">
                  <div className="user-identity">
                    <span
                      className="avatar-circle"
                      style={{ backgroundColor: user.avatarColor || '#5b44f2' }}
                      aria-hidden="true"
                    >
                      {getInitials(user.name)}
                    </span>
                    <span className="user-name">{user.name}</span>
                  </div>
                </th>
                <td className="email-cell">{user.email}</td>
                <td>
                  <span className={`role-badge role-${getRoleClass(user.role)}`}>
                    {user.role === 'Super Admin' && (
                      <span className="crown-glyph" aria-hidden="true">
                        ♔
                      </span>
                    )}
                    {user.role}
                  </span>
                </td>
                <td>
                  <button
                    type="button"
                    className={`status-badge status-${user.status.toLowerCase()}`}
                    onClick={() => onToggleStatus(user.id)}
                    title={`Click to set ${
                      user.status === 'Active' ? 'Inactive' : 'Active'
                    }`}
                  >
                    <span className="status-dot" aria-hidden="true" />
                    {user.status}
                  </button>
                </td>
                <td className="joined-cell">{formatJoinedDate(user.joinedAt)}</td>
                <td className="actions-cell">
                  <div className="action-menu-wrap">
                    <button
                      type="button"
                      className="btn-dots"
                      aria-expanded={isMenuOpen}
                      aria-label={`Actions for ${user.name}`}
                      onClick={() =>
                        setOpenMenuId((prev) => (prev === user.id ? null : user.id))
                      }
                    >
                      •••
                    </button>

                    {isMenuOpen && (
                      <div className="row-dropdown" role="menu">
                        <button
                          type="button"
                          role="menuitem"
                          className="dropdown-item"
                          onClick={() => {
                            setOpenMenuId(null);
                            onEdit(user);
                          }}
                        >
                          Edit User
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          className="dropdown-item"
                          onClick={() => {
                            setOpenMenuId(null);
                            onToggleStatus(user.id);
                          }}
                        >
                          Mark {user.status === 'Active' ? 'Inactive' : 'Active'}
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          className="dropdown-item danger"
                          onClick={() => {
                            setOpenMenuId(null);
                            onDeleteRequest(user);
                          }}
                        >
                          Delete User
                        </button>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
