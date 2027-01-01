# graphic-syntax

**DESIGN GUIDE · EST. 2027 — SEOUL**

> Form, Structure, and Meaning.

Graphic Design & Visual Studies

## 01. Overview — 개요

Graphic Syntax는 Oscar Kim의 그래픽 디자인 작업과 시각 실험을 모아 둔 아카이브다. 각 작업의 성격이 먼저 드러나도록 하고, 작업을 분류하고 보여주는 방식에 일관성을 둔다.

| 항목 | 표기 |
| --- | --- |
| 이름 | Graphic Syntax |
| 시각 표기 | graphic-syntax |
| 한글 표기 | 그래픽 신택스 |
| 슬로건 | Form, Structure, and Meaning. |
| 설명 문구 | Graphic Design & Visual Studies |
| 핵심어 | Form, Structure, Relation, Context |
| 활동 지역 | Seoul, South Korea |

### 이름의 의미

**Graphic**은 문자, 이미지, 형태, 색채처럼 눈에 보이는 요소를, **Syntax**는 이들이 서로 관계를 맺는 방식을 뜻한다. 같은 단어도 문장 속 위치에 따라 뜻이 달라지듯, 같은 이미지도 어떤 글자 옆에 어느 크기로 놓이는지에 따라 다르게 읽힌다.

## 02. Concept — 형태, 구조, 의미

**Form, Structure, and Meaning.**

- **Form · 형태** — 문자의 획, 사진의 윤곽, 색면처럼 화면이나 지면을 이루는 기본 단위를 살핀다.
- **Structure · 구조** — 크기와 간격, 비례와 배열을 조절해 요소 사이의 관계와 읽는 순서를 정한다.
- **Meaning · 의미** — 형태와 구조가 놓인 맥락에서 어떤 메시지가 전달되는지 살핀다.

## 03. Visual Identity — 시각적 아이덴티티 방향

**현재 시안** · 워드마크, 색상, 서체는 아래 방향으로 시작하고 실제 작업에 적용하면서 조정한다.

### 워드마크

소문자와 하이픈으로 연결한 **graphic-syntax**를 기본으로 한다. 타이포그래피를 중심으로 기본형과 보조형을 검토한다. 두 단어를 잇는 하이픈은 정보를 구분하거나 연결하고 배열하는 기호로 확장할 수 있다.

### 색상

| 색상 | HEX | 용도 |
| --- | --- | --- |
| Black | `#111111` | 기본 글자와 선 |
| Off White | `#F5F5F3` | 기본 배경 |
| Gray | `#A6A6A6` | 정보의 위계를 구분하는 보조색 |
| Syntax Blue | `#2448FF` | 링크, 인덱스, 선택 상태, 프로젝트 분류 등 기능적 요소 |

작업마다 고유한 색채가 드러나도록 강조색의 사용 범위를 제한한다.

### 서체

| 구분 | 추천 서체 |
| --- | --- |
| 기본 영문 | Suisse Int'l |
| 대안 | Neue Haas Grotesk |
| 오픈소스 대안 | Inter |
| 한글 | Pretendard |
| 정보 표기 | IBM Plex Mono |

중립적인 그로테스크 계열을 중심으로 구성한다. 프로젝트 번호, 연도, 제작 사양에는 모노스페이스 서체를 보조적으로 활용한다.

## 04. Website Rules — 사이트 시각 규칙

