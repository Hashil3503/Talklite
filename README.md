# Talklite

> **회원가입·친구 추가·서버 가입 없이 게임명과 태그만으로 즉석 파티를 만들고, 바로 채팅과 그룹 음성 통화까지 할 수 있는 온디맨드 게이머 파티 매칭 웹 서비스**

| 항목 | 내용 |
| :--- | :--- |
| **진행 기간** | 2026.08.20 \~ 2026.12 *(운영·유지보수 포함, 첫 커밋 2026-08-20 / 최근 커밋 2026-12-01)* |
| **개발 형태** | 개인 프로젝트 (기획 · 설계 · 구현 · 배포 단독 수행) |
| **집중 영역** | 풀스택 — 백엔드(Spring Boot, Redis, 실시간 STOMP) + 프론트엔드(React, WebRTC) |
| **배포 링크** | [서비스 바로가기](https://talklite.duckdns.org) *(로그인 없이 확인 가능, 브라우저로 접속하면 익명 사용자로 바로 시작)* |
| **관련 문서** | [GitHub 저장소](https://github.com/Hashil3503/Talklite) |

---

## 1. 실행 화면 및 배포 링크

Oracle Cloud 무료 ARM 서버(Docker 컨테이너 4개 + Caddy 자동 HTTPS)에 배포해 상시 운영 중입니다. 접속: https://talklite.duckdns.org

| 로비 (파티 매칭) | 보이스 룸 |
| :---: | :---: |
| ![로비 화면](./docs/images/lobby.png) | ![보이스 룸 화면](./docs/images/voice-room.png) |

| 채팅 (멘션 & 이미지) | 오디오 설정 |
| :---: | :---: |
| ![채팅 화면](./docs/images/chat.png) | ![오디오 설정 화면](./docs/images/audio-settings.png) |

| 통화 중 플로팅 카드 (로비를 둘러봐도 통화 유지) |
| :---: |
| ![통화 중 플로팅 카드 데모](./docs/images/floating-card-demo.gif) |

---

## 2. 프로젝트 요약 (문제 · 구현 내용 · 결과)

- **문제**: 기존 음성 플랫폼은 서버 가입, 친구 추가, 채널 설정 같은 절차가 무거워 "지금 같이 할 사람"을 바로 구하기 어렵습니다. 기술적으로는 (1) 여러 사람이 동시에 같은 방에 들어올 때 정원이 초과되지 않아야 하고, (2) 서버 비용 없이 여러 명이 실시간으로 음성 통화해야 했습니다.
- **구현 내용**: 기획·설계·구현·배포를 혼자 수행했습니다.
  - 백엔드: Spring Boot 3.5 / Java 21 기반 REST + STOMP 서버, Redis(Hash/Set/ZSet/Lua/Pub·Sub)와 MariaDB 하이브리드 저장, 서버 발급 UID 기반 인증·방 멤버 권한 검사
  - 프론트엔드: React 19 + Zustand 상태 관리, WebRTC P2P Mesh 음성(최대 6인), Web Audio 기반 오디오 엔진, RNNoise 온디바이스 잡음 제거
  - 배포: Docker Compose 4개 컨테이너를 Oracle Cloud 무료 ARM VM에 올리고 Caddy로 HTTPS 구성(월 $0)
- **결과**
  - 실제 서비스 배포·운영 중(2026-12 기준). 이용자 수 같은 사용 통계는 집계하지 않았습니다.
  - 백엔드 통합 테스트 **24개 클래스·99개**, 프론트엔드 단위 테스트(vitest) **9개 파일·30개** 통과 (2026-12-01 기준, 로컬 실행)
  - 정원 3명 방에 10명이 동시에 입장하는 테스트에서 2명만 성공하고 8명은 409 응답(정원 초과 0건, `RoomConcurrencyIntegrationTest`)
  - 채팅 전달 지연: 5명이 20건씩 동시 전송(500건)해 평균 33.6ms, p95 50.6ms, 누락 0건 — **같은 PC 안에서 잰 값**이라 실제 인터넷 구간 지연은 포함되지 않음

---

## 3. 구현 범위 및 설계 구조

### 전체 구조

```mermaid
flowchart TB
  FE["Frontend · React 19"]
  PEER["다른 참여자 브라우저"]
  BE["Backend · Spring Boot 3.5"]
  REDIS[("Redis 7<br/>실시간 방 상태")]
  DB[("MariaDB 11<br/>영구 데이터")]

  FE <-->|"WebRTC 음성 (P2P)"| PEER
  FE -->|"REST /api"| BE
  FE <-->|"STOMP /ws"| BE
  BE --> REDIS
  BE --> DB
```

- **REST `/api/*`**: 인증·방·검색·채팅 이미지 / **STOMP `/ws`**: 채팅·시그널링·방 동기화 / **WebRTC**: 음성은 서버를 거치지 않고 참여자끼리 직접 전송(Google STUN으로 연결 경로 탐색)
- **Redis**: 방 메타·멤버·태그 역색인·Pub/Sub(Hash/Set/ZSet/Lua) / **MariaDB**: 영구 방·대화·강퇴 목록·UID 비밀값 해시

- **Relay-Only 규약**: 모든 실시간 이벤트는 Redis Pub/Sub으로만 발행하고, STOMP 브로드캐스트는 `RedisMessageSubscriber` 한 곳에서만 수행합니다. 이중 발송·로컬 브로드캐스트 누수를 구조적으로 막기 위한 설계입니다.
- **배포 구조**: 외부에는 Caddy(80/443)만 열고, 백엔드·Redis·MariaDB는 내부 네트워크에서만 접근합니다.
### 핵심 구현 기능
1. **Lua 기반 원자적 방 입장·정원 제어** — 입장·음성 입장·GC·삭제·방 수정 재색인 5종 Lua 스크립트로 조건 검사와 상태 변경을 Redis 안에서 한 번에 처리해 애플리케이션 락 없이 정원 초과를 막습니다 ([join.lua](./backend/src/main/resources/scripts/join.lua) · [update_room.lua](./backend/src/main/resources/lua/update_room.lua) · [RoomService](./backend/src/main/java/com/talklite/room/RoomService.java))
2. **태그 역색인 검색 + 게임 별칭 + 3×2 복합 정렬** — 태그는 Redis Set 역색인(`SINTER`)으로 교집합 조회, 게임명·검색어는 부분일치(검색 범위 선택), `롤`·`lol`·`배그` 같은 별칭을 정식 게임명으로 정규화, 정렬은 `latest/title/members × asc/desc` 화이트리스트 검증 ([SearchService](./backend/src/main/java/com/talklite/search/SearchService.java) · [GameAliases](./backend/src/main/java/com/talklite/room/GameAliases.java))
3. **WebRTC P2P Mesh 음성 + 오디오 엔진** — STOMP로 시그널링(Offer/Answer/ICE)만 중계하고 미디어는 피어 간 직접 전송, 참여자별 볼륨·200% 증폭·컴프레서·VU 미터·PTT·독립 출력 장치(`setSinkId`)·RNNoise 잡음 제거 ([webrtc.ts](./frontend/src/lib/webrtc.ts) · [voiceAudioEngine.ts](./frontend/src/lib/voiceAudioEngine.ts) · [denoiseEngine.ts](./frontend/src/lib/noise/denoiseEngine.ts))
4. **서버 발급 UID + 방 멤버 권한 검사** — 첫 접속 때 서버가 UID와 비밀값을 발급하고 SHA-256 해시만 MariaDB에 저장, 방 조회·STOMP 구독·채팅·시그널링을 방 멤버만 허용 ([SessionService](./backend/src/main/java/com/talklite/auth/SessionService.java) · [WebSocketAuthInterceptor](./backend/src/main/java/com/talklite/config/WebSocketAuthInterceptor.java))
5. **이중 라이프사이클 방 관리** — 휘발성 방은 마지막 인원이 나가면 즉시 파기, 영구 방은 MariaDB에 저장하고 서버 재시작 때 `RoomRehydrator`로 복원, 탭 종료는 10초 유예 후 퇴장 처리 ([RoomRehydrator](./backend/src/main/java/com/talklite/room/RoomRehydrator.java) · [PresenceEventListener](./backend/src/main/java/com/talklite/realtime/PresenceEventListener.java))
6. **상주 세션 구조 + 플로팅 통화 위젯** — WebRTC·STOMP를 `App.tsx` 최상위에서 유지하고 화면만 전환해, 로비를 둘러봐도 통화가 끊기지 않고 우하단 미니 카드로 제어 ([App.tsx](./frontend/src/App.tsx) · [FloatingVoiceWidget.tsx](./frontend/src/components/voice/FloatingVoiceWidget.tsx))
7. **인터랙티브 채팅** — 서버 확정 @멘션, 클립보드 이미지 붙여넣기 → WebP 압축 업로드(5MB·MIME 검증), TanStack Virtual 가상화 리스트 ([ChatService](./backend/src/main/java/com/talklite/chat/ChatService.java) · [ChatLog.tsx](./frontend/src/components/room/ChatLog.tsx))

---

## 4. 기술 스택과 선택한 이유

| 영역 | 기술 | 선택한 이유 |
| :--- | :--- | :--- |
| **Frontend** | React 19, TypeScript 5, Vite 7, Tailwind CSS 4 | 로비·방·채팅·보이스 화면을 컴포넌트 단위로 나누고 STOMP·시그널링 메시지를 TypeScript 타입으로 검사, Tailwind 테마 토큰으로 모바일 우선 다크 UI를 일관되게 구성 |
| **State** | Zustand 5 | WebRTC Manager·AudioContext처럼 React 밖에서 수명이 관리되는 객체를 전역에서 다뤄야 해서, 보일러플레이트가 적고 외부 스토어 구독이 자유로운 Zustand 선택 (Redux 대비) |
| **Realtime** | Spring WebSocket(STOMP), Redis Pub/Sub, `@stomp/stompjs` | Spring 내장 Simple Broker만으로는 멀티 인스턴스 브로드캐스트가 안 되어 발행은 Redis Pub/Sub 단일 경로, 구독은 STOMP로 중계하는 Relay-Only 구조 채택 |
| **Voice** | WebRTC P2P Mesh, Web Audio API, RNNoise(WASM) | 6인 이하 소규모 파티가 대상이라 서버 미디어 릴레이(SFU)가 불필요 — 서버 비용·지연·구현 복잡도에서 Mesh가 유리. 잡음 제거는 서버 부하 없이 말하는 쪽 브라우저에서 실행 |
| **Data** | Redis 7 (Hash/Set/ZSet + Lua), MariaDB 11 | 방 메타·멤버·체류시간·태그 역색인은 Redis로, 재시작에도 남아야 하는 영구 방·대화·강퇴 목록·UID 비밀값 해시는 MariaDB로 분리(하이브리드). Redis는 휘발 모드(`--save "" --appendonly no`)로 운영 |
| **Backend** | Java 21, Spring Boot 3.5, Maven | STOMP WebSocket·Redis Pub/Sub 연동을 프레임워크 차원에서 지원해 실시간 중계 서버 구현에 적합, `@SpringBootTest`로 동시성·권한 시나리오를 실제 Redis·MariaDB에 붙여 통합 검증 |
| **Deploy / Test** | Docker Compose, Oracle Cloud Always Free ARM, Caddy, DuckDNS, JUnit(통합 테스트), Vitest | JVM 상주 프로세스·WebSocket·자체 DB가 필요해 서버리스(Vercel 등)는 불가. 무료 티어 비교 후 Oracle ARM 무료 VM만 상시 가동 조건을 충족해 선택, Caddy로 인증서 자동 발급 |

---

## 5. 주요 설계 판단 및 문제 해결

### 1) WebRTC 통화에서 상대 목소리가 안 들리는 문제 — 원인 가설 2번 실패 후 근본 원인 해결
- **문제**: 실환경 P2P 통화 테스트에서 상대방에게 송신 측 목소리가 전혀 전달되지 않았습니다. 송신 게인 노드 제거, `AudioContext.resume()` 자동 호출, 송신 파이프라인 단순화 등 1·2차 시도는 모두 실패했습니다.
- **해결 방법 (선택 이유)**: 원인을 두 가지로 분리해 찾았습니다.
  1. SDP보다 ICE Candidate가 먼저 도착하면 브라우저가 이를 버려 P2P 연결 자체가 맺어지지 않음 → `pendingCandidates` 대기 큐를 두고 SDP 협상 완료 직후 한꺼번에 연결 ([webrtc.ts](./frontend/src/lib/webrtc.ts))
  2. Chromium은 원격 스트림을 `<audio>`로 재생하지 않고 Web Audio로만 연결하면 오디오 디코딩을 건너뛰는 문제 → 숨김 `<audio autoplay>`로 디코더를 깨움 ([voiceAudioEngine.ts](./frontend/src/lib/voiceAudioEngine.ts))
  - 이후 `<audio>`와 Web Audio가 동시에 같은 소리를 내 로봇 목소리(빗살 필터 위상 간섭)가 나는 2차 문제가 생겨, `<audio>`를 `muted`로 두고 실제 출력은 Web Audio 한 경로(`masterGain → destination`)로 일원화했습니다.
- **결과**: 3차 시도 후 상대방에게 목소리가 정상 전달되고, 로봇 변조음이 사라진 것을 실기기 통화로 확인했습니다. 당시 백엔드 회귀 테스트 52/52 통과, 프론트 린트 0 error·빌드 성공. (음질 변화는 청취 확인이며 별도 수치 측정은 하지 않았습니다.)
- **참고**: 이 밖에도 마이크 신호가 스피커로 되돌아오던 루프백(분석 노드의 `destination` 직결 제거), `iceServers` 누락(Google STUN 추가)도 같은 방식으로 원인을 코드에서 찾아 고쳤습니다.

### 2) 문서-코드 검수에서 드러난 인증·권한 구멍 보강
- **문제**: 문서와 코드를 대조하는 검수에서 보안 결함 3건이 확인됐습니다. (1) 클라이언트가 보낸 UID로 그대로 세션 토큰을 발급해 남의 UID를 사칭할 수 있음, (2) 방 정보·대화 조회와 STOMP 구독에 방 멤버 검사가 없음, (3) 방 멤버가 아니어도(강퇴된 사람 포함) 채팅·시그널링을 보낼 수 있음.
- **해결 방법 (선택 이유)**:
  - UID와 비밀값을 서버가 발급하고, 비밀값은 SHA-256 해시만 MariaDB(`user_credential`)에 저장. 비밀값이 없거나 틀리면 새 UID를 발급해 기존 UID로는 토큰을 못 받게 함 ([SessionService](./backend/src/main/java/com/talklite/auth/SessionService.java))
  - STOMP 구독은 허용 목록(`/topic/lobby`, `/topic/room/{id}`, `/chat`, `/speaker`, `/signal/{본인}`)만 통과시키고, 비공개 방은 멤버만 구독 가능하게 함 ([WebSocketAuthInterceptor](./backend/src/main/java/com/talklite/config/WebSocketAuthInterceptor.java))
  - 채팅·시그널링·음성 참여 요청은 서버에서 방 멤버 여부를 확인하고, 멤버가 아니면 무시
  - 같은 검수에서 재연결 시 구독 복구, 탭 종료 10초 유예 퇴장, 영구 강퇴 목록의 MariaDB 저장 등도 함께 고침
- **결과**: 위 시나리오를 자동 테스트로 고정했습니다(`SessionCredentialIntegrationTest` 5개, `RoomAccessAndRealtimeAuthorizationTest` 8개). 수정 후 운영 서버에 재배포했습니다([커밋 d371e7f](https://github.com/Hashil3503/Talklite/commit/d371e7f), 2026-11-30).

### 3) 정원 경쟁(Race Condition)을 애플리케이션 락 없이 Lua로 처리
- **문제**: 여러 사용자가 동시에 같은 방에 입장하거나, 방장이 정원을 줄이는 도중에 새 사용자가 들어오면 "조회 후 변경" 사이에 정원이 초과될 수 있습니다.
- **해결 방법 (선택 이유)**: 자바 쪽에서 락을 거는 대신, 조건 검사와 상태 변경을 Redis 단일 스레드 안에서 한 번에 실행하는 Lua 스크립트(`join.lua`, `voice_join.lua`, `gc.lua`, `destroy.lua`, `update_room.lua`)로 옮겼습니다. 방 수정 때는 이전 게임·태그를 같은 스크립트에서 읽어 `SREM`/`SADD`까지 원자적으로 재색인하므로 검색 인덱스에 고아 데이터가 남지 않습니다.
- **결과**: 정원 3명 방에 10명이 동시 입장하면 2명 성공·8명 409, 입장 요청 500건(동시 50개) 테스트에서 정원 초과 0건을 확인했습니다. 정원 축소와 입장이 겹치는 경합은 `update_room.lua`가 409(`room_capacity_conflict`)로 막습니다. (같은 PC의 MockMvc 테스트이며, 응답시간 기준은 평균 200ms·p95 500ms 미만으로 설정한 통과 조건입니다.)

---

## 6. 직무별 상세 자료

<details>
<summary><b>[백엔드] API 요약 · 데이터 구조 · 테스트 결과</b></summary>

- **주요 API**

  | 구분 | 엔드포인트 | 설명 |
  | :--- | :--- | :--- |
  | 인증 | `POST /api/session` | UID·비밀값 발급/확인 후 세션 토큰 발급 (TTL 24h) |
  | 방 | `POST /api/rooms`, `GET /api/rooms/{id}`, `PATCH /api/rooms/{id}`, `DELETE /api/rooms/{id}` | 생성·조회(비공개는 멤버만)·방장 수정(403/409 검증)·삭제 |
  | 검색 | `GET /api/search` | 태그·게임명·검색어 부분일치, `sort`/`order` 3×2 정렬(잘못된 값은 400) |
  | 채팅 | `POST /api/rooms/{id}/images` | 이미지 업로드(5MB·MIME 검증, 멤버만) |
  | 초대 | `POST /api/invite/{code}/join` | 비공개 방 초대 코드 입장 |
  | 상태 | `GET /api/health` | 서버 `instanceId`(재시작 감지용) |
  | 실시간 | STOMP `/ws` | 채팅·시그널링(`/app/room/{id}/signal`)·방/로비 이벤트 |

- **데이터 구조**: 영구 데이터는 MariaDB 테이블([schema.sql](./backend/src/main/resources/schema.sql))에, 실시간 방 상태는 Redis 키(방 Hash·멤버 Set·체류시간 ZSet·태그/게임 역색인·세션 등)에 둡니다.- **테스트**: 백엔드 통합 테스트 24개 클래스·99개 (`cd backend && .\mvnw.cmd test`). 테스트 전용 DB(MariaDB `talklite_test`, Redis 1번 DB)를 쓰고 자동 정리합니다. 클래스별 명세는 [테스트 소스 디렉터리](./backend/src/test/java/com/talklite)에서 확인할 수 있습니다.
</details>

<details>
<summary><b>[프론트엔드] 지원 환경 · 컴포넌트 구조 · 성능</b></summary>

- **지원 환경**: 모바일 우선 반응형, 데스크톱 대응. 음성 기능은 `getUserMedia`·WebRTC·AudioWorklet·`setSinkId`가 필요해 Chromium 계열 브라우저 기준으로 개발·검증했습니다.- **컴포넌트·상태 구조**: 화면(`pages/`) — 도메인 컴포넌트(`components/room`, `components/voice`) — 공통 UI(`components/common`) 구분, 상태는 Zustand 스토어 5개(`roomStore`, `voiceStore`, `lobbyStore`, `userStore`, `toastStore`), 브라우저 API 래퍼는 `lib/`(`webrtc`, `voiceAudioEngine`, `stomp`, `api` 등)로 분리.
- **성능 관련 구현**: 채팅 목록은 TanStack Virtual로 가상화하고 행 높이는 `ResizeObserver`로 변경된 행만 재측정합니다. 검색은 300ms 디바운스를 적용했습니다.
- **프론트 테스트**: `cd frontend && npm test` (vitest 9개 파일·30개), 린트 `npm run lint`, RNNoise 실동작 검사 `npm run check:noise`(선풍기 소음 45\~58dB 감소 측정, 말소리 SI-SDR 1.9 → 7.3dB — 말소리 샘플 wav는 저장소에 없고 `npm run check:noise -- <말소리.wav>`로 지정해 재현)

</details>

---

## 7. 실행 방법

### 사전 요구사항
- Java 21, Node.js 22 (배포 이미지 기준), Docker Desktop (Redis·MariaDB 컨테이너용)

### 설치 및 실행
```bash
git clone https://github.com/Hashil3503/Talklite.git
cd Talklite
```

백엔드와 프런트엔드는 각각 실행 중인 상태로 유지되므로 터미널 두 개에서 따로 실행합니다. 두 터미널 모두 저장소 루트(`Talklite/`)에서 시작합니다.

```bash
# 터미널 1 — 인프라(Redis 7 & MariaDB 11) + 백엔드(8080)
docker compose up -d
cd backend && ./mvnw spring-boot:run        # Windows: .\mvnw.cmd spring-boot:run
```

```bash
# 터미널 2 — 프런트엔드(3000)
cd frontend && npm install && npm run dev
```

- Windows에서는 Docker Desktop을 켠 뒤 `.\start.bat`으로 위 과정을 한 번에 실행하고 `.\stop.bat`으로 종료할 수 있습니다.
- 접속: 웹 앱 `http://localhost:3000`, REST API `http://localhost:8080`
- 로컬 개발용 DB 접속 정보는 `docker-compose.yml`·`application.yml`에 개발 전용 값으로 들어 있으며, 별도 `.env` 파일은 사용하지 않습니다. 운영 배포는 `docker-compose.prod.yml`의 환경 변수로 DB·Redis 주소를 덮어씁니다.

### 테스트
저장소 루트에서 실행합니다.

```bash
(cd backend && ./mvnw test)                     # 통합 테스트 99개 (docker compose up -d로 인프라 기동 필요)
(cd frontend && npm test && npm run lint && npm run build)
```

---

## 8. 한계와 다음 계획

- **현재 한계**
  - 음성은 P2P Mesh라 6인 이하 소규모 파티 기준이며, 인원이 늘면 SFU 같은 구조가 필요합니다. TURN 서버 없이 STUN만 사용해 일부 네트워크에서는 연결이 안 될 수 있습니다.
  - 성능·지연 수치는 같은 PC에서 잰 값이고, 실제 인터넷 구간이나 대규모 동시 접속 부하 테스트는 하지 않았습니다.
  - 게임명·검색어 조건은 공개 방을 메모리에서 비교하는 방식이라 방이 매우 많아지면 인덱스 보강이 필요합니다.
  - 채팅 멘션은 현재 UID 기준이며 닉네임 멘션은 미지원입니다. 영구 방은 생성자가 방장을 유지하고 방장 위임은 미구현입니다.
  - 방에서 빠질 때 서버가 채팅 구독을 해제하는 처리는 미구현입니다.
- **다음 계획**
  - 게임명 별칭 매핑·부분일치 검색의 남은 작업 마무리
  - PC나 브라우저가 달라도 같은 사용자로 식별하는 UID 영구 식별, 닉네임 공유, 통화 입장 알림음 (계획 단계)

---

## 9. 라이선스

MIT License로 배포합니다. 자세한 내용은 [LICENSE](LICENSE)를 참고하세요.
