const categories = ['전체', '가전·리빙', '건강·위생', '상조', '인테리어'];
const defaultCatalog = [
  {id:'jangsu',name:'장수돌침대',brand:'장수돌침대',cat:'가전·리빙',image:'room',alt:'햇살이 들어오는 침실과 원목 돌침대',intro:'부모님의 쉼을 위한 돌침대',summary:'장수돌침대와 리본케어 입원 간병을 함께 준비하는 안심패키지입니다.',fee:'월 50,000원',term:'60회 납입',total:'총 300만원'},
  {id:'lg',name:'LG 가전',brand:'LG전자',cat:'가전·리빙',image:'lg',alt:'밝은 주방의 냉장고를 표현한 연출 사진',intro:'우리 집에 필요한 생활가전',summary:'LG 생활가전에 가족 한 분의 입원 간병 혜택을 더한 구성입니다.',condition:'요금은 선택 가전과 계약 방식에 따라 달라집니다. LG전자 구독을 이용하는 경우 해당 제휴카드의 적용 조건도 확인할 수 있습니다.'},
  {id:'ceragem',name:'세라젬',brand:'세라젬',alias:'세라잼 CERAGEM',cat:'건강·위생',image:'ceragem',alt:'밝은 휴식 공간에 놓인 침대형 헬스케어 가전 연출 사진',intro:'집에서 누리는 휴식과 건강관리',summary:'세라젬 홈 헬스케어 제품과 입원 간병 혜택을 함께 구성했습니다.',condition:'제품 모델과 계약 기간에 따라 납입 조건이 달라집니다.'},
  {id:'cesco',name:'세스코',brand:'세스코',cat:'건강·위생',image:'cesco',alt:'주방에서 위생 상태를 확인하는 작업자 연출 사진',intro:'생활공간을 위한 위생관리',summary:'세스코의 생활 위생관리와 가족을 위한 입원 간병을 함께 준비하는 상품입니다.',condition:'관리 대상 공간과 선택 서비스에 따라 이용 범위와 요금이 달라집니다.'},
  {id:'sono',name:'소노아임레디 일반상조',brand:'소노아임레디',cat:'상조',image:'album',alt:'나란히 앉아 사진첩을 보는 아버지와 아들',intro:'가족을 위해 미리 준비하는 상조',summary:'소노아임레디 일반상조에 지정 대상자 한 분을 위한 입원 간병을 더했습니다.',fee:'월 18,500원',term:'240회 납입',total:'총 444만원'},
  {id:'hyowon',name:'효원상조 가전결합',brand:'효원상조',cat:'상조',image:'hyowon',alt:'따뜻한 색감의 세탁실에 놓인 세탁기와 건조기 연출 사진',intro:'가전과 상조를 함께 준비하는 구성',summary:'효원상조의 가전결합 상품에 리본케어 입원 간병패키지를 더했습니다.',condition:'결합하는 가전과 상조 상품에 따라 월 납입액, 회차별 납입 구조, 만기 조건이 달라집니다.'},
  {id:'kcc',name:'KCC 홈씨씨 창호렌탈',brand:'KCC 홈씨씨',cat:'인테리어',image:'kcc',alt:'큰 창과 흰색 창호 프레임으로 빛이 드는 거실 연출 사진',intro:'창호 교체를 월 렌탈료로',summary:'KCC 홈씨씨 창호렌탈과 가족 입원 간병 혜택을 한 번에 준비하는 구성입니다.',condition:'월 렌탈료는 창호 규격, 시공 범위, 렌탈 기간에 따라 달라집니다.'}
];
let catalog = [...defaultCatalog];

