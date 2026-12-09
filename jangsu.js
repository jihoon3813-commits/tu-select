const plans = [
  { id: 'single', size: '싱글', name: '아일 스타파 싱글', model: '2604S', configuration: '호텔형 싱글 단품', photo: 'single-wide', days: 3, monthly: 49900, note: '한 분의 침실에 어울리는 호텔형 싱글 단품입니다.' },
  { id: 'queen', size: '퀸', name: '7120Q 퀸', model: '7120Q', configuration: '퀸 사이즈 돌침대', photo: 'queen-wide', days: 6, monthly: 79900, note: '한 침대를 넓게 쓰고 싶은 분을 위한 퀸 구성입니다.' },
  { id: 'twin', size: '트윈', name: '아일 스타파 트윈', model: '2604S', configuration: '호텔형 트윈 구성', photo: 'twin-wide', days: 9, monthly: 109900, note: '한 방에서 각자 잠자리를 쓸 수 있는 트윈 구성입니다.' }
];

const benefits = [
  { name: '평상시 건강관리', intro: '건강이 궁금할 때, 간호사에게', details: ['간호사 건강상담', '질환에 맞는 병원과 의료진 정보 안내', '진료협력센터를 통한 진료 예약 지원', '예약 후 문자 안내'] },
  { name: '가족 건강관리', intro: '건강검진 선택부터 결과 상담까지', details: ['가족에게 맞는 검진 항목 상담', '제휴 검진 패키지 우대 혜택 안내', '전국 제휴 병원·검진센터 예약 연계', '검진 결과에 관한 상담'] },
  { name: '주요질병 치료지원', intro: '중요한 외래 진료에 동행하는 간호사', details: ['주요질병 진단 후 대상 조건에 따른 간호사 외래 동행', '치료·수술 및 이후 관리 과정 안내', '외래 진료 이후 건강상담', '치료 과정에서의 정서적 지지'] }
];

const faqs = [
  ['병원에 입원하지 않아도 간병을 이용할 수 있나요?', '네. 병원에 입원했을 때는 입원 간병을, 자택에서 돌봄이 필요할 때는 재택 간병을 신청할 수 있습니다. 실제 이용을 준비할 때 장소와 일정에 따른 배정 조건을 확인해 주세요.'],
  ['가입 후 언제부터 간병을 이용할 수 있나요?', '가입 1~6개월차는 간병 대기 기간입니다. 병원·재택 간병은 모두 7개월차부터 2년간(30개월차까지) 이용할 수 있습니다.'],
  ['월 납부액과 건강관리 서비스는 어떻게 다른가요?', '월 납부액에는 선택한 장수돌침대와 리본케어 멤버십이 함께 포함됩니다. 건강관리 3종은 공통이며 모델에 따라 간병 지원 한도와 월 납부액이 달라집니다.'],
  ['간병을 여러 번 나눠 쓰거나 가족과 나눠 쓸 수 있나요?', '지원 대상, 이용 횟수, 분할 사용과 장소 변경 가능 여부는 가입 시 적용되는 제휴조건을 확인해 주세요. 표기된 일수는 선택한 상품의 최대 지원일수입니다.']
];

const money = amount => amount.toLocaleString('ko-KR') + '원';
const escapeHtml = str => String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

const handHeartSvg = '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"/><path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"/><path d="m2 15 6 6"/><path d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z"/></svg>';
const plusSvg = '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path d="M5 12h14"/><path d="M12 5v14"/></svg>';
const checkSvg = '<svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15"><path d="M20 6 9 17l-5-5"/></svg>';
const closeSvg = '<svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
const chevronSvg = '<svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17"><path d="m6 9 6 6 6-6"/></svg>';
const circleCheckSvg = '<svg aria-hidden="true" viewBox="0 0 24 24" width="48" height="48"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>';

let selectedModel = 'single';
let interestModel = 'single';
let menuOpen = false;
let submitStatus = 'ready';

