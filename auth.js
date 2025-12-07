// ================================
// 認証情報の保存（ブラウザ側）
// ================================
const AUTH_STORAGE_KEY = 'gamified_task_user';

function getCurrentUser() {
  const userJson = localStorage.getItem(AUTH_STORAGE_KEY);
  if (!userJson) return null;
  try {
    return JSON.parse(userJson);
  } catch (e) {
    console.error('Failed to parse user data:', e);
    return null;
  }
}

function saveCurrentUser(user) {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
}

function logout() {
  localStorage.removeItem(AUTH_STORAGE_KEY);
  window.location.href = 'login.html';
}

function requireAuth() {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = 'login.html';
    return null;
  }
  return user;
}

// ================================
// パスワードハッシュ（SHA-256）
// ================================
async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

// ================================
// Supabase: ユーザー登録
// ================================
async function register(username, email, password) {
  try {
    // メール重複チェック
    const existingUsers = await sbRequest('users', {
      method: 'GET',
      query: `email=eq.${encodeURIComponent(email)}`,
    });

    if (existingUsers && existingUsers.length > 0) {
      throw new Error('このメールアドレスは既に登録されています');
    }

    const hashedPassword = await hashPassword(password);

    const newUser = {
      username,
      email,
      password: hashedPassword,
      // ゲーミフィケーション用の初期値
      level: 0,
      total_exp: 0,
      total_achievement_rate: 0,
      consecutive_days: 0,
      last_achievement_date: null,
      avatar_skin: 'default',
      total_goals_set: 0,
      total_goals_achieved: 0,
    };

    const inserted = await sbRequest('users', {
      method: 'POST',
      body: newUser,
    });

    const createdUser = inserted && inserted[0];
    if (!createdUser) {
      throw new Error('ユーザー作成に失敗しました');
    }

    delete createdUser.password;
    saveCurrentUser(createdUser);

    return createdUser;
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
}

// ================================
// Supabase: ログイン
// ================================
async function login(email, password) {
  try {
    const hashedPassword = await hashPassword(password);

    const users = await sbRequest('users', {
      method: 'GET',
      query:
        `email=eq.${encodeURIComponent(email)}` +
        `&password=eq.${encodeURIComponent(hashedPassword)}`,
    });

    if (!users || users.length === 0) {
      throw new Error('メールアドレスまたはパスワードが正しくありません');
    }

    const user = users[0];
    delete user.password;
    saveCurrentUser(user);

    return user;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
}

// ================================
// ユーザー情報更新
// ================================
async function updateUser(userId, updates) {
  try {
    const updated = await sbRequest('users', {
      method: 'PATCH',
      query: `id=eq.${encodeURIComponent(userId)}`,
      body: updates,
    });

    const user = updated && updated[0];
    if (!user) {
      throw new Error('ユーザー更新に失敗しました');
    }

    delete user.password;
    saveCurrentUser(user);

    return user;
  } catch (error) {
    console.error('Update user error:', error);
    throw error;
  }
}

// Node.js 用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    getCurrentUser,
    saveCurrentUser,
    logout,
    requireAuth,
    register,
    login,
    updateUser,
  };
}
