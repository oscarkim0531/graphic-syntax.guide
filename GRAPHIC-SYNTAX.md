# Graphic Syntax — Design Guide

Graphic Design & Visual Studies

## 01 Overview — 개요

같은 형태도 어디에 놓이고 무엇과 관계를 맺는가에 따라 다르게 읽힌다. 작품마다 다른 조형 언어를 살리면서, 관람자가 정보를 찾고 읽는 순서는 일정하게 유지한다.

### Name

Graphic Syntax · 그래픽 신택스

일반 문장에서는 Graphic Syntax, 시각 표기와 대체 텍스트에는 graphic-syntax를 쓴다. 개인 이름은 Oscar Kim으로 표기한다.

### Slogan

Form, Structure, and Meaning.

쉼표와 마지막 마침표를 포함해 한 문장으로 유지한다. 작업의 성격을 설명할 때는 Graphic Design & Visual Studies를 쓴다.

### Form

형태

먼저 작품의 윤곽, 비례, 색, 문자의 획을 살핀다. 썸네일을 만들 때는 작품을 알아보는 데 중요한 부분부터 확인한다.

### Structure

구조

제목과 연도는 한 줄에서 읽히게 하고 분류는 그 아래에 둔다. 함께 읽을 정보와 다음 작업 사이의 거리를 구분한다.

### Meaning

의미

작품 설명의 첫 문단에서 무엇을 다뤘는지 밝히고, 다음 문단에서 시각적 선택이 그 내용에 어떻게 기여하는지 설명한다.

## 02 Wordmark — 워드마크

두 줄로 그린 워드마크는 Home에서 처음 만나는 이미지다. 상단의 Oscar Kim은 다른 페이지에서도 홈으로 돌아갈 수 있는 링크로 남긴다.

### Artwork

assets/wordmark-geometric.svg

원본의 두 줄 구성, 글자 사이의 연결, 획 끝과 가로세로 비례를 유지한다. 대체 텍스트는 graphic-syntax로 지정한다.

### Scale

clamp(18rem, 39cqi, 35rem)

본문 영역 너비의 39%를 기준으로 한다. 18rem보다 좁은 영역에서는 사용 가능한 폭에 맞춘다. 높이는 원본 비율을 따른다.

### Alignment

슬로건과의 거리 · --lg

워드마크 아래 슬로건과 오른쪽 지역 표기를 같은 기준선에 둔다. 본문 폭이 32rem 미만이면 지역 표기를 숨긴다.

### Export

SVG 검수

Illustrator에서 소수점 정밀도를 높인 뒤 브라우저와 원본을 겹쳐 본다. r과 t의 둥근 끝, g에서 y로 이어지는 사선, 대지 여백을 확인한다. 정밀도 설정만으로 곡선 보존을 판단하지 않는다.

## 03 Typography — 서체와 조판

영문과 한글은 한 문장에서도 각각 지정한 서체로 읽히게 한다. 제목, 본문, 숫자까지 산세리프로 통일하고 크기와 굵기로 위계를 만든다.

### Text

Neue Haas Grotesk Text · Pretendard

--sans는 영문 Text를 먼저, Pretendard를 다음에 둔다. 일반 본문은 400, 강조와 작업명은 500이다. 국문 문장 속 영문과 숫자도 같은 순서를 따른다.

### Display

Neue Haas Grotesk Display

큰 영문 제목은 55 Roman (500), 홈 슬로건은 45 Light (400)다. 같은 500이라도 Text에서는 65 Medium이다. 글꼴을 바꾸면 실제로 표시되는 스타일을 다시 확인한다.

### Mixed text

Graphic Syntax의 작업 기록, 2025–2027

한글과 영문의 밑선, 숫자의 높이, 쉼표 앞뒤 간격을 함께 본다. 한글은 어절 단위로 줄을 바꾸고 긴 주소는 화면 밖으로 나가기 전에 줄을 나눈다.

### --title

Graphic Syntax

32–56px · 이름과 프로젝트 대제목. 행간 1.1, 자간 −0.03em. 왼쪽을 −0.045em 보정한다.

### --lead

Project Overview · 작업 개요

18–24px · 프로젝트 소제목. Text와 Pretendard 500, 행간 1.45를 쓴다.

### --body

문자와 이미지 사이의 간격을 살핀다.

15–16px · 본문은 400, 행간 1.65, 기본 자간 −0.012em. 슬로건만 행간 1.45와 기본 서체 자간을 쓴다.

### --ui

Home　Works　About

13–14px · 메뉴, 정보 라벨, 작업 제목에 사용한다. 제목은 500으로 구분한다.

### --label

Project index　01 / 06

11–12px · 인덱스와 보조 정보. 영문 대문자 라벨은 자간 0.075em, 연도와 수량은 등폭 숫자 기능을 사용한다.

### Scale

크기의 기준

위 범위는 브라우저 기본 크기가 16px일 때의 환산값이다. 실제로는 rem과 vw를 조합한 clamp()를 쓴다. 비슷한 크기가 필요하면 먼저 같은 역할의 변수를 찾는다.

## 04 Spacing — 여백과 수직 리듬