const heroSlides = document.getElementById('hero-slides');
const heroVisual = document.querySelector('.hero-visual');
const heroPriceLabel = document.getElementById('hero-price-label');
const heroPriceSub = document.getElementById('hero-price-sub');
const heroModelLabel = document.getElementById('hero-model-label');
const modelCards = document.getElementById('model-cards');
const compareTbody = document.getElementById('compare-tbody');
const healthRows = document.getElementById('health-rows');
const faqRows = document.getElementById('faq-rows');
const fixedBar = document.getElementById('fixed-bar');
const fixedSub = document.getElementById('fixed-sub');
const fixedPrice = document.getElementById('fixed-price');
const hambBtn = document.getElementById('hamb-btn');
const hambOpenIcon = document.getElementById('hamb-icon-open');
const hambCloseIcon = document.getElementById('hamb-icon-close');
const mobileNav = document.getElementById('mobile-nav');
const dialog = document.getElementById('consult-dialog');
const dialogBody = document.getElementById('dialog-body');

function getPlan(id) {
  return plans.find(p => p.id === id) || plans[0];
}

function renderCards() {
  modelCards.innerHTML = plans.map(p => `
    <article class="product ${selectedModel === p.id ? 'selected' : ''}">
      <button type="button" class="photo" data-pick="${p.id}" aria-label="${p.size} 모델 선택" aria-pressed="${selectedModel === p.id}">
        <img src="media/${p.photo}.webp" loading="lazy" alt="${escapeHtml(p.name)} 실제 제품" width="860" height="536">
        <span class="size-tag">${p.size}</span>
      </button>
      <div class="product-info">
        <p class="model-code">${p.model} · ${p.configuration}</p>
        <h3>${p.name}</h3>
        <p class="product-note">${p.note}</p>
        <div class="membership">${handHeartSvg}<span>간병PLUS ${p.days}</span><b>최장 ${p.days}일</b></div>
        <p class="product-price"><span>월</span> ${money(p.monthly)}</p>
        <p class="total">60개월 총 납부액 <strong>${money(p.monthly * 60)}</strong></p>
        <button type="button" class="button card-button" data-card-consult="${p.id}">${p.size} 상담받기</button>
      </div>
    </article>
  `).join('');
}

function renderCompareTable() {
  compareTbody.innerHTML = plans.map(p => `
    <tr>
      <th>${p.size}</th>
      <td>${money(p.monthly)}</td>
      <td>${money(p.monthly * 60)}</td>
      <td>최장 ${p.days}일</td>
    </tr>
  `).join('');
}

function renderHealthAndFaq() {
  healthRows.innerHTML = benefits.map((b, idx) => `
    <details${idx === 0 ? ' open' : ''}>
      <summary>
        <span><b>${b.name}</b><small>${b.intro}</small></span>
        ${plusSvg}
      </summary>
      <ul>${b.details.map(d => `<li>${checkSvg}${d}</li>`).join('')}</ul>
    </details>
  `).join('');

  faqRows.innerHTML = faqs.map(([q, a]) => `
    <details>
      <summary>${q}<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M5 12h14"/><path d="M12 5v14"/></svg></summary>
      <p>${a}</p>
    </details>
  `).join('');
}

function syncSelectionUI() {
  const plan = getPlan(selectedModel);
  heroPriceLabel.textContent = `${plan.size} 월 ${money(plan.monthly)}`;
  heroPriceSub.textContent = `60개월 · 간병 최장 ${plan.days}일`;
  heroModelLabel.textContent = `${plan.model} · ${plan.size}`;

  const idx = Math.max(0, plans.findIndex(p => p.id === selectedModel));
  if (heroSlides) {
    heroSlides.style.transform = `translateX(-${idx * 100}%)`;
  }

  document.querySelectorAll('[data-pick]').forEach(el => {
    const isMatch = el.dataset.pick === selectedModel;
    el.classList.toggle('on', isMatch);
    el.setAttribute('aria-pressed', String(isMatch));
  });

  fixedSub.textContent = `${plan.size} · 간병 최장 ${plan.days}일`;
  fixedPrice.textContent = `월 ${money(plan.monthly)}`;

  renderCards();
}

function pickModel(id) {
  if (!plans.some(p => p.id === id)) return;
  selectedModel = id;
  interestModel = id;
  syncSelectionUI();
  startHeroAutoSwipe();
}

const HERO_SWIPE_MS = 2000;
let heroSwipeTimer = null;
let heroHoverPaused = false;

function stopHeroAutoSwipe() {
  if (heroSwipeTimer !== null) {
    clearInterval(heroSwipeTimer);
    heroSwipeTimer = null;
  }
}

