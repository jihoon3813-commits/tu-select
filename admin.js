const TOKEN_KEY = 'tu_admin_token';
const IMAGE_OPTIONS = [
  { value: 'room', label: '돌침대 침실 (room.webp)' },
  { value: 'stone', label: '돌침대 스튜디오 (stone.webp)' },
  { value: 'lg', label: 'LG 가전 주방 (lg.webp)' },
  { value: 'ceragem', label: '세라젬 헬스케어 (ceragem.webp)' },
  { value: 'cesco', label: '세스코 위생관리 (cesco.webp)' },
  { value: 'album', label: '소노아임레디 상조 (album.webp)' },
  { value: 'hyowon', label: '효원상조 가전결합 (hyowon.webp)' },
  { value: 'kcc', label: 'KCC 창호 거실 (kcc.webp)' },
  { value: 'care', label: '리본케어 간병 (care.webp)' }
];

let token = sessionStorage.getItem(TOKEN_KEY) || '';
let currentTab = 'inquiries';
let currentStatus = '전체';
let inquiriesCache = [];
let productsCache = [];

const loginView = document.getElementById('login-view');
const dashboardView = document.getElementById('dashboard-view');
const logoutBtn = document.getElementById('logout-btn');
const dialog = document.getElementById('admin-dialog');
const dialogBody = document.getElementById('admin-dialog-body');
const closeIcon = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>';

const escapeHtml = str => String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

function formatDate(iso) {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

async function api(url, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(url, { ...options, headers });
  if (res.status === 401) {
    logout();
    throw new Error('세션이 만료되었습니다. 다시 로그인해 주세요.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || '요청 처리에 실패했습니다.');
  return data;
}

function setLoggedIn(loggedIn) {
  loginView.hidden = loggedIn;
  dashboardView.hidden = !loggedIn;
  logoutBtn.hidden = !loggedIn;
}

function logout() {
  token = '';
  sessionStorage.removeItem(TOKEN_KEY);
  setLoggedIn(false);
}

logoutBtn.addEventListener('click', logout);

document.getElementById('login-form').addEventListener('submit', async e => {
  e.preventDefault();
  const errorEl = document.getElementById('login-error');
  errorEl.hidden = true;
  const passcode = document.getElementById('admin-passcode').value;
  try {
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passcode })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || '로그인 실패');
    token = data.token;
    sessionStorage.setItem(TOKEN_KEY, token);
    document.getElementById('admin-passcode').value = '';
    setLoggedIn(true);
    await loadAll();
  } catch (err) {
    errorEl.textContent = err.message;
    errorEl.hidden = false;
  }
});

async function loadInquiries() {
  const q = document.getElementById('inquiry-search').value.trim();
  const params = new URLSearchParams();
  if (currentStatus !== '전체') params.set('status', currentStatus);
  if (q) params.set('q', q);

  const data = await api('/api/inquiries?' + params.toString());
  inquiriesCache = data.inquiries;
  document.getElementById('kpi-total').textContent = data.stats.total;
  document.getElementById('kpi-waiting').textContent = data.stats.waiting;
  document.getElementById('kpi-progress').textContent = data.stats.inProgress;
  document.getElementById('kpi-done').textContent = data.stats.completed;

  const tbody = document.getElementById('inquiry-tbody');
  if (!inquiriesCache.length) {
    tbody.innerHTML = '<tr><td colspan="8" class="empty-cell">조건에 맞는 상담 접수 내역이 없습니다.</td></tr>';
    return;
  }

  tbody.innerHTML = inquiriesCache.map(item => `
    <tr>
      <td><strong>${escapeHtml(item.id)}</strong></td>
      <td>${escapeHtml(formatDate(item.createdAt))}</td>
      <td>${escapeHtml(item.productName)}</td>
      <td>${escapeHtml(item.customerName)}</td>
      <td>${escapeHtml(item.phone)}</td>
      <td>${escapeHtml(item.preferredTime)}</td>
      <td><span class="status-badge status-${escapeHtml(item.status)}">${escapeHtml(item.status)}</span></td>
      <td><button type="button" class="btn-link" data-edit-inquiry="${escapeHtml(item.id)}">상세·상태</button></td>
    </tr>
  `).join('');
}

