# 기획서

## 1. 주제, 브랜드명, 타깃

| 항목 | 내용 |
|---|---|
| 주제 | 브랜드 소개 |
| 브랜드명 | dodo studio (가상의 디퓨저 공방) |
| 분위기 | 공방 사진과 여백을 중심으로 한 차분한 디자인 |
| 색상 | 오프화이트 배경, 갈색 로고, 짙은 올리브색 버튼 |

### 타깃

- **주 타깃**: 데이트나 친구 모임에서 함께 무언가를 만드는 체험을 원하는 20대
- **보조 타깃**: 집들이, 생일, 기념일에 특별한 선물을 주고 싶은 20~30대

## 2. 페이지 구성 (섹션 4개 이상)

### 공통 헤더, 푸터

- **로고**: 클릭하면 메인 페이지(`index.html`)로 이동
- **섹션 메뉴**: 원데이 클래스, 시그니처 향, 선물 세트를 누르면 메인 페이지의 해당 섹션으로 이동
- **문의하기 메뉴**: 문의 페이지(`contact.html`)로 이동하고 기본으로 선택된 '클래스 예약'을 사용자가 변경 가능
- **다크모드**: 메인, 문의, 향 상세 페이지의 헤더에 토글 스위치 배치
- **모바일 메뉴**: 햄버거 버튼을 누르면 메뉴를 표시하고 닫기 버튼을 누르면 숨김
- **푸터**: 로고, 브랜드명, 주소, 영업시간, 연락처, 가상 브랜드 안내 문구 표시

### index.html (메인)

| 순서 | 섹션 | 내용 | 레이아웃 |
|---|---|---|---|
| 1 | 히어로 | 대표 공방 사진과 슬로건, '원데이 클래스 알아보기' 버튼 | 사진 위에 문구와 버튼 배치 |
| 2 | 원데이 클래스 | 디퓨저 제작 과정과 소요 시간, 용량, 가격 안내, '클래스 문의하기' 버튼 | 넓은 체험 사진 아래에 4단계 설명과 문의 안내 배치 |
| 3 | 시그니처 향 | 플로럴, 우디, 시트러스, 머스크의 제품 사진과 향 이름, 한 줄 설명 | PC는 카드 4개를 한 줄로 배치하고 모바일은 2열로 배치 |
| 4 | 선물 세트 | 메시지 라벨, 선물 포장, 메시지 카드 안내와 '선물 세트 문의하기' 버튼 | PC는 사진과 설명을 나란히 배치하고 모바일은 세로로 배치 |

- **메인 슬로건**: A scent of your own
- **클래스 제작 과정**: 향 고르기 → 블렌딩 → 병 꾸미기 → 완성

**버튼 동작**

- **원데이 클래스 알아보기**: 메인 페이지의 원데이 클래스 섹션으로 부드럽게 스크롤
- **클래스 문의하기**: 문의 페이지로 이동하고 기본으로 선택된 '클래스 예약' 유지
- **선물 세트 문의하기**: 문의 페이지로 이동하고 문의 유형을 '선물 상담'으로 자동 선택

**향 상세 화면**

- 시그니처 향 카드를 누르면 해당 향의 상세 화면으로 이동
- 상세 화면에 들어오면 빈병을 중심으로 향 재료가 서로 다른 속도로 내려오는 모션을 자동 재생
- 재료가 내려올 때 해당 재료의 이름과 향 설명을 하나씩 추가하고 앞서 나온 설명은 유지
- 전체 모션은 약 5초로 구성
- PC는 병과 재료 옆에 설명을 배치하고 모바일은 아래에 배치

**모바일 구성**

- PC와 같은 문구, 사진, 색상, 서체를 사용하고 화면 너비에 맞게 글자와 버튼 크기를 조정
- 히어로 사진의 가로 구도를 살리고 사진 위에 문구와 버튼을 배치
- 클래스 체험 사진 아래에 4단계 설명을 세로로 배치하고 문의 버튼은 본문 너비에 맞춰 표시
- 시그니처 향 카드는 2열로 배치
- 선물 세트는 사진 아래에 설명과 버튼을 배치

### contact.html (문의하기)

