[English](README.md) | [한국어](README.ko.md)

---

# Studio Admin

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-20+-339933?style=flat-square&logo=nodedotjs)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

여러 개의 대시보드, 테마 커스터마이징, 그리고 현대적인 UI 컴포넌트가 포함된 반응형 프로덕션 급 관리자 대시보드입니다.

<img src="https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/main/media/dashboard.png?version=5" alt="Dashboard Screenshot" width="100%">

## 개요

**Studio Admin**은 Next.js 16과 shadcn/ui로 구축된 현대적인 관리자 대시보드 템플릿입니다. 여러 개의 사전 구축된 대시보드, 커스터마이징 가능한 테마 프리셋, 유연한 레이아웃, 그리고 포괄적인 인증 흐름을 제공합니다. 모두 깔끔하고 최소한의, 그리고 프로덕션 준비가 된 디자인을 유지하면서요.

대부분의 관리자 대시보드 템플릿은 복잡하고 오래되었거나, 너무 경직되고 독단적입니다. 이 템플릿은 다른 접근 방식을 취합니다: **깔끔함**, **최소성**, **유연성**, 그리고 **프로덕션 준비**.

## 주요 기능

- ✅ **현대적인 스택**: Next.js 16, React 19, TypeScript, Tailwind CSS v4, shadcn/ui
- ✅ **여러 대시보드**: 기본, CRM, 재무, 분석, 생산성, 전자상거래, 아카데미, 물류, 인프라, 암호화폐, HR 등
- ✅ **커스터마이징 가능한 테마**: 라이트/다크 모드 및 여러 색상 프리셋 (Tangerine, Neo Brutalism, Soft Pop)
- ✅ **유연한 레이아웃**: 접을 수 있는 사이드바, 가변 콘텐츠 너비, 반응형 디자인
- ✅ **인증 화면**: 로그인, 회원가입, 비밀번호 재설정 등
- ✅ **풍부한 UI 컴포넌트**: 테이블, 차트, 모달, 양식, 알림 및 포괄적인 shadcn/ui 통합
- ✅ **화면 카탈로그**: 파일 관리자, 채팅, 이메일, Kanban, 캘린더, 인보이스 등 25개 이상의 사전 구축 화면
- ✅ **개발자 경험**: TypeScript 엄격 모드, Biome 린팅, Husky 사전 커밋 훅
- ✅ **코로케이션 아키텍처**: 확장성과 유지보수성을 위한 기능 기반 파일 구조
- ✅ **모바일 반응형**: 모든 기기 크기에서 완벽하게 작동
- ✅ **다크 모드 지원**: 기본 제공 테마 전환 및 상태 유지

## 기술 스택

| 기술 | 목적 |
|---------|---------|
| **Next.js 16** | App Router가 있는 풀스택 React 프레임워크 |
| **React 19** | 최신 기능 및 최적화가 있는 UI 라이브러리 |
| **TypeScript** | 코드 전체의 엄격한 타입 안전성 |
| **Tailwind CSS v4** | 유틸리티 우선 CSS 프레임워크 |
| **shadcn/ui** | Radix UI 기반의 조합 가능한 컴포넌트 라이브러리 |
| **React Hook Form** | 고성능 양식 관리 |
| **Zod** | TypeScript 우선 스키마 검증 |
| **TanStack Table** | 데이터 관리용 헤드리스 테이블 라이브러리 |
| **Zustand** | 가볍고 간편한 상태 관리 |
| **Biome** | 빠른 린터 및 포매터 |
| **Husky** | 코드 품질을 위한 Git 훅 |

## 프로젝트 구조

```
src/
├── app/                    # Next.js App Router 페이지
│   ├── (auth)/            # 인증 페이지
│   └── (main)/dashboard/  # 기능 폴더가 있는 대시보드 경로
├── components/
│   ├── ui/                # shadcn/ui 컴포넌트
│   └── ...                # 기능 특정 컴포넌트
├── hooks/                 # 커스텀 React 훅
├── lib/                   # 유틸리티 및 헬퍼
├── styles/                # 전역 스타일 및 프리셋
└── navigation/            # 사이드바 및 라우팅 설정
```

## 시작하기

### 필수 조건

- **Node.js**: 20+ 또는 22 LTS 권장
- **npm**: 10+ 또는 유사 패키지 관리자

### 설치

1. **저장소 복제**
   ```bash
   git clone https://github.com/arhamkhnz/next-shadcn-admin-dashboard.git
   cd next-shadcn-admin-dashboard
   ```

2. **종속성 설치**
   ```bash
   npm install
   ```

3. **환경 변수 설정** (필요한 경우)
   ```bash
   cp .env.example .env.local
   # .env.local을 백엔드 API URL로 편집합니다
   ```

4. **개발 서버 시작**
   ```bash
   npm run dev
   ```

   브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다.

### 사용 가능한 명령어

| 명령어 | 설명 |
|---------|---------|
| `npm run dev` | 개발 서버 시작 |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 프로덕션 서버 시작 |
| `npm run lint` | Biome 린터 실행 |
| `npm run format` | Biome으로 코드 포매팅 |
| `npm run check` | 전체 코드 품질 확인 |
| `npm run check:fix` | 코드 문제 자동 수정 |
| `npm test` | Vitest를 사용한 단위 테스트 실행 |
| `npm run test:e2e` | Playwright를 사용한 E2E 테스트 실행 |

### Vercel에 배포

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Farhamkhnz%2Fnext-shadcn-admin-dashboard)