async function loadProducts() {
  const data = await api('/api/products?all=1');
  productsCache = data.products;
  document.getElementById('kpi-products').textContent = productsCache.length;

  const tbody = document.getElementById('product-tbody');
  if (!productsCache.length) {
    tbody.innerHTML = '<tr><td colspan="5" class="empty-cell">등록된 상품이 없습니다.</td></tr>';
    return;
  }

  tbody.innerHTML = productsCache.map(p => `
    <tr>
      <td>
        <div class="prod-cell">
          <img class="prod-thumb" src="media/${escapeHtml(p.image)}.webp" alt="">
          <div class="prod-meta">
            <strong>${escapeHtml(p.name)}</strong>
            <span>${escapeHtml(p.brand)} (${escapeHtml(p.id)})</span>
          </div>
        </div>
      </td>
      <td>${escapeHtml(p.cat)}</td>
      <td>${p.fee ? `${escapeHtml(p.fee)} · ${escapeHtml(p.term)}` : escapeHtml(p.intro)}</td>
      <td><span class="status-badge ${p.active !== false ? 'status-active' : 'status-hidden'}">${p.active !== false ? '노출중' : '숨김'}</span></td>
      <td>
        <div class="row-actions">
          <button type="button" class="btn-link" data-edit-product="${escapeHtml(p.id)}">수정</button>
          <button type="button" class="btn-link danger" data-delete-product="${escapeHtml(p.id)}">삭제</button>
        </div>
      </td>
    </tr>
  `).join('');
}

async function loadAll() {
  await Promise.all([loadInquiries(), loadProducts()]);
}

document.querySelector('.admin-tabs').addEventListener('click', e => {
  const btn = e.target.closest('[data-tab]');
  if (!btn) return;
  currentTab = btn.dataset.tab;
  document.querySelectorAll('.admin-tabs button').forEach(b => b.setAttribute('aria-selected', String(b === btn)));
  document.getElementById('tab-inquiries').hidden = currentTab !== 'inquiries';
  document.getElementById('tab-products').hidden = currentTab !== 'products';
});