const grid=document.getElementById('grid'), filters=document.getElementById('filters'), searchBox=document.getElementById('search-box'), input=document.getElementById('search-input'), dialog=document.getElementById('detail-dialog');
let category='전체';
const normalize=value=>value.toLocaleLowerCase('ko').replace(/\s+/g,'');
const escapeHtml=str=>String(str||'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const plus='<svg aria-hidden="true" viewBox="0 0 20 20"><path d="M10 4v12M4 10h12"/></svg>';
const closeIcon='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>';
filters.innerHTML=categories.map(name=>'<button type="button" data-category="'+name+'">'+name+'</button>').join('');

function draw(){
  const query=normalize(input.value);
  const items=catalog.filter(p=>(category==='전체'||p.cat===category)&&normalize([p.name,p.brand,p.alias||'',p.cat,p.intro].join(' ')).includes(query));
  filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===category)));
  document.getElementById('count').textContent=items.length+'개 상품';
  grid.dataset.layout=items.length===7?'all':'filtered';
  grid.innerHTML=items.length?items.map(p=>'<article class="product-card"><a class="product-link" href="?product='+encodeURIComponent(p.id)+'" data-product="'+escapeHtml(p.id)+'" aria-label="'+escapeHtml(p.name)+' 상품 구성 보기"><div class="product-image"><img src="media/'+escapeHtml(p.image)+'.webp" loading="lazy" alt="'+escapeHtml(p.alt)+'"><span class="care-tag">간병패키지 포함</span></div><div class="product-copy"><div class="card-cat">'+escapeHtml(p.cat)+'</div><h3>'+escapeHtml(p.name)+'</h3><p>'+escapeHtml(p.intro)+'</p>'+(p.fee?'<div class="card-price">'+escapeHtml(p.fee)+' <span>· '+escapeHtml(p.term)+'</span></div>':'')+'<span class="expand">'+plus+'</span></div></a></article>').join(''):'<div class="empty"><h3>검색된 상품이 없습니다.</h3><button data-reset type="button">전체 상품 보기</button></div>';
}
function reset(){category='전체';input.value='';draw();}
filters.addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(b){category=b.dataset.category;draw();}});
grid.addEventListener('click',e=>{if(e.target.closest('[data-reset]'))reset();});
document.getElementById('search-shortcut').addEventListener('click',()=>{searchBox.hidden=false;reset();document.getElementById('products').scrollIntoView();input.focus({preventScroll:true});});
document.getElementById('search-close').addEventListener('click',()=>{searchBox.hidden=true;reset();document.getElementById('search-shortcut').focus();});
input.addEventListener('input',draw);
draw();

const careFacts='<dl class="modal-facts"><div><dt>지원 범위</dt><dd>서비스 기간 중 총 1회, 최장 3일</dd></div><div><dt>서비스 기간</dt><dd>최초 6개월 대기 후, 가입 7~30개월차</dd></div><div><dt>간병 대상</dt><dd>가입 시 미리 지정한 1명</dd></div></dl>';
const careRules='<p class="note">한 번의 간병이 끝나면 잔여 일수는 소멸하며 분할·이월·양도할 수 없습니다. 한도 초과분은 별도 부담입니다. 제휴상품 연체·해약 시 자격이 중단되며 연체 해소 시 회복됩니다.</p>';
const lgLink='https://www.lge.co.kr/care-solutions/rentalService-benefits';

function consultFormHtml(selectedId){
  const options = catalog.map(p=>`<option value="${escapeHtml(p.id)}"${selectedId===p.id?' selected':''}>${escapeHtml(p.name)} (${escapeHtml(p.cat)})</option>`).join('') +
    `<option value="care"${selectedId==='care'?' selected':''}>리본케어 간병패키지 일반 문의</option>` +
    `<option value="card"${selectedId==='card'?' selected':''}>LG 가전 구독 제휴카드 문의</option>` +
    `<option value="general"${!selectedId||selectedId==='general'?' selected':''}>일반 제휴상품 상담</option>`;

  return `
    <div class="modal-text no-photo">
      <p class="eyebrow blue">티유셀렉트 상담 접수</p>
      <h2 id="detail-title">무료 상담 신청</h2>
      <p>관심 있는 상품과 연락처를 남겨주시면 전담 상담사가 순차적으로 안내해 드립니다.</p>
      <form id="consult-form" class="consult-form" novalidate>
        <div class="field">
          <label for="consult-product">상담 희망 상품</label>
          <select id="consult-product" name="productId">${options}</select>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="consult-name">성함 <span class="req" aria-hidden="true">*</span></label>
            <input id="consult-name" name="customerName" type="text" placeholder="홍길동" required autocomplete="name">
          </div>
          <div class="field">
            <label for="consult-phone">연락처 <span class="req" aria-hidden="true">*</span></label>
            <input id="consult-phone" name="phone" type="tel" inputmode="numeric" placeholder="010-1234-5678" required autocomplete="tel">
          </div>
        </div>
        <div class="field">
          <label for="consult-time">희망 연락 시간대</label>
          <select id="consult-time" name="preferredTime">
            <option value="언제든 가능">언제든 가능</option>
            <option value="오전 (09:00~12:00)">오전 (09:00~12:00)</option>
            <option value="오후 (12:00~18:00)">오후 (12:00~18:00)</option>
            <option value="저녁 (18:00 이후)">저녁 (18:00 이후)</option>
          </select>
        </div>
        <div class="field">
          <label for="consult-memo">문의사항 / 간병 대상자 메모 (선택)</label>
          <textarea id="consult-memo" name="memo" rows="3" placeholder="예: 부모님 돌침대 결합 조건 및 간병패키지 가입 문의"></textarea>
        </div>
        <div class="privacy-box">
          <label class="checkbox-label">
            <input type="checkbox" id="consult-agree" name="agreedPrivacy" required>
            <span><strong>[필수]</strong> 개인정보 수집 및 이용에 동의합니다.</span>
          </label>
          <details>
            <summary>수집 항목 및 이용 목적 보기</summary>
            <p class="note">수집 항목: 성함, 연락처, 상담 희망 상품 및 문의 내용 / 이용 목적: 제휴상품 및 리본케어 간병패키지 상담 안내 / 보유 기간: 상담 완료 후 6개월</p>
          </details>
        </div>
        <p id="consult-error" class="form-error" role="alert" hidden></p>
        <button type="submit" class="pill primary submit-btn" id="consult-submit">상담 신청하기</button>
      </form>
    </div>
  `;
}

