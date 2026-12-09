const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const ROOT = path.resolve(__dirname, '..');
const BUNDLED_DATA_DIR = path.join(ROOT, 'data');
const IS_VERCEL = Boolean(process.env.VERCEL);
const DATA_DIR = IS_VERCEL ? '/tmp/tu-select-data' : BUNDLED_DATA_DIR;
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');
const ADMIN_PASSCODE = process.env.ADMIN_PASSCODE || 'admin1234';
const TOKEN_SECRET = process.env.TOKEN_SECRET || `tu-select-secret-${ADMIN_PASSCODE}`;

const DEFAULT_PRODUCTS = [
  {
    id: 'jangsu',
    name: '장수돌침대',
    brand: '장수돌침대',
    cat: '가전·리빙',
    image: 'room',
    alt: '햇살이 들어오는 침실과 원목 돌침대',
    intro: '부모님의 쉼을 위한 돌침대',
    summary: '장수돌침대와 리본케어 입원 간병을 함께 준비하는 안심패키지입니다.',
    fee: '월 50,000원',
    term: '60회 납입',
    total: '총 300만원',
    condition: '',
    active: true
  },
  {
    id: 'lg',
    name: 'LG 가전',
    brand: 'LG전자',
    cat: '가전·리빙',
    image: 'lg',
    alt: '밝은 주방의 냉장고를 표현한 연출 사진',
    intro: '우리 집에 필요한 생활가전',
    summary: 'LG 생활가전에 가족 한 분의 입원 간병 혜택을 더한 구성입니다.',
    fee: '',
    term: '',
    total: '',
    condition: '요금은 선택 가전과 계약 방식에 따라 달라집니다. LG전자 구독을 이용하는 경우 해당 제휴카드의 적용 조건도 확인할 수 있습니다.',
    active: true
  },
  {
    id: 'ceragem',
    name: '세라젬',
    brand: '세라젬',
    alias: '세라잼 CERAGEM',
    cat: '건강·위생',
    image: 'ceragem',
    alt: '밝은 휴식 공간에 놓인 침대형 헬스케어 가전 연출 사진',
    intro: '집에서 누리는 휴식과 건강관리',
    summary: '세라젬 홈 헬스케어 제품과 입원 간병 혜택을 함께 구성했습니다.',
    fee: '',
    term: '',
    total: '',
    condition: '제품 모델과 계약 기간에 따라 납입 조건이 달라집니다.',
    active: true
  },
  {
    id: 'cesco',
    name: '세스코',
    brand: '세스코',
    cat: '건강·위생',
    image: 'cesco',
    alt: '주방에서 위생 상태를 확인하는 작업자 연출 사진',
    intro: '생활공간을 위한 위생관리',
    summary: '세스코의 생활 위생관리와 가족을 위한 입원 간병을 함께 준비하는 상품입니다.',
    fee: '',
    term: '',
    total: '',
    condition: '관리 대상 공간과 선택 서비스에 따라 이용 범위와 요금이 달라집니다.',
    active: true
  },
  {
    id: 'sono',
    name: '소노아임레디 일반상조',
    brand: '소노아임레디',
    cat: '상조',
    image: 'album',
    alt: '나란히 앉아 사진첩을 보는 아버지와 아들',
    intro: '가족을 위해 미리 준비하는 상조',
    summary: '소노아임레디 일반상조에 지정 대상자 한 분을 위한 입원 간병을 더했습니다.',
    fee: '월 18,500원',
    term: '240회 납입',
    total: '총 444만원',
    condition: '',
    active: true
  },
  {
    id: 'hyowon',
    name: '효원상조 가전결합',
    brand: '효원상조',
    cat: '상조',
    image: 'hyowon',
    alt: '따뜻한 색감의 세탁실에 놓인 세탁기와 건조기 연출 사진',
    intro: '가전과 상조를 함께 준비하는 구성',
    summary: '효원상조의 가전결합 상품에 리본케어 입원 간병패키지를 더했습니다.',
    fee: '',
    term: '',
    total: '',
    condition: '결합하는 가전과 상조 상품에 따라 월 납입액, 회차별 납입 구조, 만기 조건이 달라집니다.',
    active: true
  },
  {
    id: 'kcc',
    name: 'KCC 홈씨씨 창호렌탈',
    brand: 'KCC 홈씨씨',
    cat: '인테리어',
    image: 'kcc',
    alt: '큰 창과 흰색 창호 프레임으로 빛이 드는 거실 연출 사진',
    intro: '창호 교체를 월 렌탈료로',
    summary: 'KCC 홈씨씨 창호렌탈과 가족 입원 간병 혜택을 한 번에 준비하는 구성입니다.',
    fee: '',
    term: '',
    total: '',
    condition: '월 렌탈료는 창호 규격, 시공 범위, 렌탈 기간에 따라 달라집니다.',
    active: true
  }
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
};

