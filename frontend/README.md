# Talklite 프런트엔드

React 19 + TypeScript + Vite 웹 앱입니다. 프로젝트 설명과 전체 실행 방법은 [루트 README](../README.md)를 봅니다.

```bash
npm install
npm run dev          # 개발 서버 http://localhost:3000 (/api, /ws는 백엔드 8080으로 프록시)
npm test             # vitest 단위 테스트
npm run lint         # oxlint
npm run build        # 타입 검사 + 프로덕션 빌드
npm run check:noise  # RNNoise 잡음 감소 실측 (설치된 Chrome 필요)
```

개발 서버를 쓰려면 백엔드(8080)와 Redis·MariaDB가 먼저 떠 있어야 합니다(루트의 `start.bat`).