function content(product,info,prefillProductId){
 if(info==='consult'){
  return consultFormHtml(prefillProductId || '');
 }
 if(product){
  return '<img class="modal-photo" src="media/'+escapeHtml(product.image)+'.webp" alt="'+escapeHtml(product.alt)+'"><div class="modal-text"><p class="eyebrow blue">'+escapeHtml(product.brand)+' × 리본케어</p><h2 id="detail-title">'+escapeHtml(product.name)+'</h2><p>'+escapeHtml(product.summary)+'</p>'+(product.fee?'<div class="price-panel"><strong>'+escapeHtml(product.fee)+'</strong><span>'+escapeHtml(product.term)+' · '+escapeHtml(product.total)+'</span></div>':'<div class="condition-panel"><b>상품 이용 조건</b><p>'+escapeHtml(product.condition)+'</p></div>')+'<h3>함께 제공되는 간병패키지</h3>'+careFacts+'<details><summary>간병 이용 시 확인할 점</summary>'+careRules+'</details><div class="modal-actions"><a class="pill primary" href="?info=consult&product='+encodeURIComponent(product.id)+'" data-info="consult" data-consult-product="'+escapeHtml(product.id)+'">이 상품 상담 신청하기</a>'+(product.id==='jangsu'?'<a class="pill outlined" href="jangsu.html">전용 페이지 보기</a>':'')+(product.id==='lg'?'<a class="external" href="'+lgLink+'" target="_blank" rel="noopener">LG전자 구독 제휴카드 안내</a>':'')+'</div></div>';
 }
 if(info==='care'){
  return '<img class="modal-photo care-modal-photo" src="media/care.webp" alt="병실에서 환자와 함께하는 간병인 연출 이미지"><div class="modal-text"><p class="eyebrow blue">리본케어 플러스3</p><h2 id="detail-title">간병패키지 이용안내</h2><p>티유셀렉트의 모든 제휴상품에는 입원 시 전문 간병인을 지원하는 리본케어 패키지가 포함됩니다.</p>'+careFacts+careRules+'<h3>이용 신청</h3><p>서비스 기간 중 입원 일정이 정해지면 리본케어에 신청해 주세요. 제공 지역과 배정 가능 일정은 접수 시 확인합니다.</p><div class="modal-actions"><a class="pill primary" href="?info=consult&product=care" data-info="consult" data-consult-product="care">간병패키지 상담 신청</a><a class="external" href="https://livoncare.vercel.app/care-plus" target="_blank" rel="noopener">리본케어 서비스 안내</a></div></div>';
 }
 if(info==='card'){
  return '<div class="modal-text no-photo"><p class="eyebrow blue">LG전자 가전 구독</p><h2 id="detail-title">제휴카드 할인 조건</h2><p>LG전자 구독료를 자동납부하는 고객에게 카드사가 제공하는 청구할인입니다.</p><dl class="modal-facts"><div><dt>적용 대상</dt><dd>선택한 카드의 할인 대상인 LG전자 구독 계약</dd></div><div><dt>납부 방법</dt><dd>해당 제휴카드를 구독료 자동납부 카드로 등록</dd></div><div><dt>할인 조건</dt><dd>카드별 전월 이용실적과 월 할인한도 적용</dd></div></dl><p class="note">할인 금액과 실적 제외 항목은 카드마다 다릅니다. 선택한 구독 계약에 적용되는 조건은 LG전자 안내에서 확인하세요.</p><div class="modal-actions"><a class="pill primary" href="?info=consult&product=card" data-info="consult" data-consult-product="card">제휴카드 상담 신청</a><a class="external" href="'+lgLink+'" target="_blank" rel="noopener">LG전자 카드별 혜택 보기</a></div></div>';
 }
 return '';
}

function formatPhoneInput(value){
  const digits = value.replace(/\D/g,'').slice(0,11);
  if(digits.length <= 3) return digits;
  if(digits.length <= 7) return digits.slice(0,3)+'-'+digits.slice(3);
  if(digits.length === 10) return digits.slice(0,3)+'-'+digits.slice(3,6)+'-'+digits.slice(6);
  return digits.slice(0,3)+'-'+digits.slice(3,7)+'-'+digits.slice(7);
}