function ensureDataFiles() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(PRODUCTS_FILE)) {
    const bundledProducts = path.join(BUNDLED_DATA_DIR, 'products.json');
    const initial = fs.existsSync(bundledProducts)
      ? fs.readFileSync(bundledProducts, 'utf8')
      : JSON.stringify(DEFAULT_PRODUCTS, null, 2);
    fs.writeFileSync(PRODUCTS_FILE, initial, 'utf8');
  }
  if (!fs.existsSync(INQUIRIES_FILE)) {
    const bundledInquiries = path.join(BUNDLED_DATA_DIR, 'inquiries.json');
    const initial = fs.existsSync(bundledInquiries)
      ? fs.readFileSync(bundledInquiries, 'utf8')
      : '[]';
    fs.writeFileSync(INQUIRIES_FILE, initial, 'utf8');
  }
}

function readJson(filePath) {
  ensureDataFiles();
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function writeJson(filePath, data) {
  ensureDataFiles();
  const tmp = filePath + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmp, filePath);
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function parseBody(req) {
  if (req.body !== undefined) {
    if (typeof req.body === 'object' && req.body !== null) return Promise.resolve(req.body);
    if (typeof req.body === 'string') {
      try {
        return Promise.resolve(JSON.parse(req.body || '{}'));
      } catch {
        return Promise.reject(new Error('Invalid JSON'));
      }
    }
  }
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', chunk => {
      raw += chunk;
      if (raw.length > 1024 * 1024) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function createToken() {
  const exp = Date.now() + 1000 * 60 * 60 * 12;
  const payload = Buffer.from(JSON.stringify({ exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token) {
  const parts = String(token || '').split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expected = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('base64url');
  if (sig.length !== expected.length) return false;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return typeof data.exp === 'number' && data.exp > Date.now();
  } catch {
    return false;
  }
}

function isAuthorized(req) {
  const header = req.headers.authorization || '';
  const match = header.match(/^Bearer\s+(.+)$/i);
  if (!match) return false;
  return verifyToken(match[1]);
}

function generateInquiryId(inquiries) {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const prefix = `TU-${y}${m}${d}-`;
  const todayCount = inquiries.filter(item => item.id.startsWith(prefix)).length;
  return prefix + String(todayCount + 1).padStart(4, '0');
}

function normalizePhone(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.length === 11) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return String(phone || '').trim();
}

function serveStatic(reqPath, res) {
  let cleanPath = reqPath === '/' ? '/index.html' : reqPath;
  const safePath = path.normalize(cleanPath).replace(/^(\.\.[/\\])+/, '');
  const fullPath = path.join(ROOT, safePath);

  if (
    !fullPath.startsWith(ROOT) ||
    fullPath.startsWith(BUNDLED_DATA_DIR) ||
    fullPath.startsWith(path.join(ROOT, 'lib')) ||
    fullPath.startsWith(path.join(ROOT, 'api')) ||
    path.basename(fullPath) === 'server.js'
  ) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(fullPath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.webp' ? 'public, max-age=3600' : 'no-cache'
    });
    fs.createReadStream(fullPath).pipe(res);
  });
}

