# 티유셀렉트 제휴상품관

제휴상품 탐색·검색, 무료 상담 접수, 관리자 대시보드를 포함한 풀스택 웹 애플리케이션입니다. (외부 패키지 설치 없이 Node.js 내장 모듈만으로 동작합니다.)

## 실행
`TU_Select_Antigravity` 폴더에서 아래 명령으로 로컬 서버를 실행합니다.

```powershell
node server.js
```

또는:

```powershell
npm start
```

- 제휴상품관 메인: `http://127.0.0.1:8000/`
- 관리자 대시보드: `http://127.0.0.1:8000/admin.html` (기본 비밀번호: `admin1234`, 환경변수 `ADMIN_PASSCODE`로 변경 가능)
- 포트 변경: 환경변수 `PORT` 지정 (기본값 `8000`)

## 주요 기능

1. **제휴상품관 (`index.html`, `main.js`, `styles.css`)**
   - 7종 제휴상품(장수돌침대, LG 가전, 세라젬, 세스코, 소노아임레디 일반상조, 효원상조 가전결합, KCC 홈씨씨 창호렌탈) 카테고리 필터·실시간 검색
   - 상품 상세 모달(`/?product=<id>`), 리본케어 간병패키지 안내(`/?info=care`), LG 제휴카드 안내(`/?info=card`)
   - **무료 상담 신청 모달(`/?info=consult`)**: 상품별/일반 상담 접수, 연락처 자동 하이픈 포맷, 개인정보 동의 검증, 접수번호 발급

2. **백엔드 & 데이터 저장 (`server.js`, `data/`)**
   - `data/products.json`: 제휴상품 목록 저장 (초기 실행 시 기본 7종 자동 생성)
   - `data/inquiries.json`: 상담 접수 내역 저장
   - REST API: `GET/POST/PUT/DELETE /api/products`, `GET/POST/PATCH/DELETE /api/inquiries`, `POST /api/admin/login`

3. **관리자 대시보드 (`admin.html`, `admin.js`, `admin.css`)**
   - 상담 현황 KPI 요약 (전체, 접수대기, 상담중, 상담완료, 등록 상품)
   - 상담 접수 상태 변경(`접수대기` / `상담중` / `상담완료` / `보류`), 관리자 메모 저장, 검색·필터, CSV 내보내기
   - 제휴상품 등록, 수정, 노출/숨김 전환, 삭제 (변경 즉시 제휴상품관에 반영)
