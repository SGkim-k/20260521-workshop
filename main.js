const AGENTS = [
  { id: 'leader', name: 'Leader Agent', role: '전체 방향 조율', status: 'running', model: 'claude-sonnet-4-6', lastAction: 'Delegating W2 tasks to sub-agents', lastTime: '방금 전' },
  { id: 'planner', name: 'Planner', role: '요구사항 정의', status: 'idle', model: 'gpt-4o-mini', lastAction: 'Dashboard plan finalized', lastTime: '5분 전' },
  { id: 'designer', name: 'Designer', role: 'UX 설계', status: 'waiting', model: 'claude-haiku', lastAction: 'Waiting for planner output', lastTime: '3분 전' },
  { id: 'data-designer', name: 'Data Designer', role: '데이터 모델링', status: 'running', model: 'claude-sonnet-4-6', lastAction: 'Defining AGENTS schema', lastTime: '1분 전' },
  { id: 'frontend-dev', name: 'Frontend Dev', role: '화면 구현', status: 'idle', model: 'claude-haiku', lastAction: 'Awaiting design specs', lastTime: '10분 전' },
  { id: 'tester', name: 'Tester', role: '검증 담당', status: 'idle', model: 'gpt-4o-mini', lastAction: 'No tasks assigned yet', lastTime: '15분 전' },
  { id: 'code-reviewer', name: 'Code Reviewer', role: '코드 리뷰', status: 'error', model: 'claude-sonnet-4-6', lastAction: 'LSP diagnostics failed on panel.js', lastTime: '2분 전' },
  { id: 'safety-manager', name: 'Safety Manager', role: '안전 점검', status: 'waiting', model: 'claude-haiku', lastAction: 'Reviewing approval gates', lastTime: '7분 전' },
];

const TASKS = [
  { id: 't1', title: 'W1-02: HTML 골격 생성', status: 'completed', assignedAgent: 'frontend-dev', priority: 'high', progress: 100, createdAt: '09:00', updatedAt: '09:15' },
  { id: 't2', title: 'W1-03: 공통 스타일 시스템', status: 'completed', assignedAgent: 'designer', priority: 'high', progress: 100, createdAt: '09:00', updatedAt: '09:18' },
  { id: 't3', title: 'W1-04: Mock data 정의', status: 'completed', assignedAgent: 'data-designer', priority: 'high', progress: 100, createdAt: '09:00', updatedAt: '09:12' },
  { id: 't4', title: 'W2-02: Agent Cards 패널', status: 'in-progress', assignedAgent: 'frontend-dev', priority: 'high', progress: 65, createdAt: '09:20', updatedAt: '09:35' },
  { id: 't5', title: 'W2-03: Task Status List 패널', status: 'in-progress', assignedAgent: 'frontend-dev', priority: 'high', progress: 40, createdAt: '09:20', updatedAt: '09:30' },
  { id: 't6', title: 'W2-04: Log & Memo 패널', status: 'pending', assignedAgent: 'frontend-dev', priority: 'medium', progress: 0, createdAt: '09:20', updatedAt: '09:20' },
  { id: 't7', title: 'W2-05: Strategy Checklist', status: 'pending', assignedAgent: 'designer', priority: 'medium', progress: 0, createdAt: '09:20', updatedAt: '09:20' },
  { id: 't8', title: 'W3-03: 로그 필터 구현', status: 'blocked', assignedAgent: 'frontend-dev', priority: 'medium', progress: 10, createdAt: '09:25', updatedAt: '09:28' },
  { id: 't9', title: 'W4-04: 최종 점검', status: 'pending', assignedAgent: 'tester', priority: 'low', progress: 0, createdAt: '09:00', updatedAt: '09:00' },
  { id: 't10', title: 'Code Review: panel.js', status: 'failed', assignedAgent: 'code-reviewer', priority: 'high', progress: 30, createdAt: '09:10', updatedAt: '09:22' },
];