function bindConsultForm(){
  const form = document.getElementById('consult-form');
  if(!form) return;
  const phoneEl = document.getElementById('consult-phone');
  const errorEl = document.getElementById('consult-error');
  const submitBtn = document.getElementById('consult-submit');

  phoneEl.addEventListener('input', () => {
    phoneEl.value = formatPhoneInput(phoneEl.value);
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    errorEl.hidden = true;
    const customerName = document.getElementById('consult-name').value.trim();
    const phone = phoneEl.value.trim();
    const digits = phone.replace(/\D/g,'');
    const productId = document.getElementById('consult-product').value;
    const preferredTime = document.getElementById('consult-time').value;
    const memo = document.getElementById('consult-memo').value.trim();
    const agreedPrivacy = document.getElementById('consult-agree').checked;

    if(!customerName){
      errorEl.textContent = '성함을 입력해 주세요.';
      errorEl.hidden = false;
      document.getElementById('consult-name').focus();
      return;
    }
    if(digits.length < 9 || digits.length > 11){
      errorEl.textContent = '올바른 연락처(9~11자리 숫자)를 입력해 주세요.';
      errorEl.hidden = false;
      phoneEl.focus();
      return;
    }
    if(!agreedPrivacy){
      errorEl.textContent = '개인정보 수집 및 이용에 동의해 주세요.';
      errorEl.hidden = false;
      document.getElementById('consult-agree').focus();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = '접수 중...';

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, customerName, phone, preferredTime, memo, agreedPrivacy })
      });
      const data = await res.json();
      if(!res.ok){
        throw new Error(data.error || '상담 신청에 실패했습니다.');
      }
      const inq = data.inquiry;
      document.getElementById('dialog-body').innerHTML = `
        <button type="button" class="close-modal" aria-label="닫기">${closeIcon}</button>
        <div class="modal-text no-photo consult-done">
          <p class="eyebrow blue">접수 완료</p>
          <h2 id="detail-title">상담 신청이 접수되었습니다.</h2>
          <p>전담 상담사가 확인 후 빠른 시간 내에 연락드리겠습니다.</p>
          <dl class="modal-facts">
            <div><dt>접수번호</dt><dd>${escapeHtml(inq.id)}</dd></div>
            <div><dt>신청 상품</dt><dd>${escapeHtml(inq.productName)}</dd></div>
            <div><dt>신청자</dt><dd>${escapeHtml(inq.customerName)} (${escapeHtml(inq.phone)})</dd></div>
            <div><dt>희망 시간</dt><dd>${escapeHtml(inq.preferredTime)}</dd></div>
          </dl>
          <div class="modal-actions">
            <button type="button" class="pill primary" id="done-close-btn">상품 계속 둘러보기</button>
          </div>
        </div>
      `;
      document.getElementById('done-close-btn').addEventListener('click', closeDetail);
    } catch (err) {
      errorEl.textContent = err.message || '서버와 통신할 수 없습니다. 잠시 후 다시 시도해 주세요.';
      errorEl.hidden = false;
      submitBtn.disabled = false;
      submitBtn.textContent = '상담 신청하기';
    }
  });
}

function syncDialog(){
 const params=new URLSearchParams(location.search);
 const info = params.get('info');
 const prodParam = params.get('product');
 const product = info==='consult' ? null : catalog.find(p=>p.id===prodParam);
 const html=content(product,info,prodParam);
 if(!html){if(dialog.open)dialog.close();return;}
 document.getElementById('dialog-body').innerHTML='<button type="button" class="close-modal" aria-label="닫기">'+closeIcon+'</button>'+html;
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;document.body.classList.add('modal-open');
 if(info==='consult') bindConsultForm();
}
function closeDetail(){
 if(history.state?.tuDialog){history.back();return;}
 const url=new URL(location.href);url.searchParams.delete('product');url.searchParams.delete('info');history.replaceState(null,'',url);syncDialog();
}
document.addEventListener('click',e=>{
 const trigger=e.target.closest('a[data-product],a[data-info]');
 if(!trigger||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
 e.preventDefault();const url=new URL(trigger.href);url.hash=location.hash;
 history.pushState({tuDialog:true},'',url);syncDialog();
});
dialog.addEventListener('click',e=>{if(e.target.closest('.close-modal')||e.target===dialog)closeDetail();});
dialog.addEventListener('cancel',e=>{e.preventDefault();closeDetail();});
dialog.addEventListener('close',()=>document.body.classList.remove('modal-open'));
window.addEventListener('popstate',syncDialog);syncDialog();

fetch('/api/products').then(r=>r.ok?r.json():null).then(data=>{
  if(data&&Array.isArray(data.products)&&data.products.length){
    catalog=data.products;
    draw();
    if(dialog.open)syncDialog();
  }
}).catch(()=>{});