[기존 포트폴리오](https://oscarkim0531.github.io/oscarkim_web.portfolio/#category/all)의 [스타일시트](https://oscarkim0531.github.io/oscarkim_web.portfolio/style.css?v=01.12)를 기준으로 한다. 아래는 현재 사이트의 구현값이며, 03의 색상과 서체는 향후 적용할 후보로 구분한다.

### 화면 구성

| 화면 너비 | 프로젝트 목록 | 탐색 | 고정 헤더 |
| --- | --- | --- | --- |
| 1180px 초과 | 3열 | 왼쪽 20% · 본문 80% | 4rem |
| 900px 초과 ~ 1180px | 2열 | 왼쪽 20% · 본문 80% | 4rem |
| 700px 초과 ~ 900px | 2열 | 상단 가로 스크롤 | 3.75rem |
| 700px 이하 | 1열 | 상단 가로 스크롤 | 3.75rem |

- 헤더와 본문의 세로 경계선을 맞춘다. 900px 이하에서는 헤더 바로 아래에 높이 3rem의 가로 메뉴를 고정한다.
- 목록 썸네일은 모든 화면에서 5:4를 유지한다. 카드 외곽과 이미지 아래에는 검은색 1px 선을 두고, 하단 정보 영역에는 0.9rem의 여백을 둔다.
- 상세 설명은 왼쪽 라벨과 오른쪽 본문을 1:3으로 배치한다. 700px 이하에서는 라벨 아래에 본문을 놓는다.

### 여백과 간격

| 항목 | 기본값 | 작은 화면 |
| --- | --- | --- |
| 페이지 안쪽 여백 | `clamp(1.25rem, 2.25vw, 2.8rem)` | 900px 이하에서 `clamp(1rem, 3.5vw, 2rem)` |
| 목록 열 간격 | `clamp(0.8rem, 1.35vw, 1.7rem)` | 1열에서는 생략 |
| 목록 행 간격 | `clamp(2.8rem, 4.5vw, 5.5rem)` | 700px 이하에서 `clamp(2.6rem, 10vw, 4rem)` |
| 상세 섹션 간격 | `clamp(7rem, 12vw, 13rem)` | 700px 이하에서 `clamp(5rem, 22vw, 8rem)` |

### 색상과 타이포그래피

- 흰색 배경(#FFFFFF)에 검은 글자(#000000)를 쓴다. 이미지 기본 배경은 #F3F3F3이다. 주요 경계는 검정 24%, 내부 구분선은 검정 12%의 1px 선으로 나눈다.
- 본문은 Helvetica Neue, Apple SD Gothic Neo, Noto Sans KR, Arial 순으로 적용한다. 기본 크기는 0.875rem, 굵기는 400, 행간은 1.35다.
- 제목과 메뉴는 Arial Narrow, Helvetica Neue, Arial 순으로 적용한다. 작은 영문 라벨은 대문자로 쓰고 0.62rem 크기에 0.1em 자간을 둔다.
- 상세 설명의 첫 문장은 `clamp(1.55rem, 2.65vw, 3rem)`, 행간 1.12로 강조한다. 700px 이하에서는 `clamp(1.4rem, 6.8vw, 2.15rem)`으로 조정한다.

### 탐색과 상태

메뉴에 포인터를 올리면 왼쪽부터 200ms 동안 밑줄이 펼쳐진다. 현재 위치는 ↳ 기호, 세리프 이탤릭, 밑줄로 표시한다. 키보드 초점은 2px 외곽선으로 구분하고, 동작 줄이기 설정을 따른다.

## 05. Archive — 작업 분류

[전체 작업](https://oscarkim0531.github.io/oscarkim_web.portfolio/#category/all)은 00 All Works로 표시한다. 개별 작업은 아래 여섯 분류 중 여러 곳에 함께 포함할 수 있다.

| 번호 | 분류 | 한글 |
| --- | --- | --- |
| 01 | Graphic | 그래픽 |
| 02 | Branding | 브랜딩 |
| 03 | Typography | 타이포그래피 |
| 04 | Editorial | 에디토리얼 |
| 05 | Photography | 포토그래피 |
| 06 | Video/Motion | 비디오/모션 |

## 06. About — 웹사이트 소개 문구

### Korean

서울에서 그래픽 디자인을 하는 Oscar Kim입니다. 같은 글과 이미지도 크기와 간격, 놓이는 순서에 따라 다르게 읽히는 점에 관심이 있습니다. 그래픽 신택스(Graphic Syntax)에 그동안 만든 책과 포스터, 사진과 영상을 모았습니다.

### English

I’m Oscar Kim, a graphic designer based in Seoul. I’m interested in how changes in scale, spacing, and sequence affect the way we read the same words and images. Graphic Syntax brings together my books, posters, photographs, and moving image work.

## 07. Summary — 요약

| 항목 | 내용 |
| --- | --- |
| 이름 | Graphic Syntax · 그래픽 신택스 |
| 시각 표기 | graphic-syntax |
| 슬로건 | Form, Structure, and Meaning. |
| 설명 문구 | Graphic Design & Visual Studies |
| 위치 | Seoul, South Korea |
| 도메인 후보 | `graphic-syntax.com` · 등록 가능 여부 미확인 |

작업마다 고유한 색과 조형 언어를 살린다. 목록의 그리드와 썸네일 비율, 정보의 위치, 탐색 방식은 일정하게 유지한다. 워드마크와 색상, 서체는 적용 결과에 따라 조정한다.