function startHeroAutoSwipe() {
  stopHeroAutoSwipe();
  heroSwipeTimer = setInterval(() => {
    if (heroHoverPaused || document.hidden || dialog.open) return;
    const currentIdx = plans.findIndex(p => p.id === selectedModel);
    const nextPlan = plans[(currentIdx + 1) % plans.length];
    selectedModel = nextPlan.id;
    interestModel = nextPlan.id;
    syncSelectionUI();
  }, HERO_SWIPE_MS);
}

if (heroVisual) {
  heroVisual.addEventListener('mouseenter', () => { heroHoverPaused = true; });
  heroVisual.addEventListener('mouseleave', () => { heroHoverPaused = false; });
}

function setMenuOpen(open) {
  menuOpen = open;
  mobileNav.hidden = !open;
  hambBtn.setAttribute('aria-expanded', String(open));
  hambBtn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  hambOpenIcon.hidden = open;
  hambCloseIcon.hidden = !open;
}

function formatPhoneInput(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return digits.slice(0, 3) + '-' + digits.slice(3);
  if (digits.length === 10) return digits.slice(0, 3) + '-' + digits.slice(3, 6) + '-' + digits.slice(6);
  return digits.slice(0, 3) + '-' + digits.slice(3, 7) + '-' + digits.slice(7);
}

function formSummaryHtml(id) {
  const plan = plans.find(p => p.id === id);
  if (!plan) {
    return '<p class="form-summary">세 모델의 가격과 간병 혜택을 비교해 안내받으세요.</p>';
  }
  return `<div class="form-summary"><b>월 ${money(plan.monthly)} × 60개월</b><span>총 ${money(plan.monthly * 60)} · 병원·재택 간병 최장 ${plan.days}일</span></div>`;
}

function renderConsultForm() {
  submitStatus = 'ready';
  const options = plans.map(p =>
    `<option value="${p.id}"${interestModel === p.id ? ' selected' : ''}>${p.model} ${p.size} · 간병PLUS ${p.days}</option>`
  ).join('') + `<option value="undecided"${interestModel === 'undecided' ? ' selected' : ''}>상담 후 결정</option>`;

  dialogBody.innerHTML = `
    <button type="button" class="close" id="dialog-close" aria-label="상담창 닫기">${closeSvg}</button>
    <p class="eyeline">장수돌침대 × 리본케어</p>
    <h2 id="dialog-title">상품 상담 신청</h2>
    <form id="jangsu-consult-form" novalidate>
      <fieldset id="consult-fieldset">
        <label for="interest">관심 모델</label>
        <div class="select-wrap">
          <select id="interest" name="interest">${options}</select>
          ${chevronSvg}
        </div>
        <div id="form-summary-wrap">${formSummaryHtml(interestModel)}</div>
        <label for="contact-name">이름</label>
        <input id="contact-name" name="name" required maxlength="40" autocomplete="name" placeholder="신청자 이름">
        <label for="contact-phone">연락처</label>
        <input id="contact-phone" name="phone" type="tel" required inputmode="tel" autocomplete="tel" maxlength="14" placeholder="010-0000-0000">
        <label class="consent">
          <input type="checkbox" id="contact-consent" name="consent" required>
          <span>상담을 위한 개인정보 수집·이용에 동의합니다.</span>
        </label>
        <p class="privacy">입력한 이름, 연락처, 관심 모델을 상담 요청 접수 및 회신에 사용합니다.</p>
        <p id="consult-error" class="error" role="alert" hidden></p>
        <button class="button primary submit" id="consult-submit" type="submit">상담 신청하기</button>
      </fieldset>
    </form>
  `;

  const form = document.getElementById('jangsu-consult-form');
  const fieldset = document.getElementById('consult-fieldset');
  const selectEl = document.getElementById('interest');
  const summaryWrap = document.getElementById('form-summary-wrap');
  const nameEl = document.getElementById('contact-name');
  const phoneEl = document.getElementById('contact-phone');
  const consentEl = document.getElementById('contact-consent');
  const errorEl = document.getElementById('consult-error');
  const submitBtn = document.getElementById('consult-submit');

  document.getElementById('dialog-close').addEventListener('click', closeConsultModal);

  selectEl.addEventListener('change', () => {
    interestModel = selectEl.value;
    if (interestModel !== 'undecided') {
      pickModel(interestModel);
    }
    summaryWrap.innerHTML = formSummaryHtml(interestModel);
  });

  phoneEl.addEventListener('input', () => {
    phoneEl.value = formatPhoneInput(phoneEl.value);
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (submitStatus === 'saving') return;

    const customerName = nameEl.value.trim();
    const phone = phoneEl.value.trim();
    const digits = phone.replace(/\D/g, '');
    const agreedPrivacy = consentEl.checked;

    errorEl.hidden = true;
    if (!customerName) {
      errorEl.textContent = '이름을 입력해 주세요.';
      errorEl.hidden = false;
      nameEl.focus();
      return;
    }
    if (!/^0[0-9]{8,10}$/.test(digits)) {
      errorEl.textContent = '올바른 연락처(010-0000-0000)를 입력해 주세요.';
      errorEl.hidden = false;
      phoneEl.focus();
      return;
    }
    if (!agreedPrivacy) {
      errorEl.textContent = '개인정보 수집·이용에 동의해 주세요.';
      errorEl.hidden = false;
      consentEl.focus();
      return;
    }

    const plan = plans.find(p => p.id === interestModel);
    const productId = `jangsu-${interestModel}`;
    const productName = plan
      ? `장수돌침대 ${plan.name} (월 ${money(plan.monthly)} · 간병PLUS ${plan.days})`
      : '장수돌침대 × 리본케어 (상담 후 결정)';

    submitStatus = 'saving';
    fieldset.disabled = true;
    submitBtn.textContent = '접수 중…';

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId,
          productName,
          customerName,
          phone,
          preferredTime: '언제든 가능',
          memo: plan ? `선택 모델: ${plan.model} ${plan.size} / 60개월 / 간병 최장 ${plan.days}일` : '장수돌침대 모델 상담 후 결정',
          agreedPrivacy: true
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.inquiry) {
        throw new Error(data.error || '신청을 저장하지 못했습니다. 다시 시도해 주세요.');
      }

      submitStatus = 'done';
      dialogBody.innerHTML = `
        <button type="button" class="close" id="dialog-close" aria-label="상담창 닫기">${closeSvg}</button>
        <div class="done" role="status">
          ${circleCheckSvg}
          <h2 id="dialog-title">상담 신청이 접수되었습니다.</h2>
          <p>접수번호 <strong>${escapeHtml(data.inquiry.id)}</strong></p>
          <button type="button" class="button primary" id="done-confirm-btn">확인</button>
        </div>
      `;
      document.getElementById('dialog-close').addEventListener('click', closeConsultModal);
      document.getElementById('done-confirm-btn').addEventListener('click', closeConsultModal);
    } catch (err) {
      submitStatus = 'error';
      fieldset.disabled = false;
      submitBtn.textContent = '상담 신청하기';
      errorEl.textContent = err instanceof Error && /[가-힣]/.test(err.message)
        ? err.message
        : '연결이 원활하지 않습니다. 입력하신 내용을 확인하고 다시 신청해 주세요.';
      errorEl.hidden = false;
    }
  });
}