한 단위에서 모든 간격을 계산한다. 내용이 가까울수록 작은 배수를, 읽는 흐름이 바뀌는 지점에는 큰 배수를 쓴다.

### --unit

clamp(.25rem, .22rem + .08vw, .3125rem)

기본 글자 크기 16px에서 한 단위는 4–5px로 움직인다. 각 요소에 픽셀값을 따로 입력하지 않는다.

### --xs · --sm

1배 · 2배

작업 제목과 분야 사이에는 1배, 연속되는 CV 항목과 아이콘 옆 이름에는 2배를 둔다.

### --md · --lg

3배 · 4배

썸네일 아래 정보는 3배, 프로젝트의 같은 언어 안에서 문단 사이와 워드마크 아래는 4배다.

### --xl · --xxl

6배 · 8배

국문에서 영문으로 넘어갈 때와 About 행의 위아래는 6배다. 작업 목록의 행 사이는 8배다.

### --section

16배

About의 Profile, CV, Contact 사이와 프로젝트 설명 블록 전후에 사용한다. 모바일 홈에서는 슬로건 다음 간격을 8배로 줄인다.

### Baseline

첫 줄 기준 정렬

라벨과 긴 설명은 첫 줄의 글자 기준선을 맞춘다. 가로선 사이의 한 줄 정보는 위아래 여백을 같게 두고, 실제 글자의 위치도 눈으로 확인한다.

## 05 Layout — 그리드와 반응형

헤더와 본문은 같은 열을 공유한다. 전체 화면 폭은 내비게이션의 형태를 결정하고, 그 안에 남은 폭은 작업과 정보의 열 수를 결정한다.

### Frame

--shell · 132rem

전체 폭의 상한을 두고 화면 중앙에 놓는다. 왼쪽 열은 clamp(13rem, 20%, 22rem), 오른쪽은 남은 폭을 사용한다.

### Margins

--page-pad · --gutter

바깥 여백은 2.35vw를 --lg와 --xxl 사이로 제한한다. 열 간격은 1.5vw를 --md와 --xl 사이로 제한한다.

### Header

clamp(3.25rem, 3rem + .6vw, 4rem)

헤더를 위에 고정한다. 이름과 메뉴를 세로 중앙에 놓고, 왼쪽 목차와 같은 축에 이름을 맞춘다. 메뉴마다 별도의 세로선을 긋지 않는다.

### Viewport

화면 폭 58rem 이하

두 열을 한 열로 바꾼다. 헤더 설명은 숨기고 Home에서는 목차를 접어 화면에서 뺀다. Works는 현재 분류 한 줄, About은 짧은 가로 메뉴를 보여준다. 22rem 이하에서는 이름 옆 심벌도 숨긴다.

### Container

본문 폭 49rem · 32rem

Works는 49rem 이상에서 3열, 32rem 이상 49rem 미만에서 2열, 그보다 좁으면 1열이다. 왼쪽 목차가 접힌 상태에서는 최대 2열로 유지한다.

### Information

본문 폭 40rem · 36rem

Tools는 40rem 미만에서 12열을 6열로 바꾼다. 36rem 미만에서는 About의 라벨과 설명, 상세 페이지의 정보 열을 위아래로 쌓는다.

## 06 Color & State — 색상과 상태

배경과 글자, 경계선의 명도 차이로 정보를 구분한다. 화면에서 가장 강한 색은 작품에 남겨 둔다.

### --paper

#FFFFFF

기본 화면과 고정 헤더의 배경.

### --ink

#111111

제목, 국문 본문, 선택된 항목의 글자.

### --muted

#606060

영문 번역, 연도, 수량, 보조 설명.

### --paper-deep

#F3F3F3

선택된 목차 행, 도구 설명 배경, 썸네일의 기본 바탕.

### Rules

검정 23% · 검정 12%

1px 선을 사용한다. 헤더와 큰 구획에는 --line, 정보 행과 열 사이에는 --line-soft를 쓴다. 두 행이 만나는 곳에 선이 겹치지 않도록 한다.

### Current

현재 위치

상단 메뉴에는 작은 점을, 목차에는 행 전체의 회색 배경과 500 굵기를 쓴다. 선택된 링크에 aria-current를 지정한다.

### Interaction

마우스와 키보드

링크에 마우스를 올리면 밑줄을 표시하고 키보드 초점에는 외곽선을 둔다. 전환은 180ms를 기준으로 하며 동작 줄이기 설정에서는 부드러운 스크롤을 끈다.

## 07 Home — 첫 화면

워드마크, 슬로건, 작업을 바라보는 관점 순으로 읽힌다. 첫 화면에서 작업 목록을 생략하고, 프로젝트 탐색은 Works로 연결한다.

### Reading width

34em

국문을 먼저, 영문을 그 아래에 놓는다. 같은 폭과 행간을 사용하고 영문은 보조색으로 낮춘다. 큰 화면에서도 문단을 남은 폭 전체로 늘리지 않는다.

### Korean

