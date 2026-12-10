/**
 * Enterprise Design System - Governance, Quality Gate & Backend API Controller (governance.html)
 */

(function () {
  const api = window.DesignSystemAPI;
  const { escapeHtml, toast, initSharedLayout } = window.DSLayout;

  const state = {
    checklist: [],
    category: 'all',
    search: ''
  };

  function getPriorityPill(priority) {
    if (priority === 'Critical') return `<span class="ds-pill ds-pill-danger">Critical</span>`;
    if (priority === 'High') return `<span class="ds-pill ds-pill-warning">High</span>`;
    return `<span class="ds-pill ds-pill-neutral">Normal</span>`;
  }

  function renderChecklist() {
    const total = state.checklist.length;
    const done = state.checklist.filter((c) => c.completed).length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    document.getElementById('checklistProgressBar').style.width = `${pct}%`;
    document.getElementById('checklistProgressText').textContent = `${done} / ${total} Verified (${pct}%)`;

    const cats = [
      { key: 'all', label: 'All' },
      { key: 'tokens', label: 'Tokens' },
      { key: 'layout', label: 'Layout' },
      { key: 'tables', label: 'Tables' },
      { key: 'buttons', label: 'Buttons' },
      { key: 'forms', label: 'Forms' },
      { key: 'feedback', label: 'Feedback' },
      { key: 'assets', label: 'Assets' }
    ];

    document.getElementById('checklistCategoryPills').innerHTML = cats.map((c) => {
      const active = c.key === state.category;
      return `<button type="button" class="ds-btn ds-btn-sm ${active ? 'ds-btn-primary' : 'ds-btn-neutral-hover'}" data-cat="${c.key}">${c.label}</button>`;
    }).join('');

    const q = state.search.toLowerCase().trim();
    const filtered = state.checklist.filter((item) => {
      const matchCat = state.category === 'all' || item.cat === state.category;
      const matchQ = !q || item.title.toLowerCase().includes(q) || item.id.toLowerCase().includes(q) || item.rule.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    const tbody = document.getElementById('checklistTableBody');
    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" class="py-10 text-center text-slate-400">No standards match your filter.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map((item) => `
      <tr class="${item.completed ? 'bg-emerald-50/40' : ''}">
        <td><input type="checkbox" class="chk-toggle" data-id="${escapeHtml(item.id)}" ${item.completed ? 'checked' : ''} /></td>
        <td class="font-mono text-xs font-bold text-[var(--ds-brand-navy)]">${escapeHtml(item.id)}</td>
        <td><span class="ds-pill ds-pill-neutral">${escapeHtml(item.category)}</span></td>
        <td>${getPriorityPill(item.priority)}</td>
        <td>
          <div class="font-semibold text-slate-900">${escapeHtml(item.title)}</div>
          <div class="font-mono text-[11px] text-slate-500 mt-0.5">${escapeHtml(item.rule)}</div>
        </td>
        <td class="text-right">
          <span class="ds-pill ${item.completed ? 'ds-pill-success' : 'ds-pill-warning'}">${item.completed ? '✅ Verified' : '⏳ Pending'}</span>
        </td>
      </tr>
    `).join('');
  }

  async function refreshAuditLogs() {
    const res = await api.getAuditLogs();
    const logs = res.logs || [];
    const el = document.getElementById('auditLogsList');
    if (!el) return;
    if (logs.length === 0) {
      el.innerHTML = `<p class="text-xs text-slate-400">No audit events recorded yet.</p>`;
      return;
    }
    el.innerHTML = logs.map((l) => `
      <div class="p-3 rounded-lg border border-slate-200 bg-slate-50/60">
        <div class="flex items-center justify-between gap-2 mb-1">
          <span class="ds-pill ds-pill-info">${escapeHtml(l.action)}</span>
          <span class="text-[11px] font-mono text-slate-400">${escapeHtml(new Date(l.timestamp).toLocaleString())}</span>
        </div>
        <div class="text-xs font-bold text-slate-800">${escapeHtml(l.target)}</div>
        <div class="text-xs text-slate-500">${escapeHtml(l.detail)}</div>
      </div>
    `).join('');
  }

  function wireEvents() {
    document.getElementById('checklistCategoryPills')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      state.category = btn.dataset.cat;
      renderChecklist();
    });

    document.getElementById('checklistSearchInput')?.addEventListener('input', (e) => {
      state.search = e.target.value;
      renderChecklist();
    });

    document.getElementById('checklistTableBody')?.addEventListener('change', async (e) => {
      const chk = e.target.closest('.chk-toggle');
      if (!chk) return;
      const item = state.checklist.find((c) => c.id === chk.dataset.id);
      if (item) item.completed = chk.checked;
      renderChecklist();
      await api.toggleChecklistItem(chk.dataset.id, chk.checked);
      toast(`${chk.dataset.id} marked ${chk.checked ? 'Verified' : 'Pending'}`);
      refreshAuditLogs();
    });

    document.getElementById('checklistMarkAllBtn')?.addEventListener('click', async () => {
      const res = await api.bulkChecklist(true);
      if (res.checklist?.length) state.checklist = res.checklist;
      else state.checklist.forEach((c) => { c.completed = true; });
      renderChecklist();
      toast('All 28 standards verified!');
      refreshAuditLogs();
    });

    document.getElementById('checklistResetBtn')?.addEventListener('click', async () => {
      const res = await api.resetChecklist();
      if (res.checklist?.length) state.checklist = res.checklist;
      renderChecklist();
      toast('Checklist reset to baseline.');
      refreshAuditLogs();
    });

    document.querySelectorAll('.api-probe-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const endpoint = btn.dataset.endpoint;
        const out = document.getElementById('apiProbeOutput');
        out.textContent = `Fetching ${endpoint}...`;
        try {
          const data = await api.rawProbe(endpoint);
          out.textContent = JSON.stringify(data, null, 2);
        } catch (err) {
          out.textContent = `Error: ${err.message}\nMake sure Node.js server is running: node server.js`;
        }
      });
    });

    document.getElementById('refreshAuditBtn')?.addEventListener('click', refreshAuditLogs);
  }

  document.addEventListener('DOMContentLoaded', async () => {
    await initSharedLayout();
    const res = await api.getChecklist();
    state.checklist = res.checklist || [];
    renderChecklist();
    refreshAuditLogs();
    wireEvents();
  });
})();
