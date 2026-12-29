import { buildSeedData, MOCK_SCHEMA_VERSION } from './mockData';

const STORAGE_KEY = 'dreamit_mock_store_v1';
const SESSION_KEY = 'dreamit_demo_session_v1';

let memoryStore = null;

function canUseStorage() {
  try {
    return typeof window !== 'undefined' && Boolean(window.localStorage);
  } catch {
    return false;
  }
}

export function loadStore() {
  if (canUseStorage()) {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.version === MOCK_SCHEMA_VERSION && Array.isArray(parsed.students)) {
          memoryStore = parsed;
          return memoryStore;
        }
      }
    } catch {
      // Fallback to reseeding if corrupted
    }
  }
  const seeded = buildSeedData();
  saveStore(seeded);
  return seeded;
}

export function saveStore(data) {
  memoryStore = data;
  if (canUseStorage()) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      console.warn('DreamIT: Unable to persist mock store to LocalStorage.', err);
    }
  }
  return memoryStore;
}

export function getStore() {
  if (!memoryStore) {
    return loadStore();
  }
  return memoryStore;
}

export function updateStore(updater) {
  const current = getStore();
  const draft = structuredClone(current);
  const returned = updater(draft);
  return saveStore(returned !== undefined ? returned : draft);
}

export function resetMockStore() {
  const fresh = buildSeedData();
  return saveStore(fresh);
}

export function saveDemoSession(user, remember = true) {
  if (!user) {
    clearDemoSession();
    return;
  }
  // Never store passwords or sensitive credentials in browser storage.
  const safeUser = {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    studentId: user.studentId,
    recruiterId: user.recruiterId,
    companyId: user.companyId,
    companyName: user.companyName,
    designation: user.designation,
    approvalStatus: user.approvalStatus,
    remember: Boolean(remember),
  };
  if (canUseStorage()) {
    try {
      const serialized = JSON.stringify(safeUser);
      if (remember) {
        window.localStorage.setItem(SESSION_KEY, serialized);
        window.sessionStorage?.removeItem(SESSION_KEY);
      } else {
        window.sessionStorage?.setItem(SESSION_KEY, serialized);
        window.localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // Ignore storage failures
    }
  }
}

export function loadDemoSession() {
  if (!canUseStorage()) return null;
  try {
    const raw =
      window.localStorage.getItem(SESSION_KEY) ||
      window.sessionStorage?.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearDemoSession() {
  if (!canUseStorage()) return;
  try {
    window.localStorage.removeItem(SESSION_KEY);
    window.sessionStorage?.removeItem(SESSION_KEY);
  } catch {
    // Ignore storage failures
  }
}

export function generateId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}