같은 형태도 어디에 놓이고 무엇과 관계를 맺는가에 따라 다르게 읽힌다. 문자와 이미지, 그 사이의 간격과 여백은 서로의 관계 속에서 하나의 질서를 형성한다. 디자인을 한다는 것은 각각의 요소가 지닌 성질을 살피고, 그 관계를 조율하며, 전달하고자 하는 의미에 적합한 구조를 찾아가는 과정이다.

### English

The same form can be read differently depending on where it is placed and what surrounds it. Type, images, and the spaces between them come together to form a sense of order. To design is to consider the inherent qualities of each element, refine the relationships between them, and seek a structure that best conveys the intended meaning.

## 08 Works — 작업 목록과 상세

작업 순서와 분류는 같은 데이터에서 가져온다. 필터를 바꿔도 제목, 연도, 분야의 순서와 이미지 비례는 유지한다.

### Index

00 All Works

01 Graphic · 02 Branding · 03 Typography · 04 Editorial · 05 Photography · 06 Video/Motion. 번호와 개수는 두 자리로 맞춘다.

### Thumbnail

5 ∶ 4

기본은 중앙을 기준으로 프레임을 채운다. 글자나 중요한 피사체가 잘리면 그 작품의 이미지 위치나 맞춤 방식을 조절하고 목록 전체의 비율은 유지한다.

### Metadata

제목 · 연도 · 분야

제목과 연도를 첫 줄 기준선에 놓고 분야를 다음 줄에 둔다. 긴 제목은 줄바꿈을 허용하고 연도와 겹치지 않게 한다.

### Project

상세 설명의 최대 너비 42rem

이미지의 순서와 크기는 작업에 맞춘다. 설명과 캡션은 같은 왼쪽 축에서 시작한다. 소제목은 산세리프 500으로 두고 국문과 영문을 순서대로 배치한다.

## 09 About — 소개와 이력

Profile, CV, Contact를 한 페이지에 둔다. 왼쪽 메뉴를 클릭하면 오른쪽 내용만 움직이고, 현재 보고 있는 항목이 목차에 표시된다.

### Profile

Oscar Kim

소개는 작업과 매체를 중심으로 짧게 작성한다. 이름 옆에 출생월을 덧붙이지 않는다. 설명 문구는 Graphic Design & Visual Studies로 통일한다.

### Rows

라벨 1 · 내용 3

일관된 안쪽 여백을 유지하고 세 구역 모두 같은 첫 줄 기준선을 쓴다. 내용 폭은 최대 40rem, CV 날짜 열은 5.5rem에서 좁은 화면의 4rem으로 전환한다.

### CV

시간순으로 배열

각 항목에서 오래된 기록이 위로, 최근 기록이 아래로 온다. CV와 Military는 짧은 표기를 유지한다. 자격증과 관련 촬영 경험은 함께 적는다.

### Tools

아이콘과 활용 설명

평상시에는 아이콘만 표시한다. 마우스를 올리거나 키보드로 이동하면 위쪽 회색 말풍선에 실제 용도를 쓴다. 프로그램명은 접근 가능한 이름으로 남기고 숙련도 표시는 생략한다.

### Contact

연락처

이메일은 선택하고 복사할 수 있는 일반 텍스트로 둔다. Instagram은 계정명에 실제 프로필을 연결한다.

## 10 Website Anatomy — 화면 구성 명칭

화면에서 위치를 짚을 때는 페이지 이름과 표시된 영역 이름을 함께 쓴다.

- [Home](https://graphic-syntax.com/design-guide/anatomy/01-Home.png)
- [Works](https://graphic-syntax.com/design-guide/anatomy/02-Works.png)
- [About](https://graphic-syntax.com/design-guide/anatomy/03-About.png)
- [Project Detail · STRATUM](https://graphic-syntax.com/design-guide/anatomy/04-Project-detail.png)

## 11 Review — 수정과 검수

수정할 때는 같은 역할을 하는 화면부터 함께 확인한다. 예외가 한 작품에만 필요하면 그 작품의 설정 안에서 처리한다.

### 01

수정 범위

공통 값은 style.css의 :root, About 전용 규칙은 about/cv.css, 프로젝트 정보는 script.js에서 확인한다. 공통 문서 구조는 _build/site.cjs에서 고치고 node _build/site.cjs로 다시 생성한다.

### 02

글자와 여백

한영 혼용, 숫자 폭, 긴 제목, 행의 첫 줄을 확인한다. 웹폰트가 로드된 뒤와 대체 서체로 보일 때 모두 읽을 수 있어야 한다.

### 03

화면 크기

320·390·768·1440·2560px에서 확인한다. 58rem 전후의 메뉴와 49·40·36·32rem 전후의 본문 열 변화를 따로 점검한다.

### 04

이동과 접근

키보드로 메뉴, 분류, 도구 설명과 상세 화면을 이동한다. 고정 헤더에 제목이 가리지 않는지, About의 목차가 제자리에 남는지 확인한다.

### 05

공개 범위

공개 메뉴에는 Home, Works, About만 둔다. 가이드와 Markdown은 주소를 아는 누구나 열 수 있으며 포트폴리오 메뉴에는 표시하지 않는다. 변경한 규칙은 가이드 본문과 Markdown에 함께 기록한다.
