# Graphic Syntax · Design Guide

[비공개 가이드](https://graphic-syntax.com/secure/design-guide/) · [배포 기록](https://github.com/oscarkim0531/graphic-syntax.guide/actions/workflows/deploy.yml)

## 가이드 수정

1. index.html, style.css, script.js, GRAPHIC-SYNTAX.md를 수정한다. 로컬 브라우저에서 index.html을 열어 확인한다.
2. main에 커밋하고 푸시한다. GitHub Actions의 Publish design guide가 인증 테스트와 빌드를 거쳐 기존 Cloudflare Worker를 갱신한다.
3. 실패하면 Actions에서 오류를 확인한다. 인증 설정을 고친 뒤에는 최신 실행의 Re-run jobs 또는 Run workflow로 다시 배포한다.

## 운영

- 배포 설정과 서버 코드는 worker/에서 관리한다. 새 파일을 제공하려면 worker/build.mjs의 허용 목록과 접근 테스트를 함께 수정한다.
- GitHub Actions의 저장소 변수 CLOUDFLARE_ACCOUNT_ID와 비밀값 CLOUDFLARE_API_TOKEN을 사용한다. 토큰은 해당 Cloudflare 계정과 graphic-syntax.com 영역으로 제한한다.
- 가이드 열람 키는 Cloudflare의 SECURE_PASSWORD에만 보관한다. 키와 토큰을 소스나 문서에 기록하지 않는다.
- 저장소는 비공개로 유지하며 GitHub Pages는 켜지 않는다. 공개 포트폴리오 배포와 별개다.