한 번의 클릭으로 자신의 인스턴스를 배포합니다.

## 사용 가능한 화면

### 대시보드
- 기본 대시보드
- CRM 대시보드
- 재무 대시보드
- 분석 대시보드
- 생산성 대시보드
- 전자상거래 대시보드
- 아카데미 대시보드
- 물류 대시보드
- 인프라 대시보드
- 암호화폐 대시보드
- HR 대시보드

### 페이지 및 기능
- 파일 관리자
- 환자 모니터링
- 제품 관리
- 채팅 인터페이스
- 이메일 클라이언트
- 사용자 프로필
- 사용자 관리
- 역할 관리
- Kanban 보드
- 작업 관리
- 인보이스 관리
- 캘린더
- 인증 (로그인, 회원가입, 비밀번호 찾기)

### 레거시 변형
- 기본 대시보드 v1
- CRM 대시보드 v1
- 재무 대시보드 v1
- 분석 대시보드 v1

## 커스터마이징

### 새로운 대시보드 추가

1. `src/app/(main)/dashboard/<new-screen>/` 아래에 새 폴더 생성
2. `page.tsx` 및 `_components/` 폴더 추가
3. 대시보드 레이아웃 및 컴포넌트 생성
4. `src/navigation/sidebar/sidebar-items.ts`에 항목 추가

### 테마 커스터마이징

테마 프리셋은 `src/styles/presets/`에 위치합니다. 각 프리셋은 색상 변수와 타이포그래피 설정을 정의합니다. 다음을 수행할 수 있습니다:

1. 새 프리셋 파일 생성
2. 색상 토큰 정의
3. 컴포넌트에서 임포트 및 사용
4. 테마 전환기에 추가

자세한 지침은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참조하세요.

## 아키텍처

이 프로젝트는 각 기능이 자신의 페이지, 컴포넌트, 훅, 그리고 로직을 경로 폴더 내에 보관하는 **코로케이션 기반 아키텍처**를 따릅니다. 공유 UI 컴포넌트, 유틸리티, 그리고 설정은 최상위 레벨에 있습니다.

**이점:**
- ✅ 확장 가능하고 모듈식 구조
- ✅ 기능을 쉽게 찾고 수정
- ✅ Prop drilling 감소
- ✅ 명확한 코드 소유권

자세한 아키텍처 설명은 [Next Colocation Template](https://github.com/arhamkhnz/next-colocation-template)을 참조하세요.

## 기여하기

기여를 환영합니다! 버그 수정, 기능 추가, 또는 문서 개선을 원하든:

1. 저장소 포크
2. 기능 브랜치 생성: `git checkout -b feat/amazing-feature`
3. 변경 사항 커밋: `git commit -m "feat: add amazing feature"`
4. 브랜치로 푸시: `git push origin feat/amazing-feature`
5. Pull Request 열기

[CONTRIBUTING.md](CONTRIBUTING.md)의 지침을 따르고 기존 커밋 메시지를 사용하세요.

## 코드 품질

이 프로젝트는 다음을 사용하여 높은 코드 품질 표준을 유지합니다:

- **TypeScript**: 타입 안전성을 위한 엄격 모드
- **Biome**: 빠른 린팅 및 포매팅
- **Husky**: 자동 확인을 위한 사전 커밋 훅
- **ESLint 규칙**: 일관성을 위한 커스터마이즈된 규칙

코드 포매팅 및 린팅:
```bash
npm run format
npm run check:fix
```

## 버전 관리

이 프로젝트는 [Semantic Versioning](https://semver.org/)을 따릅니다:
- **MAJOR**: 호환되지 않는 변경
- **MINOR**: 새로운 기능 (하위 호환성)
- **PATCH**: 버그 수정

릴리스는 GitHub에서 `v{major}.{minor}.{patch}`로 태그됩니다.

## 로드맵

### 계획된 기능
- 🗓️ 의료 대시보드
- 🍕 POS 대시보드
- 🏨 레스토랑 대시보드
- 🏩 호텔 대시보드
- 🔐 역할 기반 액세스 제어 (RBAC) 및 멀티테넌트 지원

### 아카이브 브랜치
- **Next.js 15**: [`archive/next15`](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/tree/archive/next15)
- **Next.js 14 + Tailwind v3**: [`archive/next14-tailwindv3`](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/tree/archive/next14-tailwindv3)

## 관련 변형

다른 컴포넌트 라이브러리를 찾고 계신가요?
- [Base UI 버전](https://github.com/arhamkhnz/next-shadcn-admin-dashboard-baseui)
- [React Aria 버전](https://github.com/arhamkhnz/next-shadcn-admin-dashboard-aria)
- [TanStack Start 버전](https://github.com/arhamkhnz/tanstack-shadcn-admin-dashboard)

개별 UI 컴포넌트를 찾고 계신가요?
- [Studio Blocks](https://studio-blocks.arhamkhnz.com/)

## 라이선스

이 프로젝트는 MIT 라이선스 하에 라이선스됩니다. 자세한 내용은 [LICENSE](LICENSE)를 참조하세요.

## 지원

- 💬 [GitHub Issue 열기](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/issues)
- 📧 질문이나 제안이 있으면 연락주세요
- ⭐ 이 프로젝트가 유용하다면 스타를 고려해주세요

---

**깔끔하고 현대적인 코드를 소중히 여기는 개발자들을 위해 ❤️로 만들어졌습니다.**