async function handleApi(req, res, url) {
  const { pathname, searchParams } = url;
  const method = req.method || 'GET';

  if (pathname === '/api/health' && method === 'GET') {
    return sendJson(res, 200, { ok: true, vercel: IS_VERCEL, time: new Date().toISOString() });
  }

  if (pathname === '/api/admin/login' && method === 'POST') {
    const body = await parseBody(req);
    if (String(body.passcode || '') !== ADMIN_PASSCODE) {
      return sendJson(res, 401, { error: '관리자 비밀번호가 올바르지 않습니다.' });
    }
    return sendJson(res, 200, { token: createToken() });
  }

  if (pathname === '/api/products' && method === 'GET') {
    const products = readJson(PRODUCTS_FILE);
    const includeInactive = searchParams.get('all') === '1' && isAuthorized(req);
    const filtered = includeInactive ? products : products.filter(p => p.active !== false);
    return sendJson(res, 200, { products: filtered });
  }

  if (pathname === '/api/products' && method === 'POST') {
    if (!isAuthorized(req)) return sendJson(res, 401, { error: '인증이 필요합니다.' });
    const body = await parseBody(req);
    const products = readJson(PRODUCTS_FILE);
    const id = String(body.id || '').trim().toLowerCase().replace(/[^a-z0-9-_]/g, '');
    if (!id || !body.name || !body.brand || !body.cat) {
      return sendJson(res, 400, { error: '상품 ID, 상품명, 브랜드, 카테고리는 필수입니다.' });
    }
    if (products.some(p => p.id === id)) {
      return sendJson(res, 409, { error: '이미 존재하는 상품 ID입니다.' });
    }
    const newProduct = {
      id,
      name: String(body.name).trim(),
      brand: String(body.brand).trim(),
      alias: String(body.alias || '').trim(),
      cat: String(body.cat).trim(),
      image: String(body.image || 'room').trim(),
      alt: String(body.alt || `${body.name} 연출 이미지`).trim(),
      intro: String(body.intro || '').trim(),
      summary: String(body.summary || '').trim(),
      fee: String(body.fee || '').trim(),
      term: String(body.term || '').trim(),
      total: String(body.total || '').trim(),
      condition: String(body.condition || '').trim(),
      active: body.active !== false
    };
    products.push(newProduct);
    writeJson(PRODUCTS_FILE, products);
    return sendJson(res, 201, { product: newProduct });
  }

  const productMatch = pathname.match(/^\/api\/products\/([a-z0-9-_]+)$/i);
  if (productMatch) {
    if (!isAuthorized(req)) return sendJson(res, 401, { error: '인증이 필요합니다.' });
    const productId = productMatch[1];
    const products = readJson(PRODUCTS_FILE);
    const idx = products.findIndex(p => p.id === productId);
    if (idx === -1) return sendJson(res, 404, { error: '상품을 찾을 수 없습니다.' });

    if (method === 'PUT') {
      const body = await parseBody(req);
      const current = products[idx];
      products[idx] = {
        ...current,
        name: body.name !== undefined ? String(body.name).trim() : current.name,
        brand: body.brand !== undefined ? String(body.brand).trim() : current.brand,
        alias: body.alias !== undefined ? String(body.alias).trim() : (current.alias || ''),
        cat: body.cat !== undefined ? String(body.cat).trim() : current.cat,
        image: body.image !== undefined ? String(body.image).trim() : current.image,
        alt: body.alt !== undefined ? String(body.alt).trim() : current.alt,
        intro: body.intro !== undefined ? String(body.intro).trim() : current.intro,
        summary: body.summary !== undefined ? String(body.summary).trim() : current.summary,
        fee: body.fee !== undefined ? String(body.fee).trim() : (current.fee || ''),
        term: body.term !== undefined ? String(body.term).trim() : (current.term || ''),
        total: body.total !== undefined ? String(body.total).trim() : (current.total || ''),
        condition: body.condition !== undefined ? String(body.condition).trim() : (current.condition || ''),
        active: body.active !== undefined ? Boolean(body.active) : current.active !== false
      };
      writeJson(PRODUCTS_FILE, products);
      return sendJson(res, 200, { product: products[idx] });
    }

    if (method === 'DELETE') {
      products.splice(idx, 1);
      writeJson(PRODUCTS_FILE, products);
      return sendJson(res, 200, { ok: true });
    }
  }

  if (pathname === '/api/inquiries' && method === 'POST') {
    const body = await parseBody(req);
    const customerName = String(body.customerName || '').trim();
    const rawPhone = String(body.phone || '').replace(/\D/g, '');
    const productId = String(body.productId || 'general').trim();
    const agreedPrivacy = Boolean(body.agreedPrivacy);

    if (!customerName) {
      return sendJson(res, 400, { error: '성함을 입력해 주세요.' });
    }
    if (rawPhone.length < 9 || rawPhone.length > 11) {
      return sendJson(res, 400, { error: '올바른 연락처를 입력해 주세요.' });
    }
    if (!agreedPrivacy) {
      return sendJson(res, 400, { error: '개인정보 수집 및 이용 동의가 필요합니다.' });
    }

    const products = readJson(PRODUCTS_FILE);
    const matched = products.find(p => p.id === productId);
    const fallbackNames = {
      care: '리본케어 간병패키지 일반 문의',
      card: 'LG 가전 구독 제휴카드 문의',
      general: '일반 제휴상품 상담',
      'jangsu-single': '장수돌침대 아일 스타파 싱글 (월 49,900원 · 간병PLUS 7)',
      'jangsu-queen': '장수돌침대 7120Q 퀸 (월 79,900원 · 간병PLUS 15)',
      'jangsu-twin': '장수돌침대 아일 스타파 트윈 (월 109,900원 · 간병PLUS 30)',
      'jangsu-undecided': '장수돌침대 × 리본케어 (상담 후 결정)'
    };
    const productName = matched ? matched.name : (fallbackNames[productId] || String(body.productName || '제휴상품 상담'));

    const inquiries = readJson(INQUIRIES_FILE);
    const now = new Date().toISOString();
    const inquiry = {
      id: generateInquiryId(inquiries),
      productId,
      productName,
      customerName,
      phone: normalizePhone(rawPhone),
      preferredTime: String(body.preferredTime || '언제든 가능').trim(),
      memo: String(body.memo || '').trim(),
      agreedPrivacy: true,
      status: '접수대기',
      adminNote: '',
      createdAt: now,
      updatedAt: now
    };

    inquiries.unshift(inquiry);
    writeJson(INQUIRIES_FILE, inquiries);
    return sendJson(res, 201, { inquiry });
  }

  if (pathname === '/api/inquiries' && method === 'GET') {
    if (!isAuthorized(req)) return sendJson(res, 401, { error: '인증이 필요합니다.' });
    const inquiries = readJson(INQUIRIES_FILE);
    const status = searchParams.get('status') || '';
    const q = (searchParams.get('q') || '').trim().toLowerCase();

    const filtered = inquiries.filter(item => {
      if (status && status !== '전체' && item.status !== status) return false;
      if (q) {
        const hay = `${item.id} ${item.customerName} ${item.phone} ${item.productName} ${item.memo}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const stats = {
      total: inquiries.length,
      waiting: inquiries.filter(i => i.status === '접수대기').length,
      inProgress: inquiries.filter(i => i.status === '상담중').length,
      completed: inquiries.filter(i => i.status === '상담완료').length,
      onHold: inquiries.filter(i => i.status === '보류').length
    };

    return sendJson(res, 200, { inquiries: filtered, stats });
  }

  const inquiryMatch = pathname.match(/^\/api\/inquiries\/([a-z0-9-]+)$/i);
  if (inquiryMatch) {
    if (!isAuthorized(req)) return sendJson(res, 401, { error: '인증이 필요합니다.' });
    const inquiryId = inquiryMatch[1];
    const inquiries = readJson(INQUIRIES_FILE);
    const idx = inquiries.findIndex(i => i.id === inquiryId);
    if (idx === -1) return sendJson(res, 404, { error: '상담 내역을 찾을 수 없습니다.' });

    if (method === 'PATCH') {
      const body = await parseBody(req);
      const allowedStatuses = ['접수대기', '상담중', '상담완료', '보류'];
      if (body.status !== undefined) {
        if (!allowedStatuses.includes(body.status)) {
          return sendJson(res, 400, { error: '유효하지 않은 상태값입니다.' });
        }
        inquiries[idx].status = body.status;
      }
      if (body.adminNote !== undefined) {
        inquiries[idx].adminNote = String(body.adminNote).trim();
      }
      inquiries[idx].updatedAt = new Date().toISOString();
      writeJson(INQUIRIES_FILE, inquiries);
      return sendJson(res, 200, { inquiry: inquiries[idx] });
    }

    if (method === 'DELETE') {
      inquiries.splice(idx, 1);
      writeJson(INQUIRIES_FILE, inquiries);
      return sendJson(res, 200, { ok: true });
    }
  }

  return sendJson(res, 404, { error: 'Not Found' });
}

module.exports = {
  ensureDataFiles,
  handleApi,
  serveStatic,
  sendJson
};
