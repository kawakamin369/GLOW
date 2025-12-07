// API通信管理 (Supabase REST API 版)

// =====================================================
// Supabase 設定
// ここをあなたのプロジェクト情報に書き換えてください
// =====================================================
const SUPABASE_URL = 'https://mljkkvrowyhozjuutdgz.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1samtrdnJvd3lob3pqdXV0ZGd6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUwMDU5MzgsImV4cCI6MjA4MDU4MTkzOH0.Qd9fU8EENrFCBpfqFciqIOzdIlPpwrs0tprRyvHBHVI';

// ================================
// 共通リクエストヘルパー
// ================================
async function sbRequest(
  table,
  {
    method = 'GET',
    query = '',
    body = null,
  } = {}
) {
  let url = `${SUPABASE_URL}/rest/v1/${table}`;

  const params = [];

  if (method === 'GET') {
    params.push('select=*');
  }

  if (query) {
    params.push(query.replace(/^\?/, ''));
  }

  if (params.length > 0) {
    url += '?' + params.join('&');
  }

  const headers = {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
  };

  if (body !== null) {
    headers['Content-Type'] = 'application/json';
    headers['Prefer'] = 'return=representation';
  }

  const res = await fetch(url, {
    method,
    headers,
    body: body !== null ? JSON.stringify(body) : null,
  });

  const text = await res.text();

  if (!res.ok) {
    console.error('Supabase error:', res.status, text);
    throw new Error(`Supabase request failed: ${res.status}`);
  }

  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch (e) {
    console.error('JSON parse error:', e, text);
    throw e;
  }
}

// ================================
// プロジェクト API
// ================================
const ProjectAPI = {
  async getAll(userId) {
    const data = await sbRequest('projects', {
      method: 'GET',
      query: `user_id=eq.${encodeURIComponent(userId)}&order=created_at.desc`,
    });
    return data || [];
  },

  async create(project) {
    const result = await sbRequest('projects', {
      method: 'POST',
      body: project,
    });
    return result && result[0];
  },

  async update(projectId, updates) {
    const result = await sbRequest('projects', {
      method: 'PATCH',
      query: `id=eq.${encodeURIComponent(projectId)}`,
      body: updates,
    });
    return result && result[0];
  },

  async delete(projectId) {
    await sbRequest('projects', {
      method: 'DELETE',
      query: `id=eq.${encodeURIComponent(projectId)}`,
    });
  },
};

// ================================
// 目標（goals）API
// ================================
const GoalAPI = {
  async getAll(userId, type = null) {
    const params = [`user_id=eq.${encodeURIComponent(userId)}`];
    if (type) params.push(`type=eq.${encodeURIComponent(type)}`);
    params.push('order=created_at.desc');

    const data = await sbRequest('goals', {
      method: 'GET',
      query: params.join('&'),
    });
    return data || [];
  },

  async create(goal) {
    const result = await sbRequest('goals', {
      method: 'POST',
      body: goal,
    });
    return result && result[0];
  },

  async update(goalId, updates) {
    const result = await sbRequest('goals', {
      method: 'PATCH',
      query: `id=eq.${encodeURIComponent(goalId)}`,
      body: updates,
    });
    return result && result[0];
  },

  async delete(goalId) {
    await sbRequest('goals', {
      method: 'DELETE',
      query: `id=eq.${encodeURIComponent(goalId)}`,
    });
  },
};

// ================================
// タスク API
// ================================
const TaskAPI = {
  async getAll(userId, date = null) {
    const data = await sbRequest('tasks', {
      method: 'GET',
      query: `user_id=eq.${encodeURIComponent(userId)}&order=date.asc`,
    });

    let tasks = data || [];

    // 日付指定がある場合はフロント側でフィルタ
    if (date) {
      tasks = tasks.filter((t) => {
        if (!t.date) return false;
        const d = new Date(t.date).toISOString().split('T')[0];
        return d === date;
      });
    }

    return tasks;
  },

  async create(task) {
    // editable_until を自動計算（その日の10:00まで編集可）
    const taskDate = new Date(task.date);
    const editableUntil = new Date(taskDate);
    editableUntil.setHours(10, 0, 0, 0);

    const payload = {
      ...task,
      editable_until: editableUntil.toISOString(),
      is_expired: false,
      is_completed: false,
    };

    const result = await sbRequest('tasks', {
      method: 'POST',
      body: payload,
    });
    return result && result[0];
  },

  async update(taskId, updates) {
    const result = await sbRequest('tasks', {
      method: 'PATCH',
      query: `id=eq.${encodeURIComponent(taskId)}`,
      body: updates,
    });
    return result && result[0];
  },

  async delete(taskId) {
    await sbRequest('tasks', {
      method: 'DELETE',
      query: `id=eq.${encodeURIComponent(taskId)}`,
    });
  },
};

// ================================
// 日次達成度 API
// ================================
const DailyAchievementAPI = {
  async getRecent(userId, days = 30) {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    const cutoffStr = cutoffDate.toISOString().split('T')[0];

    const data = await sbRequest('daily_achievements', {
      method: 'GET',
      query: `user_id=eq.${encodeURIComponent(
        userId
      )}&date=gte.${cutoffStr}&order=date.desc`,
    });

    return data || [];
  },

  async create(achievement) {
    const result = await sbRequest('daily_achievements', {
      method: 'POST',
      body: achievement,
    });
    return result && result[0];
  },
};

// Node.js 用（ブラウザでは無視される）
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ProjectAPI,
    GoalAPI,
    TaskAPI,
    DailyAchievementAPI,
    sbRequest,
  };
}