function openConsultModal(id) {
  setMenuOpen(false);
  interestModel = id || selectedModel;
  renderConsultForm();
  if (!dialog.open) {
    dialog.showModal();
    document.body.classList.add('modal-open');
  }
}

function closeConsultModal() {
  if (submitStatus === 'saving') return;
  if (dialog.open) dialog.close();
}

document.addEventListener('click', e => {
  const pickBtn = e.target.closest('[data-pick]');
  if (pickBtn) {
    pickModel(pickBtn.dataset.pick);
    return;
  }

  const cardConsultBtn = e.target.closest('[data-card-consult]');
  if (cardConsultBtn) {
    const id = cardConsultBtn.dataset.cardConsult;
    pickModel(id);
    openConsultModal(id);
    return;
  }

  const openConsultBtn = e.target.closest('[data-open-consult]');
  if (openConsultBtn) {
    const val = openConsultBtn.dataset.openConsult;
    openConsultModal(val || selectedModel);
  }
});

hambBtn.addEventListener('click', () => setMenuOpen(!menuOpen));
mobileNav.addEventListener('click', e => {
  if (e.target.closest('a')) setMenuOpen(false);
});

dialog.addEventListener('cancel', e => {
  if (submitStatus === 'saving') e.preventDefault();
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
});
dialog.addEventListener('click', e => {
  if (e.target === dialog) closeConsultModal();
});

function updateStickyBar() {
  fixedBar.hidden = window.scrollY <= 360;
}
window.addEventListener('scroll', updateStickyBar, { passive: true });
updateStickyBar();

renderCompareTable();
renderHealthAndFaq();
syncSelectionUI();
startHeroAutoSwipe();