const LOGS = [
  { id: 'l1', timestamp: '09:35:12', agentId: 'leader', severity: 'info', message: 'Delegating W2 panel tasks to frontend-dev' },
  { id: 'l2', timestamp: '09:34:55', agentId: 'data-designer', severity: 'success', message: 'AGENTS mock data schema finalized' },
  { id: 'l3', timestamp: '09:33:40', agentId: 'code-reviewer', severity: 'error', message: 'LSP diagnostics: 3 type errors in panel.js' },
  { id: 'l4', timestamp: '09:32:10', agentId: 'frontend-dev', severity: 'info', message: 'Agent Cards panel: 65% complete' },
  { id: 'l5', timestamp: '09:31:05', agentId: 'safety-manager', severity: 'warn', message: 'Approval gate required before deploy action' },
  { id: 'l6', timestamp: '09:30:00', agentId: 'planner', severity: 'success', message: 'Dashboard implementation plan saved to .omo/plans/' },
  { id: 'l7', timestamp: '09:28:45', agentId: 'tester', severity: 'info', message: 'No test tasks assigned yet, standing by' },
  { id: 'l8', timestamp: '09:27:30', agentId: 'designer', severity: 'warn', message: 'Waiting for planner output before UX design' },
  { id: 'l9', timestamp: '09:26:15', agentId: 'leader', severity: 'info', message: 'Wave 1 foundation complete, starting Wave 2' },
  { id: 'l10', timestamp: '09:25:00', agentId: 'data-designer', severity: 'info', message: 'Defining TASKS and LOGS data schemas' },
  { id: 'l11', timestamp: '09:20:00', agentId: 'frontend-dev', severity: 'success', message: 'index.html skeleton created successfully' },
  { id: 'l12', timestamp: '09:15:00', agentId: 'leader', severity: 'info', message: 'Session started: dashboard-implementation-plan' },
];

const STRATEGIES = [
  { id: 'committee', name: '위원회형', icon: '🏛️', description: '여러 에이전트가 투표·합의로 결정. 중요한 아키텍처 결정에 적합.', isActive: false },
  { id: 'leader', name: '리더형', icon: '👑', description: '리더 에이전트가 위임·조율. 빠른 실행과 명확한 책임 분리에 적합.', isActive: true },
  { id: 'pipeline', name: '파이프라인형', icon: '🔗', description: '에이전트가 순서대로 결과물을 넘김. 단계별 변환 작업에 적합.', isActive: false },
  { id: 'peer-review', name: '동료검토형', icon: '🔍', description: '에이전트 간 상호 검토. 코드 품질과 정확성이 중요할 때 적합.', isActive: false },
  { id: 'specialist', name: '전문가형', icon: '🎯', description: '도메인별 전문 에이전트 배치. 복잡한 멀티도메인 작업에 적합.', isActive: false },
];

let state = {
  agents: [...AGENTS],
  tasks: [...TASKS],
  logs: [...LOGS],
  strategies: [...STRATEGIES],
  memos: [],
  logFilter: { agentId: '', severity: '' },
  taskFilter: { status: '', priority: '' },
};

let liveLogIntervalId = null;

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getAgentStatusLabel(status) {
  const labels = {
    running: '실행 중',
    waiting: '대기 중',
    error: '오류',
    idle: '유휴',
  };
  return labels[status] || status;
}

function getTaskStatusLabel(status) {
  const labels = {
    pending: '대기',
    'in-progress': '진행 중',
    completed: '완료',
    blocked: '블록됨',
    failed: '실패',
  };
  return labels[status] || status;
}

function getPriorityLabel(priority) {
  const labels = {
    high: '높음',
    medium: '보통',
    low: '낮음',
  };
  return labels[priority] || priority;
}

function getProgressColor(status) {
  const colors = {
    completed: 'var(--color-running)',
    'in-progress': 'var(--color-in-progress)',
    blocked: 'var(--color-blocked)',
    failed: 'var(--color-failed)',
    pending: 'var(--color-pending)',
  };
  return colors[status] || 'var(--color-pending)';
}

function getActiveStrategy() {
  return state.strategies.find((strategy) => strategy.isActive);
}

