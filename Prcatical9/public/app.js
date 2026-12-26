const dbPill = document.getElementById('db-pill');
const dbStatusText = document.getElementById('db-status-text');
const reconnectBtn = document.getElementById('reconnect-btn');
const dbHelpBanner = document.getElementById('db-help-banner');
const feedbackBanner = document.getElementById('feedback-banner');

const formHeading = document.getElementById('form-heading');
const studentForm = document.getElementById('student-form');
const nameInput = document.getElementById('student-name');
const rollInput = document.getElementById('student-roll');
const emailInput = document.getElementById('student-email');
const deptInput = document.getElementById('student-dept');
const yearInput = document.getElementById('student-year');
const submitBtn = document.getElementById('submit-btn');
const cancelEditBtn = document.getElementById('cancel-edit-btn');

const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const recordCountEl = document.getElementById('record-count');
const tbody = document.getElementById('students-tbody');
const emptyState = document.getElementById('empty-state');

let editingId = null;

function showFeedback(message, isError = false) {
  feedbackBanner.textContent = message;
  feedbackBanner.classList.toggle('is-error', isError);
  feedbackBanner.hidden = false;
}

function clearFeedback() {
  feedbackBanner.hidden = true;
  feedbackBanner.textContent = '';
}

async function checkDatabaseHealth() {
  try {
    const res = await fetch('/api/health');
    const data = await res.json();

    dbPill.classList.remove('is-checking', 'is-connected', 'is-disconnected');
    if (data.connected) {
      dbPill.classList.add('is-connected');
      dbStatusText.textContent = `MongoDB Connected (${data.database})`;
      reconnectBtn.hidden = true;
      dbHelpBanner.hidden = true;
      return true;
    }

    dbPill.classList.add('is-disconnected');
    dbStatusText.textContent = 'MongoDB Disconnected';
    reconnectBtn.hidden = false;
    dbHelpBanner.hidden = false;
    return false;
  } catch {
    dbPill.classList.remove('is-checking', 'is-connected');
    dbPill.classList.add('is-disconnected');
    dbStatusText.textContent = 'Server Unreachable';
    reconnectBtn.hidden = false;
    return false;
  }
}

function resetFormMode() {
  editingId = null;
  studentForm.reset();
  yearInput.value = 'SE';
  formHeading.textContent = 'Add Student Record';
  submitBtn.textContent = 'Save to MongoDB';
  cancelEditBtn.hidden = true;
}

function startEditing(student) {
  editingId = student._id;
  nameInput.value = student.name;
  rollInput.value = student.rollNo;
  emailInput.value = student.email;
  deptInput.value = student.department;
  yearInput.value = student.year;

  formHeading.textContent = `Edit Student (${student.rollNo})`;
  submitBtn.textContent = 'Update Record';
  cancelEditBtn.hidden = false;
  nameInput.focus();
}

function renderStudents(students) {
  tbody.innerHTML = '';
  recordCountEl.textContent = `${students.length} document${
    students.length === 1 ? '' : 's'
  } in collection`;

  if (students.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  students.forEach((student) => {
    const tr = document.createElement('tr');

    const rollTd = document.createElement('td');
    rollTd.textContent = student.rollNo;

    const studentTh = document.createElement('th');
    studentTh.scope = 'row';
    const metaDiv = document.createElement('div');
    metaDiv.className = 'student-meta';
    const nameSpan = document.createElement('span');
    nameSpan.textContent = student.name;
    const emailSpan = document.createElement('span');
    emailSpan.className = 'student-email';
    emailSpan.textContent = student.email;
    metaDiv.append(nameSpan, emailSpan);
    studentTh.appendChild(metaDiv);

    const deptTd = document.createElement('td');
    deptTd.textContent = student.department;

    const yearTd = document.createElement('td');
    const yearPill = document.createElement('span');
    yearPill.className = 'year-pill';
    yearPill.textContent = student.year;
    yearTd.appendChild(yearPill);

    const actionsTd = document.createElement('td');
    const actionsWrap = document.createElement('div');
    actionsWrap.className = 'row-actions';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'btn-row';
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => startEditing(student));

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn-row danger';
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () => deleteStudent(student));

    actionsWrap.append(editBtn, delBtn);
    actionsTd.appendChild(actionsWrap);

    tr.append(rollTd, studentTh, deptTd, yearTd, actionsTd);
    tbody.appendChild(tr);
  });
}

async function fetchStudents(query = '') {
  try {
    const url = query
      ? `/api/students?q=${encodeURIComponent(query)}`
      : '/api/students';
    const res = await fetch(url);
    const data = await res.json();

    if (!res.ok) {
      renderStudents([]);
      if (res.status !== 503) {
        showFeedback(data.error || 'Failed to load records.', true);
      }
      return;
    }

    renderStudents(data);
  } catch {
    renderStudents([]);
  }
}

async function deleteStudent(student) {
  clearFeedback();
  try {
    const res = await fetch(`/api/students/${student._id}`, {
      method: 'DELETE',
    });
    const data = await res.json();
    if (!res.ok) {
      showFeedback(data.error || 'Unable to delete record.', true);
      return;
    }
    if (editingId === student._id) {
      resetFormMode();
    }
    showFeedback(`Deleted "${student.name}" from MongoDB.`);
    await fetchStudents(searchInput.value.trim());
  } catch {
    showFeedback('Network error while deleting record.', true);
  }
}

studentForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearFeedback();

  const payload = {
    name: nameInput.value.trim(),
    rollNo: rollInput.value.trim(),
    email: emailInput.value.trim(),
    department: deptInput.value,
    year: yearInput.value,
  };

  submitBtn.disabled = true;
  try {
    const isUpdate = Boolean(editingId);
    const url = isUpdate ? `/api/students/${editingId}` : '/api/students';
    const method = isUpdate ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();

    if (!res.ok) {
      showFeedback(data.error || 'Could not save record to MongoDB.', true);
      return;
    }

    showFeedback(
      isUpdate
        ? `Updated "${data.name}" in MongoDB.`
        : `Saved "${data.name}" to MongoDB.`
    );
    resetFormMode();
    await fetchStudents(searchInput.value.trim());
  } catch {
    showFeedback('Unable to reach backend server.', true);
  } finally {
    submitBtn.disabled = false;
  }
});

cancelEditBtn.addEventListener('click', resetFormMode);

searchForm.addEventListener('submit', (e) => e.preventDefault());
searchInput.addEventListener('input', () => {
  fetchStudents(searchInput.value.trim());
});

reconnectBtn.addEventListener('click', async () => {
  clearFeedback();
  reconnectBtn.disabled = true;
  reconnectBtn.textContent = 'Connecting...';
  try {
    const res = await fetch('/api/health/reconnect', { method: 'POST' });
    const data = await res.json();
    await checkDatabaseHealth();
    if (data.connected) {
      showFeedback('Connected to MongoDB successfully!');
      await fetchStudents(searchInput.value.trim());
    } else {
      showFeedback(
        data.error || 'Still unable to connect to MongoDB.',
        true
      );
    }
  } finally {
    reconnectBtn.disabled = false;
    reconnectBtn.textContent = 'Retry Connection';
  }
});

// Initial load
(async () => {
  const connected = await checkDatabaseHealth();
  if (connected) {
    await fetchStudents();
  } else {
    renderStudents([]);
  }
})();