document.getElementById('status-filters').addEventListener('click', e => {
  const btn = e.target.closest('[data-status]');
  if (!btn) return;
  currentStatus = btn.dataset.status;
  document.querySelectorAll('#status-filters button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
  loadInquiries().catch(alert);
});

document.getElementById('inquiry-search').addEventListener('input', () => {
  loadInquiries().catch(console.error);
});

document.getElementById('export-csv').addEventListener('click', () => {
  if (!inquiriesCache.length) {
    alert('내보낼 상담 내역이 없습니다.');
    return;
  }
  const headers = ['접수번호', '접수일시', '희망상품', '성함', '연락처', '희망시간', '문의메모', '상태', '관리자메모'];
  const csvRows = [headers.join(',')];
  for (const row of inquiriesCache) {
    const vals = [
      row.id,
      formatDate(row.createdAt),
      row.productName,
      row.customerName,
      row.phone,
      row.preferredTime,
      row.memo || '',
      row.status,
      row.adminNote || ''
    ].map(v => `"${String(v).replace(/"/g, '""')}"`);
    csvRows.push(vals.join(','));
  }
  const blob = new Blob(['\uFEFF' + csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `tu-select-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
});

function openInquiryModal(id) {
  const item = inquiriesCache.find(i => i.id === id);
  if (!item) return;
  const statuses = ['접수대기', '상담중', '상담완료', '보류'];
  dialogBody.innerHTML = `
    <button type="button" class="close-modal" aria-label="닫기">${closeIcon}</button>
    <div class="modal-text no-photo">
      <p class="eyebrow blue">상담 상세 관리</p>
      <h2 id="admin-modal-title">${escapeHtml(item.id)}</h2>
      <dl class="modal-facts">
        <div><dt>희망 상품</dt><dd>${escapeHtml(item.productName)}</dd></div>
        <div><dt>신청자</dt><dd>${escapeHtml(item.customerName)} (${escapeHtml(item.phone)})</dd></div>
        <div><dt>희망 시간</dt><dd>${escapeHtml(item.preferredTime)}</dd></div>
        <div><dt>접수 일시</dt><dd>${escapeHtml(formatDate(item.createdAt))}</dd></div>
        <div><dt>고객 메모</dt><dd>${escapeHtml(item.memo || '없음')}</dd></div>
      </dl>
      <form id="inquiry-update-form" class="consult-form">
        <div class="field">
          <label for="inq-status">진행 상태</label>
          <select id="inq-status">
            ${statuses.map(s => `<option value="${s}"${item.status === s ? ' selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label for="inq-note">관리자 상담 메모</label>
          <textarea id="inq-note" rows="3" placeholder="상담 결과, 통화 이력 등을 기록하세요">${escapeHtml(item.adminNote || '')}</textarea>
        </div>
        <div class="modal-footer-actions">
          <button type="button" class="btn-link danger" id="inq-delete-btn">삭제</button>
          <div class="right">
            <button type="button" class="pill outlined small" id="inq-cancel-btn">취소</button>
            <button type="submit" class="pill primary small">저장하기</button>
          </div>
        </div>
      </form>
    </div>
  `;
  dialog.showModal();

  document.getElementById('inq-cancel-btn').addEventListener('click', () => dialog.close());
  document.getElementById('inq-delete-btn').addEventListener('click', async () => {
    if (!confirm(`${item.id} 상담 내역을 삭제하시겠습니까?`)) return;
    await api(`/api/inquiries/${encodeURIComponent(item.id)}`, { method: 'DELETE' });
    dialog.close();
    await loadInquiries();
  });
  document.getElementById('inquiry-update-form').addEventListener('submit', async e => {
    e.preventDefault();
    const status = document.getElementById('inq-status').value;
    const adminNote = document.getElementById('inq-note').value;
    await api(`/api/inquiries/${encodeURIComponent(item.id)}`, {
      method: 'PATCH',
      body: JSON.stringify({ status, adminNote })
    });
    dialog.close();
    await loadInquiries();
  });
}

function openProductModal(product) {
  const isEdit = Boolean(product);
  const p = product || { id: '', name: '', brand: '', cat: '가전·리빙', image: 'room', intro: '', summary: '', fee: '', term: '', total: '', condition: '', active: true };
  const cats = ['가전·리빙', '건강·위생', '상조', '인테리어'];

  dialogBody.innerHTML = `
    <button type="button" class="close-modal" aria-label="닫기">${closeIcon}</button>
    <div class="modal-text no-photo">
      <p class="eyebrow blue">제휴상품 관리</p>
      <h2 id="admin-modal-title">${isEdit ? '상품 수정' : '새 제휴상품 추가'}</h2>
      <form id="product-form" class="consult-form">
        <div class="field-row">
          <div class="field">
            <label for="prod-id">상품 ID (영문 소문자/숫자) *</label>
            <input id="prod-id" type="text" value="${escapeHtml(p.id)}" ${isEdit ? 'disabled' : 'required'} placeholder="예: bodyfriend">
          </div>
          <div class="field">
            <label for="prod-cat">카테고리 *</label>
            <select id="prod-cat">
              ${cats.map(c => `<option value="${c}"${p.cat === c ? ' selected' : ''}>${c}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="prod-name">상품명 *</label>
            <input id="prod-name" type="text" value="${escapeHtml(p.name)}" required>
          </div>
          <div class="field">
            <label for="prod-brand">브랜드명 *</label>
            <input id="prod-brand" type="text" value="${escapeHtml(p.brand)}" required>
          </div>
        </div>
        <div class="field">
          <label for="prod-image">대표 이미지</label>
          <select id="prod-image">
            ${IMAGE_OPTIONS.map(opt => `<option value="${opt.value}"${p.image === opt.value ? ' selected' : ''}>${opt.label}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label for="prod-intro">한 줄 소개</label>
          <input id="prod-intro" type="text" value="${escapeHtml(p.intro)}">
        </div>
        <div class="field">
          <label for="prod-summary">상세 설명</label>
          <textarea id="prod-summary" rows="2">${escapeHtml(p.summary)}</textarea>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="prod-fee">월 납입액 (선택)</label>
            <input id="prod-fee" type="text" value="${escapeHtml(p.fee || '')}" placeholder="예: 월 49,000원">
          </div>
          <div class="field">
            <label for="prod-term">납입 회차 (선택)</label>
            <input id="prod-term" type="text" value="${escapeHtml(p.term || '')}" placeholder="예: 60회 납입">
          </div>
        </div>
        <div class="field">
          <label for="prod-total">총액 (선택)</label>
          <input id="prod-total" type="text" value="${escapeHtml(p.total || '')}" placeholder="예: 총 294만원">
        </div>
        <div class="field">
          <label for="prod-condition">이용 조건 안내 (요금 미확정 시)</label>
          <textarea id="prod-condition" rows="2">${escapeHtml(p.condition || '')}</textarea>
        </div>
        <label class="checkbox-label">
          <input type="checkbox" id="prod-active" ${p.active !== false ? 'checked' : ''}>
          <span>제휴상품관에 노출</span>
        </label>
        <p id="prod-error" class="form-error" role="alert" hidden></p>
        <div class="modal-footer-actions">
          <div class="right">
            <button type="button" class="pill outlined small" id="prod-cancel-btn">취소</button>
            <button type="submit" class="pill primary small">${isEdit ? '수정 완료' : '상품 등록'}</button>
          </div>
        </div>
      </form>
    </div>
  `;
  dialog.showModal();

  document.getElementById('prod-cancel-btn').addEventListener('click', () => dialog.close());
  document.getElementById('product-form').addEventListener('submit', async e => {
    e.preventDefault();
    const errEl = document.getElementById('prod-error');
    errEl.hidden = true;
    const payload = {
      id: document.getElementById('prod-id').value.trim(),
      name: document.getElementById('prod-name').value.trim(),
      brand: document.getElementById('prod-brand').value.trim(),
      cat: document.getElementById('prod-cat').value,
      image: document.getElementById('prod-image').value,
      intro: document.getElementById('prod-intro').value.trim(),
      summary: document.getElementById('prod-summary').value.trim(),
      fee: document.getElementById('prod-fee').value.trim(),
      term: document.getElementById('prod-term').value.trim(),
      total: document.getElementById('prod-total').value.trim(),
      condition: document.getElementById('prod-condition').value.trim(),
      active: document.getElementById('prod-active').checked
    };
    try {
      if (isEdit) {
        await api(`/api/products/${encodeURIComponent(p.id)}`, { method: 'PUT', body: JSON.stringify(payload) });
      } else {
        await api('/api/products', { method: 'POST', body: JSON.stringify(payload) });
      }
      dialog.close();
      await loadProducts();
    } catch (err) {
      errEl.textContent = err.message;
      errEl.hidden = false;
    }
  });
}

document.getElementById('inquiry-tbody').addEventListener('click', e => {
  const btn = e.target.closest('[data-edit-inquiry]');
  if (btn) openInquiryModal(btn.dataset.editInquiry);
});

document.getElementById('add-product-btn').addEventListener('click', () => openProductModal(null));

document.getElementById('product-tbody').addEventListener('click', async e => {
  const editBtn = e.target.closest('[data-edit-product]');
  if (editBtn) {
    const p = productsCache.find(item => item.id === editBtn.dataset.editProduct);
    if (p) openProductModal(p);
    return;
  }
  const delBtn = e.target.closest('[data-delete-product]');
  if (delBtn) {
    const id = delBtn.dataset.deleteProduct;
    if (!confirm(`상품(${id})을 삭제하시겠습니까?`)) return;
    await api(`/api/products/${encodeURIComponent(id)}`, { method: 'DELETE' });
    await loadProducts();
  }
});

dialog.addEventListener('click', e => {
  if (e.target.closest('.close-modal') || e.target === dialog) dialog.close();
});

if (token) {
  setLoggedIn(true);
  loadAll().catch(() => {});
} else {
  setLoggedIn(false);
}
