import { useEffect, useRef, useState } from 'react';
import { ROLES, STATUSES } from '../data/initialUsers';

const AVATAR_COLORS = ['#6366f1', '#0ea5e9', '#f59e0b', '#10b981', '#ec4899', '#5b44f2'];

export default function UserFormModal({
  isOpen,
  editingUser,
  existingUsers,
  onSave,
  onClose,
}) {
  const dialogRef = useRef(null);
  const [name, setName] = useState(editingUser?.name || '');
  const [email, setEmail] = useState(editingUser?.email || '');
  const [role, setRole] = useState(editingUser?.role || 'User');
  const [department, setDepartment] = useState(editingUser?.department || '');
  const [status, setStatus] = useState(editingUser?.status || 'Active');
  const [error, setError] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  function handleSubmit(event) {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanDept = department.trim() || 'General';

    if (!cleanName || !cleanEmail) {
      setError('Full name and email address are required.');
      return;
    }

    const isDuplicate = existingUsers.some(
      (item) =>
        item.email.toLowerCase() === cleanEmail && item.id !== editingUser?.id
    );
    if (isDuplicate) {
      setError('A user with this email address already exists.');
      return;
    }

    const randomColor =
      AVATAR_COLORS[cleanName.length % AVATAR_COLORS.length];

    onSave({
      id: editingUser?.id,
      name: cleanName,
      email: cleanEmail,
      role,
      department: cleanDept,
      status,
      joinedAt:
        editingUser?.joinedAt || new Date().toISOString().slice(0, 10),
      avatarColor: editingUser?.avatarColor || randomColor,
    });
  }

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog"
      aria-labelledby="user-modal-title"
      closedby="any"
      onClose={onClose}
    >
      <div className="modal-content">
        <div className="modal-header">
          <h1 id="user-modal-title" className="modal-title">
            {editingUser ? 'Edit User' : 'Add New User'}
          </h1>
          <button
            type="button"
            className="btn-icon-close"
            onClick={onClose}
            aria-label="Close dialog"
          >
            ✕
          </button>
        </div>

        {error && (
          <div className="form-error" role="alert" aria-live="polite">
            {error}
          </div>
        )}

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="user-name" className="form-label">
              Full Name <span className="req-star" aria-hidden="true">*</span>
            </label>
            <input
              id="user-name"
              name="name"
              type="text"
              className="form-input"
              placeholder="e.g., Sarah Johnson"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              autoFocus
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="user-email" className="form-label">
              Email Address <span className="req-star" aria-hidden="true">*</span>
            </label>
            <input
              id="user-email"
              name="email"
              type="email"
              className="form-input"
              placeholder="sarah@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              spellCheck={false}
              required
            />
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label htmlFor="user-role" className="form-label">
                Role
              </label>
              <select
                id="user-role"
                name="role"
                className="form-input"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="user-status" className="form-label">
                Status
              </label>
              <select
                id="user-status"
                name="status"
                className="form-input"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="user-dept" className="form-label">
              Department
            </label>
            <input
              id="user-dept"
              name="department"
              type="text"
              className="form-input"
              placeholder="e.g., Engineering"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            />
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {editingUser ? 'Save Changes' : 'Add User'}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
