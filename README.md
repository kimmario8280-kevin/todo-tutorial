# Todo Tutorial

[Claude Code Playbook](https://docs.claude-hunt.com) 강의에서 작은 할 일 앱을 직접 만들어 보며 Claude Code 쓰는 법을 배우는 연습용 저장소입니다.

## 관련 링크

- 강의 본문: https://docs.claude-hunt.com
- 수강생 결과물 공유: https://claude-hunt.com

## 기술 스택

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS v4
- shadcn/ui (radix-maia 스타일, taupe 베이스)
- TypeScript / ESLint / Prettier
- 패키지 매니저: bun 1.3.6

## 시작하기

처음 받은 컴퓨터에서 아래 순서대로 따라 하면 앱이 실행됩니다. 따로 만들 환경 변수(`.env`) 파일은 없습니다.

### 1. 필요한 도구 설치

| 도구    | 버전       | 확인 명령        |
| ------- | ---------- | ---------------- |
| Git     | 아무 버전  | `git --version`  |
| Node.js | 20.9 이상  | `node --version` |
| bun     | 1.3.6 이상 | `bun --version`  |

- Node.js: https://nodejs.org 에서 LTS 버전을 설치합니다. Next.js가 Node.js 위에서 돌아가므로 bun을 써도 Node.js가 필요합니다.
- bun: 운영체제에 맞는 명령으로 설치한 뒤 **터미널을 새로 열어야** `bun` 명령이 잡힙니다.

  ```bash
  # macOS / Linux
  curl -fsSL https://bun.sh/install | bash
  ```

  ```powershell
  # Windows (PowerShell)
  powershell -c "irm bun.sh/install.ps1 | iex"
  ```

세 확인 명령이 모두 버전 번호를 출력하면 다음 단계로 넘어갑니다.

### 2. 저장소 받기

```bash
git clone https://github.com/kimmario8280-kevin/todo-tutorial.git
cd todo-tutorial
```

이후 명령은 모두 이 `todo-tutorial` 폴더 안에서 실행합니다.

### 3. 의존성 설치

```bash
bun install
```

`bun.lock`에 적힌 버전 그대로 `node_modules`에 패키지가 설치됩니다.

### 4. 개발 서버 실행

```bash
bun dev
```

터미널에 `Ready`가 보이면 브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다. "할 일" 제목과 입력창이 보이면 성공입니다. 코드를 고치면 화면이 자동으로 새로 고쳐집니다.

서버를 끄려면 터미널에서 `Ctrl + C`를 누릅니다.

> 3000번 포트를 다른 프로그램이 쓰고 있으면 Next.js가 3001번 같은 다른 포트로 엽니다. 터미널에 찍힌 `Local:` 주소로 접속하세요.

### 5. (선택) 테스트와 검사 실행

```bash
bun run test       # Vitest 테스트 한 번 실행
bun run lint       # ESLint 검사
bun run typecheck  # 타입 검사 (tsc --noEmit)
```

### 그 밖의 스크립트

```bash
bun run test:watch # 파일이 바뀔 때마다 테스트 다시 실행
bun run format     # Prettier로 .ts/.tsx 파일 포맷팅
bun run build      # 프로덕션 빌드
bun run start      # 빌드 결과 실행 (build를 먼저 해야 함)
```

> `bun test`가 아니라 `bun run test`로 실행해야 합니다. `bun test`는 bun 자체 테스트 러너를 실행해서 이 프로젝트의 Vitest 설정을 쓰지 않습니다.

## 레슨별 시작 브랜치

레슨마다 시작 시점의 코드를 `lesson/<레슨 이름>` 브랜치로 제공합니다. 레슨 본문이 안내하는 브랜치로 바꾼 뒤 따라가세요.

```shell
git checkout lesson/claude-md
```

## 컴포넌트 추가

shadcn/ui 컴포넌트는 다음과 같이 추가합니다.

```bash
bunx --bun shadcn@latest add button
```

`components/ui` 디렉토리에 컴포넌트가 추가됩니다.

## 컴포넌트 사용

```tsx
import { Button } from "@/components/ui/button";
```