function renderSummaryBar() {
  const totalAgents = state.agents.length;
  const runningAgents = state.agents.filter((agent) => agent.status === 'running').length;
  const waitingAgents = state.agents.filter((agent) => agent.status === 'waiting').length;
  const errorAgents = state.agents.filter((agent) => agent.status === 'error').length;
  const inProgressTasks = state.tasks.filter((task) => task.status === 'in-progress').length;
  const activeStrategy = getActiveStrategy();

  const totalNode = document.getElementById('stat-total-agents');
  const runningNode = document.getElementById('stat-running');
  const waitingNode = document.getElementById('stat-waiting');
  const errorNode = document.getElementById('stat-error');
  const inProgressNode = document.getElementById('stat-in-progress');
  const strategyNode = document.getElementById('stat-active-strategy');

  if (totalNode) totalNode.textContent = String(totalAgents);
  if (runningNode) runningNode.textContent = String(runningAgents);
  if (waitingNode) waitingNode.textContent = String(waitingAgents);
  if (errorNode) errorNode.textContent = String(errorAgents);
  if (inProgressNode) inProgressNode.textContent = String(inProgressTasks);
  if (strategyNode) strategyNode.textContent = activeStrategy ? activeStrategy.name : '-';
}

function renderAgentCards() {
  const body = document.getElementById('agents-body');
  if (!body) return;

  if (!state.agents.length) {
    body.innerHTML = '<div class="empty-state">표시할 에이전트가 없습니다.</div>';
    return;
  }

  body.innerHTML = state.agents
    .map((agent) => `
      <div class="agent-card" data-agent-id="${escapeHtml(agent.id)}">
        <div class="agent-card-header">
          <span class="status-dot ${escapeHtml(agent.status)}"></span>
          <span class="agent-name">${escapeHtml(agent.name)}</span>
          <span class="badge badge-${escapeHtml(agent.status)}">${escapeHtml(getAgentStatusLabel(agent.status))}</span>
          <span class="agent-model">${escapeHtml(agent.model)}</span>
        </div>
        <div class="agent-role">${escapeHtml(agent.role)}</div>
        <div class="agent-last-action">↳ ${escapeHtml(agent.lastAction)} · ${escapeHtml(agent.lastTime)}</div>
        <div class="agent-actions">
          <button class="btn btn-pause" data-agent-id="${escapeHtml(agent.id)}" aria-label="일시정지 ${escapeHtml(agent.name)}">⏸ 일시정지</button>
          <button class="btn btn-resume" data-agent-id="${escapeHtml(agent.id)}" aria-label="재개 ${escapeHtml(agent.name)}">▶ 재개</button>
          <button class="btn btn-logs" data-agent-id="${escapeHtml(agent.id)}" aria-label="${escapeHtml(agent.name)} 로그 보기">📋 로그</button>
        </div>
      </div>
    `)
    .join('');

  body.querySelectorAll('.btn-pause').forEach((button) => {
    button.addEventListener('click', () => {
      const agentId = button.getAttribute('data-agent-id');
      const agent = state.agents.find((item) => item.id === agentId);
      if (!agent) return;
      agent.status = 'waiting';
      renderAgentCards();
      renderSummaryBar();
    });
  });

  body.querySelectorAll('.btn-resume').forEach((button) => {
    button.addEventListener('click', () => {
      const agentId = button.getAttribute('data-agent-id');
      const agent = state.agents.find((item) => item.id === agentId);
      if (!agent) return;
      agent.status = 'running';
      renderAgentCards();
      renderSummaryBar();
    });
  });

  body.querySelectorAll('.btn-logs').forEach((button) => {
    button.addEventListener('click', () => {
      const agentId = button.getAttribute('data-agent-id');
      state.logFilter.agentId = agentId || '';
      renderLogs();
      const logsPanel = document.getElementById('panel-logs');
      if (logsPanel) {
        logsPanel.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

function renderTaskItemsOnly() {
  const container = document.getElementById('task-list-items');
  if (!container) return;

  const filteredTasks = state.tasks.filter((task) => {
    const matchesStatus = !state.taskFilter.status || task.status === state.taskFilter.status;
    const matchesPriority = !state.taskFilter.priority || task.priority === state.taskFilter.priority;
    return matchesStatus && matchesPriority;
  });

  if (!filteredTasks.length) {
    container.innerHTML = '<div class="empty-state">조건에 맞는 작업이 없습니다.</div>';
    return;
  }

  container.innerHTML = filteredTasks
    .map((task) => `
      <div class="task-item">
        <div>
          <div class="task-title">${escapeHtml(task.title)}</div>
          <div class="task-meta">
            <span class="badge badge-${escapeHtml(task.status)}">${escapeHtml(getTaskStatusLabel(task.status))}</span>
            <span class="priority-${escapeHtml(task.priority)}">${escapeHtml(getPriorityLabel(task.priority))}</span>
            <span>담당: ${escapeHtml(task.assignedAgent)}</span>
            <span>${escapeHtml(task.updatedAt)}</span>
          </div>
          <div class="progress-bar-wrap">
            <div class="progress-bar" style="width:${Number(task.progress) || 0}%; background:${getProgressColor(task.status)}"></div>
          </div>
        </div>
        <div style="text-align:right; font-size:0.75rem; color:var(--color-text-muted)">${escapeHtml(task.progress)}%</div>
      </div>
    `)
    .join('');
}

function renderTaskList() {
  const body = document.getElementById('tasks-body');
  if (!body) return;

  body.innerHTML = `
    <div class="log-filters">
      <select id="task-filter-status">
        <option value="">모든 상태</option>
        <option value="pending">대기</option>
        <option value="in-progress">진행 중</option>
        <option value="completed">완료</option>
        <option value="blocked">블록됨</option>
        <option value="failed">실패</option>
      </select>
      <select id="task-filter-priority">
        <option value="">모든 우선순위</option>
        <option value="high">높음</option>
        <option value="medium">보통</option>
        <option value="low">낮음</option>
      </select>
    </div>
    <div id="task-list-items"></div>
  `;

  const statusFilter = document.getElementById('task-filter-status');
  const priorityFilter = document.getElementById('task-filter-priority');

  if (statusFilter) {
    statusFilter.value = state.taskFilter.status || '';
    statusFilter.addEventListener('change', () => {
      state.taskFilter.status = statusFilter.value;
      renderTaskItemsOnly();
    });
  }

  if (priorityFilter) {
    priorityFilter.value = state.taskFilter.priority || '';
    priorityFilter.addEventListener('change', () => {
      state.taskFilter.priority = priorityFilter.value;
      renderTaskItemsOnly();
    });
  }

  renderTaskItemsOnly();
}

function renderLogStreamOnly() {
  const container = document.getElementById('log-stream-items');
  if (!container) return;

  const filteredLogs = state.logs.filter((log) => {
    const matchesAgent = !state.logFilter.agentId || log.agentId === state.logFilter.agentId;
    const matchesSeverity = !state.logFilter.severity || log.severity === state.logFilter.severity;
    return matchesAgent && matchesSeverity;
  });

  if (!filteredLogs.length) {
    container.innerHTML = '<div class="empty-state">로그가 없습니다.</div>';
    return;
  }

  container.innerHTML = filteredLogs
    .map((log) => `
      <div class="log-entry">
        <span class="log-time">${escapeHtml(log.timestamp)}</span>
        <span class="log-agent-tag">[${escapeHtml(log.agentId)}]</span>
        <span class="log-msg ${escapeHtml(log.severity)}">${escapeHtml(log.message)}</span>
      </div>
    `)
    .join('');
}

function renderMemoListOnly() {
  const container = document.getElementById('memo-list');
  if (!container) return;

  if (!state.memos.length) {
    container.innerHTML = '<div class="empty-state">저장된 메모가 없습니다.</div>';
    return;
  }

  container.innerHTML = state.memos
    .map((memo) => `
      <div class="memo-item" data-memo-id="${escapeHtml(memo.id)}">
        <span class="memo-item-text">${escapeHtml(memo.text)}</span>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px">
          <span class="memo-item-time">${escapeHtml(memo.time)}</span>
          <button class="btn" data-memo-id="${escapeHtml(memo.id)}" aria-label="메모 삭제" style="padding:2px 6px;font-size:0.7rem">✕</button>
        </div>
      </div>
    `)
    .join('');

  container.querySelectorAll('button[data-memo-id]').forEach((button) => {
    button.addEventListener('click', () => {
      const memoId = button.getAttribute('data-memo-id');
      state.memos = state.memos.filter((memo) => String(memo.id) !== String(memoId));
      localStorage.setItem('dashboard-memos', JSON.stringify(state.memos));
      renderMemoListOnly();
    });
  });
}

function renderLogs() {
  const body = document.getElementById('logs-body');
  if (!body) return;

  const agentOptions = Array.from(new Set(state.logs.map((log) => log.agentId)));

  body.innerHTML = `
    <div class="log-filters">
      <select id="log-filter-agent">
        <option value="">모든 에이전트</option>
        ${agentOptions.map((agentId) => `<option value="${escapeHtml(agentId)}">${escapeHtml(agentId)}</option>`).join('')}
      </select>
      <select id="log-filter-severity">
        <option value="">모든 심각도</option>
        <option value="info">Info</option>
        <option value="warn">경고</option>
        <option value="error">오류</option>
        <option value="success">성공</option>
      </select>
    </div>
    <div class="log-stream" id="log-stream-items"></div>
    <div class="memo-section">
      <h3>📝 메모</h3>
      <textarea class="memo-textarea" id="memo-input" placeholder="메모를 입력하세요..."></textarea>
      <div class="memo-actions">
        <button class="btn" id="memo-save-btn" aria-label="메모 저장">💾 저장</button>
        <button class="btn" id="memo-clear-btn" aria-label="입력 초기화">✕ 초기화</button>
      </div>
      <div class="memo-list" id="memo-list"></div>
    </div>
  `;

  const agentFilter = document.getElementById('log-filter-agent');
  const severityFilter = document.getElementById('log-filter-severity');
  const memoInput = document.getElementById('memo-input');
  const memoSaveBtn = document.getElementById('memo-save-btn');
  const memoClearBtn = document.getElementById('memo-clear-btn');

  if (agentFilter) {
    agentFilter.value = state.logFilter.agentId || '';
    agentFilter.addEventListener('change', () => {
      state.logFilter.agentId = agentFilter.value;
      renderLogStreamOnly();
    });
  }

  if (severityFilter) {
    severityFilter.value = state.logFilter.severity || '';
    severityFilter.addEventListener('change', () => {
      state.logFilter.severity = severityFilter.value;
      renderLogStreamOnly();
    });
  }

  if (memoSaveBtn && memoInput) {
    memoSaveBtn.addEventListener('click', () => {
      const text = memoInput.value.trim();
      if (!text) return;

      state.memos.unshift({
        id: Date.now(),
        text,
        time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
      });
      localStorage.setItem('dashboard-memos', JSON.stringify(state.memos));
      memoInput.value = '';
      renderMemoListOnly();
    });
  }

  if (memoClearBtn && memoInput) {
    memoClearBtn.addEventListener('click', () => {
      memoInput.value = '';
    });
  }

  renderLogStreamOnly();
  renderMemoListOnly();
}

function renderStrategy() {
  const body = document.getElementById('strategy-body');
  if (!body) return;

  body.innerHTML = '<div class="strategy-grid" id="strategy-grid"></div>';
  const grid = document.getElementById('strategy-grid');
  if (!grid) return;

  grid.innerHTML = state.strategies
    .map((strategy) => `
      <div class="strategy-card ${strategy.isActive ? 'active' : ''}" data-strategy-id="${escapeHtml(strategy.id)}" role="button" tabindex="0" aria-pressed="${strategy.isActive ? 'true' : 'false'}">
        <div class="strategy-icon">${escapeHtml(strategy.icon)}</div>
        <div class="strategy-name">${escapeHtml(strategy.name)}</div>
        <div class="strategy-desc">${escapeHtml(strategy.description)}</div>
      </div>
    `)
    .join('');

  const activateStrategy = (strategyId) => {
    state.strategies.forEach((strategy) => {
      strategy.isActive = strategy.id === strategyId;
    });
    localStorage.setItem('dashboard-strategy', strategyId);
    renderStrategy();
    renderSummaryBar();
  };

  grid.querySelectorAll('.strategy-card').forEach((card) => {
    const strategyId = card.getAttribute('data-strategy-id');
    card.addEventListener('click', () => {
      if (strategyId) {
        activateStrategy(strategyId);
      }
    });
    card.addEventListener('keydown', (event) => {
      if ((event.key === 'Enter' || event.key === ' ') && strategyId) {
        event.preventDefault();
        activateStrategy(strategyId);
      }
    });
  });
}

function init() {
  renderSummaryBar();
  renderAgentCards();
  renderTaskList();
  renderLogs();
  renderStrategy();

  document.querySelectorAll('.panel-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panel = btn.closest('.panel');
      if (!panel) return;
      const body = panel.querySelector('.panel-body');
      if (!body) return;
      const isCollapsed = body.classList.toggle('collapsed');
      btn.textContent = isCollapsed ? '▶' : '▼';
      btn.setAttribute('aria-expanded', String(!isCollapsed));
    });
  });

  if (liveLogIntervalId) {
    clearInterval(liveLogIntervalId);
  }

  const liveMessages = [
    'Task checkpoint reached',
    'Waiting for dependency resolution',
    'Subtask delegated successfully',
    'Memory context updated',
    'Tool call completed',
    'Verification passed',
  ];

  liveLogIntervalId = setInterval(() => {
    const agent = state.agents[Math.floor(Math.random() * state.agents.length)];
    if (!agent) return;
    const severities = ['info', 'info', 'info', 'success', 'warn'];
    const severity = severities[Math.floor(Math.random() * severities.length)];
    const msg = liveMessages[Math.floor(Math.random() * liveMessages.length)];
    const now = new Date();
    const ts = now.toTimeString().slice(0, 8);
    state.logs.unshift({ id: 'live-' + Date.now(), timestamp: ts, agentId: agent.id, severity, message: msg });
    if (state.logs.length > 50) state.logs.pop();
    if (!state.logFilter.agentId && !state.logFilter.severity) {
      renderLogStreamOnly();
    }
  }, 8000);

  initMobileNav();
}

function initMobileNav() {
  const nav = document.getElementById('mobile-nav');
  if (!nav) return;

  function isMobile() {
    return window.innerWidth <= 767;
  }

  function activatePanel(panelId) {
    document.querySelectorAll('.panel').forEach(p => {
      p.classList.remove('mobile-active');
    });
    nav.querySelectorAll('.mobile-nav-btn').forEach(btn => {
      btn.classList.remove('active');
      btn.setAttribute('aria-selected', 'false');
    });
    const panel = document.getElementById(panelId);
    if (panel) panel.classList.add('mobile-active');
    const activeBtn = nav.querySelector(`[data-panel="${panelId}"]`);
    if (activeBtn) {
      activeBtn.classList.add('active');
      activeBtn.setAttribute('aria-selected', 'true');
    }
  }

  function applyMobileLayout() {
    if (isMobile()) {
      const current = document.querySelector('.panel.mobile-active');
      if (!current) {
        activatePanel('panel-agents');
      }
    } else {
      document.querySelectorAll('.panel').forEach(p => {
        p.classList.remove('mobile-active');
      });
    }
  }

  nav.querySelectorAll('.mobile-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const panelId = btn.getAttribute('data-panel');
      if (panelId) activatePanel(panelId);
    });
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(applyMobileLayout, 100);
  });

  applyMobileLayout();
}

try {
  const savedMemos = localStorage.getItem('dashboard-memos');
  if (savedMemos) {
    const parsedMemos = JSON.parse(savedMemos);
    state.memos = Array.isArray(parsedMemos) ? parsedMemos : [];
  }
} catch {
  state.memos = [];
}

try {
  const savedStrategy = localStorage.getItem('dashboard-strategy');
  if (savedStrategy) {
    state.strategies.forEach((strategy) => {
      strategy.isActive = strategy.id === savedStrategy;
    });
  }
} catch {
}

document.addEventListener('DOMContentLoaded', init);
