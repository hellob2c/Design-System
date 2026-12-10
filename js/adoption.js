/**
 * Enterprise Design System - Adoption & Enterprise Data Grid Controller (adoption.html)
 */

(function () {
  const api = window.DesignSystemAPI;
  const DEPT_TEAMS = window.DS_DEPARTMENT_TEAMS;
  const { escapeHtml, toast, initSharedLayout } = window.DSLayout;

  const state = {
    records: [],
    selectedIds: new Set(),
    activeDrawerId: null,
    modalDirty: false,
    filters: { q: '', department: 'all', status: 'all', priority: 'all', page: 1, pageSize: 10 }
  };

  function getFiltered() {
    const { q, department, status, priority } = state.filters;
    const query = (q || '').toLowerCase().trim();
    return state.records.filter((r) => {
      const matchQ = !query || [r.id, r.name, r.email, r.role, r.department, r.subTeam]
        .some((f) => String(f ?? '').toLowerCase().includes(query));
      const matchDept = department === 'all' || r.department === department;
      const matchStatus = status === 'all' || r.status === status;
      const matchPriority = priority === 'all' || r.priority === priority;
      return matchQ && matchDept && matchStatus && matchPriority;
    });
  }

  function getStatusPill(status) {
    if (status === 'Active') return `<span class="ds-pill ds-pill-success">● Active</span>`;
    if (status === 'In Review') return `<span class="ds-pill ds-pill-warning">● In Review</span>`;
    return `<span class="ds-pill ds-pill-danger">● Blocked</span>`;
  }

  function getPriorityPill(priority) {
    if (priority === 'Critical') return `<span class="ds-pill ds-pill-danger">Critical</span>`;
    if (priority === 'High') return `<span class="ds-pill ds-pill-warning">High</span>`;
    return `<span class="ds-pill ds-pill-neutral">Normal</span>`;
  }

  function renderGrid() {
    const filtered = getFiltered();
    const totalCount = state.records.length;
    const activeCount = state.records.filter((r) => r.status === 'Active').length;
    const reviewCount = state.records.filter((r) => r.status === 'In Review').length;
    const blockedCount = state.records.filter((r) => r.status === 'Blocked').length;

    const kpiRow = document.getElementById('gridKpiRow');
    if (kpiRow) {
      const cards = [
        { title: 'Total Members', value: totalCount, pill: 'ds-pill-info', tag: 'Persisted in DB' },
        { title: 'Active Verified', value: activeCount, pill: 'ds-pill-success', tag: 'Compliant' },
        { title: 'In Review', value: reviewCount, pill: 'ds-pill-warning', tag: 'Pending Gate' },
        { title: 'Blocked', value: blockedCount, pill: 'ds-pill-danger', tag: 'Action Required' }
      ];
      kpiRow.innerHTML = cards.map((c) => `
        <div class="ds-card ds-card-interactive p-4">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold uppercase tracking-wider text-slate-500">${c.title}</span>
            <span class="ds-pill ${c.pill}">${c.tag}</span>
          </div>
          <div class="text-2xl font-extrabold text-[var(--ds-brand-navy)] mt-2">${c.value}</div>
        </div>
      `).join('');
    }

    const pageSize = Number(state.filters.pageSize) || 10;
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    if (state.filters.page > totalPages) state.filters.page = totalPages;
    const startIdx = (state.filters.page - 1) * pageSize;
    const pageItems = filtered.slice(startIdx, startIdx + pageSize);

    const tbody = document.getElementById('gridTableBody');
    if (tbody) {
      if (pageItems.length === 0) {
        tbody.innerHTML = `
          <tr>
            <td colspan="9" class="py-12 text-center">
              <div class="text-slate-400 text-sm font-medium mb-2">No enterprise records match your active filters.</div>
              <button type="button" class="ds-btn ds-btn-neutral-hover ds-btn-sm" id="emptyResetBtn">Reset Filters</button>
            </td>
          </tr>
        `;
        document.getElementById('emptyResetBtn')?.addEventListener('click', resetFilters);
      } else {
        tbody.innerHTML = pageItems.map((r) => {
          const checked = state.selectedIds.has(r.id);
          return `
            <tr class="${checked ? 'ds-row-selected' : ''}">
              <td><input type="checkbox" class="row-chk" data-id="${escapeHtml(r.id)}" ${checked ? 'checked' : ''} /></td>
              <td class="font-mono text-xs font-bold text-[var(--ds-brand-navy)]">${escapeHtml(r.id)}</td>
              <td>
                <div class="flex items-center gap-3">
                  <div class="ds-avatar ds-avatar-sm" style="background:${escapeHtml(r.avatarColor || '#eaf8f0')};color:${escapeHtml(r.avatarTextColor || '#009b4d')};">
                    ${escapeHtml(r.initials || 'DS')}
                  </div>
                  <div>
                    <div class="font-semibold text-slate-900">${escapeHtml(r.name)}</div>
                    <div class="text-xs text-slate-500">${escapeHtml(r.email)}</div>
                  </div>
                </div>
              </td>
              <td>
                <div class="font-medium text-slate-800">${escapeHtml(r.department)}</div>
                <div class="text-xs text-slate-500">${escapeHtml(r.subTeam)}</div>
              </td>
              <td>${escapeHtml(r.role)}</td>
              <td>${getPriorityPill(r.priority)}</td>
              <td>${getStatusPill(r.status)}</td>
              <td>
                <div class="flex items-center gap-2">
                  <div class="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div class="h-full bg-[var(--ds-brand-primary)]" style="width:${Number(r.complianceScore || 0)}%"></div>
                  </div>
                  <span class="text-xs font-bold text-slate-700">${Number(r.complianceScore || 0)}%</span>
                </div>
              </td>
              <td class="text-right">
                <div class="inline-flex items-center gap-1.5">
                  <button type="button" class="ds-btn ds-btn-neutral-hover ds-btn-sm view-btn" data-id="${escapeHtml(r.id)}">View</button>
                  <button type="button" class="ds-btn ds-btn-ghost ds-btn-sm edit-btn" data-id="${escapeHtml(r.id)}">Edit</button>
                </div>
              </td>
            </tr>
          `;
        }).join('');
      }
    }

    document.getElementById('gridSummaryCount').textContent = `Showing ${pageItems.length} of ${filtered.length} filtered (${totalCount} total)`;
    document.getElementById('gridPageIndicator').textContent = `Page ${state.filters.page} of ${totalPages}`;
  }

  function resetFilters() {
    state.filters = { ...state.filters, q: '', department: 'all', status: 'all', priority: 'all', page: 1 };
    document.getElementById('gridSearchInput').value = '';
    document.getElementById('gridSearchClear').classList.add('hidden');
    document.getElementById('gridDeptFilter').value = 'all';
    document.getElementById('gridStatusFilter').value = 'all';
    document.getElementById('gridPriorityFilter').value = 'all';
    renderGrid();
  }

  function populateSubTeamSelect(dept, selectedVal = '') {
    const select = document.getElementById('recordSubTeamInput');
    if (!select) return;
    const options = DEPT_TEAMS[dept] || ['General'];
    select.innerHTML = options.map((o) => `<option value="${escapeHtml(o)}">${escapeHtml(o)}</option>`).join('');
    select.value = options.includes(selectedVal) ? selectedVal : options[0];
  }

  function openModal(recordId) {
    const backdrop = document.getElementById('recordModalBackdrop');
    const title = document.getElementById('recordModalTitle');
    const errBox = document.getElementById('recordFormError');
    errBox.classList.add('hidden');
    state.modalDirty = false;

    const record = recordId ? state.records.find((r) => r.id === recordId) : null;
    if (record) {
      title.textContent = `Edit Record (${record.id})`;
      document.getElementById('recordIdInput').value = record.id;
      document.getElementById('recordNameInput').value = record.name;
      document.getElementById('recordEmailInput').value = record.email;
      document.getElementById('recordDeptInput').value = record.department;
      populateSubTeamSelect(record.department, record.subTeam);
      document.getElementById('recordRoleInput').value = record.role;
      document.getElementById('recordComplianceInput').value = record.complianceScore ?? 90;
      document.getElementById('recordStatusInput').value = record.status;
      document.getElementById('recordPriorityInput').value = record.priority;
    } else {
      title.textContent = 'Create Enterprise Record';
      document.getElementById('recordIdInput').value = '';
      document.getElementById('recordNameInput').value = '';
      document.getElementById('recordEmailInput').value = '';
      document.getElementById('recordDeptInput').value = 'Engineering';
      populateSubTeamSelect('Engineering');
      document.getElementById('recordRoleInput').value = '';
      document.getElementById('recordComplianceInput').value = 95;
      document.getElementById('recordStatusInput').value = 'Active';
      document.getElementById('recordPriorityInput').value = 'Normal';
    }

    backdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    document.getElementById('recordNameInput').focus();
  }

  function closeModal(force = false) {
    if (!force && state.modalDirty) {
      if (!window.confirm('You have unsaved changes in this form. Discard them?')) return;
    }
    document.getElementById('recordModalBackdrop').classList.add('hidden');
    document.body.style.overflow = '';
    state.modalDirty = false;
  }

  function openDrawer(recordId) {
    const record = state.records.find((r) => r.id === recordId);
    if (!record) return;
    state.activeDrawerId = recordId;
    document.getElementById('drawerTitle').textContent = `${record.name} (${record.id})`;
    document.getElementById('drawerBody').innerHTML = `
      <div class="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
        <div class="ds-avatar ds-avatar-lg" style="background:${escapeHtml(record.avatarColor || '#eaf8f0')};color:${escapeHtml(record.avatarTextColor || '#009b4d')};">
          ${escapeHtml(record.initials || 'DS')}
        </div>
        <div>
          <div class="font-bold text-slate-900 text-base">${escapeHtml(record.name)}</div>
          <div class="text-xs text-slate-500">${escapeHtml(record.email)}</div>
          <div class="mt-2 flex items-center gap-2">${getStatusPill(record.status)} ${getPriorityPill(record.priority)}</div>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3 text-sm">
        <div class="p-3 rounded-lg border border-slate-200">
          <div class="text-[11px] font-bold uppercase text-slate-400">Department</div>
          <div class="font-semibold text-slate-800 mt-0.5">${escapeHtml(record.department)}</div>
        </div>
        <div class="p-3 rounded-lg border border-slate-200">
          <div class="text-[11px] font-bold uppercase text-slate-400">Sub-Team</div>
          <div class="font-semibold text-slate-800 mt-0.5">${escapeHtml(record.subTeam)}</div>
        </div>
        <div class="p-3 rounded-lg border border-slate-200">
          <div class="text-[11px] font-bold uppercase text-slate-400">Role Title</div>
          <div class="font-semibold text-slate-800 mt-0.5">${escapeHtml(record.role)}</div>
        </div>
        <div class="p-3 rounded-lg border border-slate-200">
          <div class="text-[11px] font-bold uppercase text-slate-400">Last Updated</div>
          <div class="font-semibold text-slate-800 mt-0.5">${escapeHtml(record.updatedAt)}</div>
        </div>
      </div>

      <div class="p-4 rounded-xl border border-slate-200">
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs font-bold uppercase text-slate-500">Design System Compliance</span>
          <span class="text-sm font-extrabold text-[var(--ds-brand-primary)]">${Number(record.complianceScore || 0)}%</span>
        </div>
        <div class="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
          <div class="h-full bg-[var(--ds-brand-primary)]" style="width:${Number(record.complianceScore || 0)}%"></div>
        </div>
      </div>
    `;
    document.getElementById('detailDrawerBackdrop').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    document.getElementById('detailDrawerBackdrop').classList.add('hidden');
    document.body.style.overflow = '';
    state.activeDrawerId = null;
  }

  function wireEvents() {
    const tbody = document.getElementById('gridTableBody');
    tbody?.addEventListener('click', (e) => {
      const viewBtn = e.target.closest('.view-btn');
      if (viewBtn) return openDrawer(viewBtn.dataset.id);
      const editBtn = e.target.closest('.edit-btn');
      if (editBtn) return openModal(editBtn.dataset.id);
    });
    tbody?.addEventListener('change', (e) => {
      const chk = e.target.closest('.row-chk');
      if (!chk) return;
      if (chk.checked) state.selectedIds.add(chk.dataset.id);
      else state.selectedIds.delete(chk.dataset.id);
      renderGrid();
    });

    const search = document.getElementById('gridSearchInput');
    const clear = document.getElementById('gridSearchClear');
    search?.addEventListener('input', (e) => {
      state.filters.q = e.target.value;
      state.filters.page = 1;
      clear?.classList.toggle('hidden', !e.target.value);
      renderGrid();
    });
    clear?.addEventListener('click', () => {
      search.value = '';
      clear.classList.add('hidden');
      state.filters.q = '';
      renderGrid();
    });

    document.getElementById('gridDeptFilter')?.addEventListener('change', (e) => { state.filters.department = e.target.value; state.filters.page = 1; renderGrid(); });
    document.getElementById('gridStatusFilter')?.addEventListener('change', (e) => { state.filters.status = e.target.value; state.filters.page = 1; renderGrid(); });
    document.getElementById('gridPriorityFilter')?.addEventListener('change', (e) => { state.filters.priority = e.target.value; state.filters.page = 1; renderGrid(); });
    document.getElementById('gridPageSize')?.addEventListener('change', (e) => { state.filters.pageSize = Number(e.target.value); state.filters.page = 1; renderGrid(); });
    document.getElementById('gridPrevPage')?.addEventListener('click', () => { if (state.filters.page > 1) { state.filters.page -= 1; renderGrid(); } });
    document.getElementById('gridNextPage')?.addEventListener('click', () => {
      const totalPages = Math.max(1, Math.ceil(getFiltered().length / state.filters.pageSize));
      if (state.filters.page < totalPages) { state.filters.page += 1; renderGrid(); }
    });
    document.getElementById('gridSelectAll')?.addEventListener('change', (e) => {
      const items = getFiltered();
      if (e.target.checked) items.forEach((i) => state.selectedIds.add(i.id));
      else state.selectedIds.clear();
      renderGrid();
    });

    document.getElementById('gridResetFiltersBtn')?.addEventListener('click', resetFilters);
    document.getElementById('addNewRecordBtn')?.addEventListener('click', () => openModal(null));
    document.getElementById('recordDeptInput')?.addEventListener('change', (e) => { populateSubTeamSelect(e.target.value); state.modalDirty = true; });
    document.getElementById('recordForm')?.addEventListener('input', () => { state.modalDirty = true; });

    document.getElementById('recordForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const id = document.getElementById('recordIdInput').value.trim();
      const payload = {
        name: document.getElementById('recordNameInput').value.trim(),
        email: document.getElementById('recordEmailInput').value.trim(),
        department: document.getElementById('recordDeptInput').value,
        subTeam: document.getElementById('recordSubTeamInput').value,
        role: document.getElementById('recordRoleInput').value.trim(),
        complianceScore: Number(document.getElementById('recordComplianceInput').value || 0),
        status: document.getElementById('recordStatusInput').value,
        priority: document.getElementById('recordPriorityInput').value
      };
      try {
        if (id) {
          const res = await api.updateRecord(id, payload);
          const idx = state.records.findIndex((r) => r.id === id);
          if (idx >= 0 && res.record) state.records[idx] = res.record;
          toast(`Updated ${payload.name}`, 'success');
          if (state.activeDrawerId === id) openDrawer(id);
        } else {
          const res = await api.createRecord(payload);
          if (res.record) state.records.unshift(res.record);
          toast(`Created ${payload.name}`, 'success');
        }
        closeModal(true);
        renderGrid();
      } catch (err) {
        const errBox = document.getElementById('recordFormError');
        errBox.textContent = err.message || 'Failed to save record.';
        errBox.classList.remove('hidden');
      }
    });

    document.getElementById('closeRecordModalBtn')?.addEventListener('click', () => closeModal(false));
    document.getElementById('cancelRecordModalBtn')?.addEventListener('click', () => closeModal(false));
    document.getElementById('recordModalBackdrop')?.addEventListener('click', () => closeModal(false));

    document.getElementById('closeDrawerBtn')?.addEventListener('click', closeDrawer);
    document.getElementById('detailDrawerBackdrop')?.addEventListener('click', closeDrawer);
    document.getElementById('drawerEditBtn')?.addEventListener('click', () => {
      const id = state.activeDrawerId;
      closeDrawer();
      if (id) openModal(id);
    });
    document.getElementById('drawerDeleteBtn')?.addEventListener('click', async () => {
      const id = state.activeDrawerId;
      if (!id || !window.confirm(`Delete record ${id}?`)) return;
      try {
        await api.deleteRecord(id);
        state.records = state.records.filter((r) => r.id !== id);
        closeDrawer();
        renderGrid();
        toast(`Deleted ${id}`, 'warning');
      } catch (err) {
        toast(err.message || 'Delete failed', 'danger');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!document.getElementById('recordModalBackdrop').classList.contains('hidden')) closeModal(false);
        else if (!document.getElementById('detailDrawerBackdrop').classList.contains('hidden')) closeDrawer();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', async () => {
    await initSharedLayout();
    const res = await api.getRecords();
    state.records = res.records || [];
    renderGrid();
    wireEvents();

    const params = new URLSearchParams(window.location.search);
    if (params.get('new') === '1') openModal(null);
    else if (params.get('inspect') === 'first' && state.records.length > 0) openDrawer(state.records[0].id);
  });
})();