- **필수 입력 항목**: 문의 유형, 이름, 이메일, 희망 날짜, 문의 내용
- **문의 유형**: 클래스 예약 / 선물 상담 / 기타
- **유형 선택**: 기본으로 '클래스 예약'이 선택되어 있고, 선물 문의 버튼으로 들어오면 '선물 상담'을 자동 선택하며 폼에서도 변경 가능
- **날짜 선택**: 달력에서 희망 날짜 선택
- **입력 검증**: 필수 항목 누락과 이메일 형식 오류를 해당 입력란의 에러 메시지로 안내
- **제출 결과**: 입력 검증을 통과하면 성공 모달을 표시하고 실제 데이터는 전송하지 않음
- **화면 구성**: PC는 공방 사진, 운영 안내와 입력 폼을 나란히 배치하고 모바일은 입력 폼 중심으로 구성

## 3. 사용할 라이브러리와 이유

| 라이브러리 | 사용 위치 | 이유 |
|---|---|---|
| GSAP | 향 상세 화면의 재료 모션과 설명 등장, 메인 페이지 섹션 이동 스크롤 | 여러 재료의 속도와 시작 시간, 설명 등장 순서를 하나의 흐름으로 맞추기 어려워 GSAP으로 순서를 조절하고, 메뉴나 버튼으로 섹션을 이동할 때 부드럽게 스크롤 |
| Flatpickr | 문의 페이지의 희망 날짜 입력란 | 날짜를 직접 입력하는 대신 달력에서 선택하도록 해 입력 편의성을 높이고 형식을 통일 |

**GSAP 사용 위치**

- **향 상세 화면** (`floral.html`, `woody.html`, `citrus.html`, `musk.html`)
  - 화면에 들어오면 향 재료들이 병 위에서 서로 다른 시작 시간과 속도로 좌우로 흔들리며 내려와 병 주변에 자리 잡음
  - 재료가 내려오는 순서에 맞춰 해당 재료의 이름과 향 설명이 아래에서 위로 나타나고 앞서 나온 설명은 유지
  - 전체 모션은 약 5초이며, 기기에서 '동작 줄이기'를 켜면 모션 없이 마지막 화면을 바로 표시
- **메인 페이지 섹션 이동** (`index.html`)
  - 헤더의 섹션 메뉴와 '원데이 클래스 알아보기' 버튼을 누르면 해당 섹션까지 1초 동안 부드럽게 스크롤
  - 고정된 헤더에 섹션 제목이 가려지지 않도록 헤더 높이만큼 덜 내려감
  - 창의 스크롤 위치를 움직이기 위해 GSAP의 ScrollToPlugin을 함께 사용

## 4. 필수 요건 배치 계획

| 요건 | 적용 계획 |
|---|---|
| 반응형 | 메인, 문의, 향 상세 페이지를 모바일, 태블릿, PC 너비에 맞게 구성하고 모바일에서는 햄버거 메뉴 사용 |
| 다크모드 | 헤더의 토글 스위치로 메인, 문의, 향 상세 페이지 전체의 색상 전환 |
| 모달 | 문의 제출 성공 시 모달을 표시하고 닫기 버튼 제공 |
| 폼 검증 | 필수 항목의 입력 여부와 이메일 형식을 검사하고 에러 메시지 표시 |
| 라이브러리 | GSAP으로 향 재료 모션과 섹션 이동 스크롤을 구현하고 Flatpickr로 희망 날짜 선택 기능 구현 |

# 코드 설명

## 문항 1. 다크모드 토글 흐름

관련 파일: `index.html`, `contact.html`, 향 상세 4개 페이지(버튼), `js/script.js`(이벤트, 함수), `css/style.css`(색상 변수)

### 1) 이벤트 대상 요소

메인, 문의, 향 상세 페이지 헤더에 같은 버튼이 있고, 모든 페이지가 `</body>` 앞에서 `js/script.js`를 연결

```html
<div class="theme">
  <span class="theme-label">다크 모드</span>
  <button type="button" class="theme-btn">다크 모드 켜기</button>
</div>
```

- `.theme-btn`: 클릭 이벤트를 받는 요소
- `type="button"`이라 폼 제출 버튼으로 동작하지 않음

### 2) 클릭 이벤트 연결과 함수 동작 (`js/script.js`)

```js
const themeBtn = document.querySelector('.theme-btn');
const body = document.querySelector('body');

function toggleTheme() {
  body.classList.toggle('dark-mode');

  if (body.classList.contains('dark-mode')) {
    themeBtn.textContent = '다크 모드 끄기';
  } else {
    themeBtn.textContent = '다크 모드 켜기';
  }
}

themeBtn.addEventListener('click', toggleTheme);
```

