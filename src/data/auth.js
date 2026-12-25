const AUTH_SALT = 'mx-preschool-2026:';
const SESSION_KEY = 'mx-auth-session-v1';
const FAIL_KEY = 'mx-auth-fails-v1';
const MAX_ATTEMPTS = 5;
const LOCK_MS = 30 * 1000;

const ACCOUNTS = [
  {
    username: 'admin',
    name: 'Ms. Trang Vũ',
    role: 'Quản lý chuyên môn',
    hash: 'd74ff137937e8fa3757e2b9f79545a1fdfb24678cee16d71133c212246635604',
  },
  {
    username: 'giaovien',
    name: 'Giáo viên Mầm Xanh',
    role: 'Giáo viên chủ nhiệm',
    hash: 'aab1a0e6a121f607261eff3c27141aa8d8643c0a941a7a95e123df74b2be53da',
  },
];

async function sha256Hex(text) {
  const bytes = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function getLockState() {
  try {
    const raw = JSON.parse(localStorage.getItem(FAIL_KEY) || '{}');
    const now = Date.now();
    if (raw.lockedUntil && raw.lockedUntil > now) {
      return {
        locked: true,
        remainingSec: Math.ceil((raw.lockedUntil - now) / 1000),
      };
    }
    return { locked: false, remainingSec: 0, count: raw.count || 0 };
  } catch {
    return { locked: false, remainingSec: 0, count: 0 };
  }
}

function recordFailure() {
  try {
    const cur = getLockState();
    const count = (cur.count || 0) + 1;
    const lockedUntil = count >= MAX_ATTEMPTS ? Date.now() + LOCK_MS : 0;
    localStorage.setItem(
      FAIL_KEY,
      JSON.stringify({ count: lockedUntil ? 0 : count, lockedUntil })
    );
  } catch {}
}

function clearFailure() {
  try {
    localStorage.removeItem(FAIL_KEY);
  } catch {}
}

export function getStoredSession() {
  for (const store of [sessionStorage, localStorage]) {
    try {
      const raw = store.getItem(SESSION_KEY);
      if (!raw) continue;
      const parsed = JSON.parse(raw);
      if (parsed?.username && parsed?.expiresAt > Date.now()) {
        return parsed;
      }
      store.removeItem(SESSION_KEY);
    } catch {}
  }
  return null;
}

export function clearSession() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(SESSION_KEY);
  } catch {}
}

export async function authenticate(username, password, remember = false) {
  const lock = getLockState();
  if (lock.locked) {
    return {
      ok: false,
      error: `Bạn đã nhập sai quá nhiều lần. Vui lòng thử lại sau ${lock.remainingSec} giây.`,
    };
  }

  const normalizedUser = String(username || '').trim().toLowerCase();
  const acc = ACCOUNTS.find((a) => a.username === normalizedUser);
  const digest = await sha256Hex(`${AUTH_SALT}${password || ''}`);

  if (!acc || acc.hash !== digest) {
    recordFailure();
    const nextLock = getLockState();
    if (nextLock.locked) {
      return {
        ok: false,
        error: `Sai thông tin đăng nhập. Tạm khóa ${nextLock.remainingSec} giây để bảo vệ tài khoản.`,
      };
    }
    return {
      ok: false,
      error: 'Tên đăng nhập hoặc mật khẩu không chính xác.',
    };
  }

  clearFailure();
  const session = {
    username: acc.username,
    name: acc.name,
    role: acc.role,
    expiresAt: Date.now() + (remember ? 7 * 24 * 60 * 60 * 1000 : 12 * 60 * 60 * 1000),
  };

  try {
    const store = remember ? localStorage : sessionStorage;
    store.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {}

  return { ok: true, user: session };
}
