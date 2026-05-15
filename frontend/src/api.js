const STORAGE_KEY = 'osasms_transactions';
let initialized = false;
let transactionsCache = null;
const defaultTransactions = [];

function loadTransactions() {
  if (!initialized) {
    localStorage.removeItem(STORAGE_KEY);
    initialized = true;
  }

  if (transactionsCache !== null) {
    return transactionsCache;
  }

  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        transactionsCache = parsed;
        return parsed;
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
  transactionsCache = [];
  return transactionsCache;
}

function saveTransactions(transactions) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

function matchFilter(value, filter) {
  if (!filter) return true;
  if (!value) return false;
  return value.toString().toLowerCase().includes(filter.toString().toLowerCase());
}

function parseDateSafe(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export async function fetchTransactions(query = {}) {
  const records = loadTransactions();
  const filtered = records.filter((item) => {
    return (
      matchFilter(item.studentName, query.studentName) &&
      matchFilter(item.studentNumber, query.studentNumber) &&
      matchFilter(item.transactionId, query.transactionId) &&
      matchFilter(item.assignedStaff, query.assignedStaff) &&
      matchFilter(item.serviceType, query.serviceType) &&
      matchFilter(item.slaStatus, query.slaStatus)
    );
  }).filter((item) => {
    const from = parseDateSafe(query.from);
    const to = parseDateSafe(query.to);
    if (!from && !to) return true;
    const created = parseDateSafe(item.createdAt);
    if (!created) return true;
    if (from && created < from) return false;
    if (to && created > new Date(to.getTime() + 24 * 60 * 60 * 1000 - 1)) return false;
    return true;
  });
  return Promise.resolve(filtered);
}

export async function createTransaction(payload) {
  const existing = loadTransactions();
  const id = Date.now();
  const now = new Date();
  const record = {
    id,
    transactionId: `OSAS-${Math.floor(100000 + Math.random() * 900000)}`,
    studentName: payload.studentName || 'Unnamed Student',
    studentNumber: payload.studentNumber || '0000-00000',
    course: payload.course || '',
    yearLevel: payload.yearLevel || '',
    contactNumber: payload.contactNumber || '',
    serviceType: payload.serviceType || 'General Request',
    assignedStaff: payload.assignedStaff || 'Unassigned',
    timeIn: payload.timeIn || null,
    timeOut: payload.timeOut || null,
    priorityLevel: payload.priorityLevel || 'Normal',
    transactionStatus: payload.transactionStatus || 'Pending',
    slaStatus: payload.slaStatus || 'Pending',
    submittedDocuments: payload.submittedDocuments || '',
    missingDocuments: payload.missingDocuments || '',
    verificationStatus: payload.verificationStatus || 'Pending',
    remarks: payload.remarks || '',
    purposeOfRequest: payload.purposeOfRequest || '',
    claimDate: payload.claimDate || null,
    numberOfCopies: payload.numberOfCopies ?? 1,
    documents: payload.documents || [],
    processingDurationMinutes: payload.timeIn && payload.timeOut ? Math.round((new Date(payload.timeOut) - new Date(payload.timeIn)) / 60000) : null,
    complianceStatus: payload.complianceStatus || 'Pending',
    metaDetails: payload.metaDetails || '',
    createdAt: now.toISOString(),
  };
  saveTransactions([record, ...existing]);
  return Promise.resolve(record);
}

export async function updateTransaction(id, payload) {
  const records = loadTransactions();
  const updated = records.map((item) => {
    if (item.id !== id) return item;
    return {
      ...item,
      ...payload,
      processingDurationMinutes: payload.timeIn && payload.timeOut ? Math.round((new Date(payload.timeOut) - new Date(payload.timeIn)) / 60000) : item.processingDurationMinutes,
    };
  });
  saveTransactions(updated);
  return Promise.resolve(updated.find((item) => item.id === id));
}

export async function fetchTransactionById(id) {
  const records = loadTransactions();
  return Promise.resolve(records.find((item) => item.id === Number(id)) || null);
}

export async function fetchDashboardSummary() {
  const records = loadTransactions();
  const today = new Date();
  const todaysTransactions = records.filter((item) => {
    const created = parseDateSafe(item.createdAt);
    return created && created.toDateString() === today.toDateString();
  });
  const serviceTypeBreakdown = records.reduce((acc, item) => {
    acc[item.serviceType] = (acc[item.serviceType] || 0) + 1;
    return acc;
  }, {});
  return Promise.resolve({
    totalTransactionsToday: todaysTransactions.length,
    pendingTransactions: records.filter((item) => item.transactionStatus === 'Pending').length,
    completedTransactions: records.filter((item) => item.transactionStatus === 'Completed').length,
    overdueTransactions: records.filter((item) => item.slaStatus === 'Overdue').length,
    serviceTypeBreakdown,
  });
}

export function clearMockData() {
  localStorage.removeItem(STORAGE_KEY);
}