| 줄 | 역할 |
|---|---|
| `const themeBtn = ...('.theme-btn')` | 이벤트를 연결할 토글 버튼을 찾아 변수에 담음 |
| `const body = ...('body')` | 클래스를 붙일 `body` 요소를 찾아 변수에 담음 |
| `function toggleTheme() {...}` | 다크 모드를 켜고 끄는 코드를 `toggleTheme`이라는 이름의 함수로 묶음 |
| `body.classList.toggle('dark-mode')` | `body`에 `dark-mode` 클래스가 없으면 추가하고, 있으면 제거 |
| `if (body.classList.contains('dark-mode'))` | 토글한 뒤 `dark-mode` 클래스가 있는지 확인 |
| `themeBtn.textContent = '다크 모드 끄기'` | 다크 모드가 켜졌으면 버튼 글자를 '끄기'로 바꿈 |
| `themeBtn.textContent = '다크 모드 켜기'` | 꺼졌으면 '켜기'로 되돌림 |
| `themeBtn.addEventListener('click', toggleTheme)` | 버튼에 `click` 이벤트를 연결하고, 클릭할 때마다 `toggleTheme` 함수를 실행. 괄호 없이 함수 이름만 넘겨야 페이지가 열릴 때가 아니라 클릭할 때 실행됨 |

버튼 글자는 CSS(`font-size: 0`)로 화면에서 숨기고 스위치 모양만 보여 줌. 그래도 글자를 바꿔 두면 스크린 리더가 지금 누르면 무엇이 되는지 읽을 수 있음

### 3) 클래스로 색상이 바뀌는 원리 (`css/style.css`)

```css
:root {
  --paper: #faf9f6;
  --ink: #242923;
  --accent: #3d493a;
  /* --soft, --muted, --line, --on-accent 생략 */
}

body.dark-mode {
  --paper: #1f231e;
  --ink: #eceee8;
  --accent: #c9d3c4;
  /* 나머지 변수도 어두운 값으로 다시 지정 */
}

body {
  /* font-family, line-height 생략 */
  color: var(--ink);
  background-color: var(--paper);
  transition: background-color 0.3s, color 0.3s;
}
```

- `:root`에 기본(라이트) 색상을 CSS 변수로 정의
- `body.dark-mode` 선택자는 JS가 `body`에 `dark-mode` 클래스를 붙였을 때만 적용되고, 같은 이름의 변수를 어두운 값으로 다시 지정
- `body`와 그 안의 요소들은 색을 직접 쓰지 않고 `var(--ink)`, `var(--paper)`처럼 변수로 가져옴. 그래서 변수 값만 바뀌면 헤더, 버튼, 폼, 푸터 색이 한 번에 바뀜
- `transition`으로 배경색과 글자색이 0.3초 동안 부드럽게 바뀜

스위치 모양도 같은 클래스로 바뀜

```css
body.dark-mode .theme-btn {
  background-color: var(--accent);
}

body.dark-mode .theme-btn::after {
  transform: translateX(20px);
}
```

- 다크 모드에서 스위치 배경이 `--accent` 색으로 바뀜
- `::after`로 그린 동그란 손잡이가 오른쪽으로 20px 이동

### 4) 전체 흐름 정리

1. 사용자가 헤더의 `.theme-btn`을 클릭
2. `js/script.js`에서 `addEventListener`로 연결한 `click` 이벤트가 `toggleTheme` 함수를 실행
3. `body.classList.toggle('dark-mode')`가 `body`에 `dark-mode` 클래스를 추가하거나 제거
4. `css/style.css`의 `body.dark-mode` 규칙이 적용되거나 풀리면서 CSS 변수 값이 바뀜
5. 변수를 사용하는 모든 요소의 색과 스위치 위치가 바뀌고, 버튼 글자도 상태에 맞게 바뀜

## 문항 2. 반응형 영역: 시그니처 향 카드 목록

화면 너비에 따라 카드 배치가 PC는 4개 한 줄 → 태블릿·모바일은 2열로 바뀌는 영역

### 1) HTML 구조 (`index.html`)

```html
<section id="scent" class="scent">
  <p class="label">시그니처 향</p>
  <h2 class="title">Find your signature scent</h2>
  <p class="desc">취향에 맞는 향을 만나보세요.</p>

  <ul class="scent-list">
    <li class="scent-card">
      <img src="images/scent-floral.png" alt="분홍빛 플로럴 향 디퓨저">
      <h3>Floral</h3>
      <p>플로럴 · 부드러운 꽃 향</p>
      <a href="floral.html" class="scent-link">향 살펴보기</a>
    </li>
    <!-- Woody, Citrus, Musk 카드도 같은 구조 -->
  </ul>
</section>
```

