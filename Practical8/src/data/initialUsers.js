export const ROLES = ['Super Admin', 'Editor', 'Moderator', 'User'];
export const STATUSES = ['Active', 'Inactive'];

export const INITIAL_USERS = [
  {
    id: 'usr-101',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@example.com',
    role: 'Super Admin',
    department: 'Administration',
    status: 'Active',
    joinedAt: '2024-03-12',
    avatarColor: '#6366f1',
  },
  {
    id: 'usr-102',
    name: 'Michael Chen',
    email: 'michael.chen@example.com',
    role: 'Editor',
    department: 'Editorial',
    status: 'Active',
    joinedAt: '2024-03-10',
    avatarColor: '#0ea5e9',
  },
  {
    id: 'usr-103',
    name: 'Emily Davis',
    email: 'emily.davis@example.com',
    role: 'Moderator',
    department: 'Community',
    status: 'Active',
    joinedAt: '2024-03-08',
    avatarColor: '#f59e0b',
  },
  {
    id: 'usr-104',
    name: 'James Wilson',
    email: 'james.wilson@example.com',
    role: 'User',
    department: 'Engineering',
    status: 'Active',
    joinedAt: '2024-03-05',
    avatarColor: '#10b981',
  },
  {
    id: 'usr-105',
    name: 'Lisa Rodriguez',
    email: 'lisa.rodriguez@example.com',
    role: 'User',
    department: 'Marketing',
    status: 'Inactive',
    joinedAt: '2024-03-01',
    avatarColor: '#ec4899',
  },
  {
    id: 'usr-106',
    name: 'Piyush Nipane',
    email: 'piyush.nipane@example.com',
    role: 'Super Admin',
    department: 'Computer Engineering',
    status: 'Active',
    joinedAt: '2024-02-26',
    avatarColor: '#5b44f2',
  },
  {
    id: 'usr-107',
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    role: 'Editor',
    department: 'Design',
    status: 'Active',
    joinedAt: '2024-02-20',
    avatarColor: '#8b5cf6',
  },
  {
    id: 'usr-108',
    name: 'Rahul Verma',
    email: 'rahul.verma@example.com',
    role: 'Moderator',
    department: 'Support',
    status: 'Active',
    joinedAt: '2024-02-15',
    avatarColor: '#14b8a6',
  },
  {
    id: 'usr-109',
    name: 'Ananya Deshmukh',
    email: 'ananya.d@example.com',
    role: 'User',
    department: 'Operations',
    status: 'Inactive',
    joinedAt: '2024-02-11',
    avatarColor: '#f43f5e',
  },
  {
    id: 'usr-110',
    name: 'David Kim',
    email: 'david.kim@example.com',
    role: 'Editor',
    department: 'Content',
    status: 'Active',
    joinedAt: '2024-02-04',
    avatarColor: '#3b82f6',
  },
  {
    id: 'usr-111',
    name: 'Sophia Patel',
    email: 'sophia.patel@example.com',
    role: 'User',
    department: 'Product',
    status: 'Active',
    joinedAt: '2024-01-29',
    avatarColor: '#06b6d4',
  },
  {
    id: 'usr-112',
    name: 'Karan Mehta',
    email: 'karan.mehta@example.com',
    role: 'User',
    department: 'Sales',
    status: 'Inactive',
    joinedAt: '2024-01-19',
    avatarColor: '#64748b',
  },
];

export function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function formatJoinedDate(isoDate) {
  if (!isoDate) return '—';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  });
}
