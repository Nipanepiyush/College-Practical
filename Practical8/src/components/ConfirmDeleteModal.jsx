import { useEffect, useRef } from 'react';

export default function ConfirmDeleteModal({ user, onConfirm, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (user && !dialog.open) {
      dialog.showModal();
    } else if (!user && dialog.open) {
      dialog.close();
    }
  }, [user]);

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog modal-dialog-sm"
      aria-labelledby="delete-modal-title"
      closedby="any"
      onClose={onClose}
    >
      <div className="modal-content">
        <h1 id="delete-modal-title" className="modal-title">
          Remove User?
        </h1>
        <p className="confirm-text">
          Are you sure you want to remove{' '}
          <strong>{user?.name || 'this user'}</strong> ({user?.email}) from the
          directory? This action cannot be undone.
        </p>

        <div className="modal-footer">
          <button
            type="button"
            className="btn-outline"
            autoFocus
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn-danger-solid"
            onClick={() => onConfirm(user.id)}
          >
            Delete User
          </button>
        </div>
      </div>
    </dialog>
  );
}