- `section.scent`: 섹션 전체. 라벨(`p.label`), 제목(`h2.title`), 설명(`p.desc`)과 카드 목록을 담음
- `ul.scent-list`: 향 4개를 목록으로 묶는 카드 목록
- `li.scent-card`: 카드 하나. 이미지(`img`), 향 이름(`h3`), 설명(`p`), 상세 페이지 링크(`a.scent-link`)가 들어 있음

### 2) 기본 스타일 (PC, 1440px 이상)

배치와 관련된 속성만 옮김

```css
.scent {
  padding: 80px 96px;
}

.scent-list {
  display: flex;
  gap: 24px;
}

.scent-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
}

.scent-card img {
  width: 100%;
  height: 390px;
  object-fit: contain;
}
```

- `.scent-list`를 `display: flex`로 만들어 카드 4개를 가로 한 줄로 배치
- `.scent-card`의 `flex: 1`로 4개 카드가 너비를 똑같이 나눠 가짐
- 카드 안은 `flex-direction: column`으로 이미지 → 이름 → 설명 → 링크 순서로 세로로 쌓음

### 3) 태블릿 미디어쿼리 (`max-width: 1439px`)

```css
@media (max-width: 1439px) {
  .scent {
    padding: 80px 48px;
  }

  .scent-list {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }
}
```

| 속성 | PC | 1439px 이하 | 화면 변화 |
|---|---|---|---|
| `.scent`의 `padding` | `80px 96px` | `80px 48px` | 좌우 여백이 줄어 좁은 화면에서도 카드 공간을 확보 |
| `.scent-list`의 `display` | `flex` | `grid` | 한 줄 배치를 격자 배치로 바꿈 |
| `.scent-list`의 `grid-template-columns` | 없음 | `repeat(2, 1fr)` | 같은 너비의 2열로 나눠 카드가 2개씩 2줄로 배치됨 |

PC 규칙의 `gap: 24px`는 그대로 남아서, 격자에서는 카드 사이 가로·세로 간격으로 쓰임

### 4) 모바일 미디어쿼리 (`max-width: 767px`)

767px 이하는 1439px 이하 조건에도 해당하므로 2열 격자는 그대로 유지되고, 크기만 줄임. 아래는 `/* 시그니처 향 */` 부분이고, 섹션 라벨은 공통 `.label` 규칙으로 14px → 12px이 됨

```css
@media (max-width: 767px) {
  .scent {
    padding: 40px 24px;
  }

  .scent .title {
    font-size: 34px;
  }

  .desc {
    font-size: 13px;
  }

  .scent-list {
    gap: 16px;
  }

  .scent-card {
    gap: 10px;
  }

  .scent-card img {
    height: 235px;
  }

  .scent-card h3 {
    font-size: 24px;
  }

  .scent-card p,
  .scent-link {
    font-size: 12px;
  }
}
```

| 속성 | 태블릿 | 767px 이하 | 화면 변화 |
|---|---|---|---|
| `.scent`의 `padding` | `80px 48px` | `40px 24px` | 위아래·좌우 여백을 줄여 작은 화면에 맞춤 |
| `.scent .title`의 `font-size` | `48px` | `34px` | 좁은 화면에 맞게 제목 크기를 줄임 |
| `.desc`의 `font-size` | `16px` | `13px` | 제목 아래 설명 글자를 줄임 (다른 섹션 설명에도 함께 적용) |
| `.scent-list`의 `gap` | `24px` | `16px` | 좁은 화면에서 카드 너비를 더 확보 |
| `.scent-card`의 `gap` | `12px` | `10px` | 카드 안 요소 사이 간격을 줄임 |
| `.scent-card img`의 `height` | `390px` | `235px` | 줄어든 카드 너비에 맞게 이미지 높이를 줄임 |
| `.scent-card h3`의 `font-size` | `30px` | `24px` | 향 이름이 좁은 카드 안에 맞도록 줄임 |
| `.scent-card p`, `.scent-link`의 `font-size` | `14px`, `13px` | `12px` | 설명과 링크 글자를 작게 맞춤 |

### 5) 화면 변화 정리

- **PC (1440px 이상)**: 카드 4개가 한 줄로 나란히 놓이고, 이미지 높이는 390px
- **태블릿 (768~1439px)**: 카드가 2열 격자로 바뀌어 2개씩 2줄로 놓이고, 좌우 여백은 48px로 줄어듦
- **모바일 (767px 이하)**: 2열 배치는 유지하고 여백, 간격, 이미지 높이, 글자 크기를 줄여 작은 화면에서도 카드 2개가 한 줄에 들어감
