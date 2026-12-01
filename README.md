# 🎙️ Talklite — 온디맨드 게이머 파티 매칭 & 오픈 보이스 플랫폼

> 🟢 **서비스 중** — [**https://talklite.duckdns.org**](https://talklite.duckdns.org) · 무료 상시 서버 (Oracle Cloud ARM + Caddy HTTPS)

## 🛠️ Tech Stack (기술 스택)

<div align="center">

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-443E38?style=for-the-badge)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![WebRTC](https://img.shields.io/badge/WebRTC-333333?style=for-the-badge&logo=webrtc&logoColor=white)
<br />
![Java](https://img.shields.io/badge/Java-f89820?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)
![MariaDB](https://img.shields.io/badge/MariaDB-003545?style=for-the-badge&logo=mariadb&logoColor=white)
<br />
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Oracle Cloud](https://img.shields.io/badge/Oracle_Cloud-F80000?style=for-the-badge)
![Caddy](https://img.shields.io/badge/Caddy-1F88C0?style=for-the-badge&logo=caddy&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)

</div>

---

## 📌 Overview (프로젝트 개요)

Talklite는 누구나 가볍게 방을 만들거나 들어가서 같이 게임할 사람을 모으고, 바로 음성 통화와 채팅을 할 수 있도록 만든 웹 서비스입니다. 주요 기능은 다음과 같습니다.

- **익명 UUID 기반 즉시 참여** — 회원가입 없이 브라우저만으로 파티 생성/입장, 커스텀 닉네임 설정
- **5종 게임 프리셋 & 부분일치 검색** — 인기 게임 원클릭 탭 + 게임명·제목·태그 부분일치(검색 범위 선택) + 약칭·영문 별칭(롤·배그·Valorant 등) 인식 + 300ms 디바운스 + 3×2 복합 정렬
- **Opt-in 음성 통화** — 원할 때만 마이크를 켜는 1:N 그룹 보이스 (최대 6인), 로비에서도 통화 유지
- **정밀 오디오 엔진 & 고급 음성 UX** — 200% 증폭·피크 컴프레서, 20단계 VU 미터, PTT, 온디바이스 AI 잡음 제거, 독립 출력 장치(`setSinkId`)
- **인터랙티브 채팅 시스템** — 서버 확정 @멘션·무에셋 핑, 클립보드 이미지 미리보기 후 WebP 전송 & 라이트박스
- **동적 방 관리 & 이중 라이프사이클** — 방장 실시간 수정·원자 재색인, 일회성 파티 자동 소멸(GC), 영구 방 영속화
- **본인 확인 & 방 멤버 보호** — 서버가 발급한 UID+비밀값으로 세션 발급, 비공개 방 정보와 모든 방의 대화·시그널링은 방 멤버만

---

## 🖼️ Screenshots (스크린샷)

> 실제 서비스 화면 — 딥다크 Bento UI, 목업 1:1 일치

<table align="center">
  <tr>
    <th align="center">로비 (파티 매칭)</th>
    <th align="center">보이스 룸</th>
  </tr>
  <tr>
    <td align="center" style="padding: 0 16px;">
      <img src="docs/images/lobby.png" width="480" alt="Talklite 로비 화면" />
    </td>
    <td align="center" style="padding: 0 16px;">
      <img src="docs/images/voice-room.png" width="480" alt="Talklite 보이스 룸 화면" />
    </td>
  </tr>
</table>

<table align="center">
  <tr>
    <th align="center">채팅 (멘션 &amp; 이미지)</th>
    <th align="center">오디오 설정</th>
  </tr>
  <tr>
    <td align="center" style="padding: 0 16px;">
      <img src="docs/images/chat.png" width="480" alt="Talklite 채팅 화면" />
    </td>
    <td align="center" style="padding: 0 16px;">
      <img src="docs/images/audio-settings.png" width="480" alt="Talklite 오디오 설정 화면" />
    </td>
  </tr>
</table>

<table align="center">
  <tr>
    <th align="center">통화 중 (로비에서도 통화 유지)</th>
  </tr>
  <tr>
    <td align="center" style="padding: 0 48px;">
      <img src="docs/images/talklite-in-call.png" width="480" alt="Talklite 통화 중 화면" />
    </td>
  </tr>
</table>

<table align="center">
  <tr>
    <th align="center">통화 중 플로팅 카드 (데모)</th>
  </tr>
  <tr>
    <td align="center" style="padding: 0 48px;">
      <img src="docs/images/floating-card-demo.gif" width="480" alt="통화 중 플로팅 카드 데모 (GIF)" />
    </td>
  </tr>
</table>

> 💡 **통화 중 플로팅 카드** — 로비를 둘러봐도 우하단 미니 카드로 통화가 유지됩니다. 드래그로 위치 이동이 가능합니다.

---

## 🌟 Key Highlights (핵심 구현)

### 1️⃣ Atomic Room Operations (Lua 기반 원자적 동시성 제어)
정원 경쟁(Race Condition)은 분산 환경의 고전적 문제입니다. Talklite는 입장(`join.lua`)·음성 입장(`voice_join.lua`)·파괴 GC(`gc.lua`)·강제 삭제(`destroy.lua`)·방 수정 재색인(`update_room.lua`) 5종 Lua Script로 **조건 검사와 상태 변경을 Redis 단일 스레드 안에서 원자 처리**합니다.
→ 검증: 방 입장 요청 500건을 동시 50개로 보내 정원 초과 입장 0건, 나머지는 409 반환. 요청당 평균 200ms·p95 500ms 미만 (MockMvc, `PerformanceLatencyIntegrationTest`)

### 2️⃣ Search: 부분일치 + 게임 별칭 + 3×2 복합 정렬
- **부분일치 검색**: 검색어(`q`)를 대소문자·공백 무시로 게임명·제목·태그에 부분일치 비교하고, 검색 범위(`field` = 전체/게임명/제목/태그)를 선택할 수 있습니다. (`리그오브` → 리그 오브 레전드)
- **게임 별칭 매핑** (`GameAliases`): `롤`·`lol`, `배그`·`pubg`, `옵치`·`ow2`, `valorant` 등을 정식 명칭으로 정규화해, 영문으로 만든 방도 한글 프리셋 탭에 노출되고 약칭으로도 검색됩니다. 프리셋 탭은 별칭 반영 정확일치.
- **태그 필터**는 Redis Set 역색인(`tag:{tag}:rooms`) `SINTER` 교집합으로 처리합니다. 게임명·검색어 조건은 부분일치를 위해 공개 방을 메모리에서 비교합니다(현재 규모 기준 설계, 대규모 시 인덱스 보강 예정).
- **방 생성 이력** (`room_creation_log`): 입력 게임명 원문과 정규화 결과를 수집해 신규 별칭 발굴에 활용 (이용자 식별 정보 미저장).
- **3×2 복합 정렬**: `latest` / `title` / `members` × `asc` / `desc`, 기본값 `latest/desc`, 화이트리스트 검증(400), Null-Safe 대소문자 무시 사전순 + 조건부 2차 키.
- 방 수정 시 `update_room.lua`가 `oldGame`/`oldTags`를 원자적으로 `SREM`/`SADD` 재색인하여 검색 상태 실시간 동기화.

### 3️⃣ P2P Voice Mesh with Precision Audio Engine (서버 비용 0원)
- **WebRTC 1:N Mesh 토폴로지 (최대 6인)**: 미디어는 피어 간 직접 전송, 서버는 STOMP 시그널링 중계만 담당
- **Perfect Negotiation 패턴**: Google 공용 STUN으로 NAT/방화벽 통과 및 시그널링 충돌 방지
- **정밀 오디오 파이프라인 (`VoiceAudioEngine`)**:
  - `MediaStreamSource` → (RNNoise) → `GainNode`(200% 증폭) → `DynamicsCompressorNode`(피크 방어) → 전송. 입력 레벨 미터용 `AnalyserNode`는 증폭기에서 갈라져 압축 전 레벨을 잽니다
  - 참여자별 개별 볼륨(0\~200%)·마스터 볼륨(0\~100%), UID별 영구 기억, 장치 핫스왑
- **온디바이스 AI 잡음 제거**: 말하는 쪽 브라우저에서 RNNoise(WASM 신경망)를 AudioWorklet으로 실행, 모델(약 157KB)은 통화 참여 시 온디맨드 로드, 실패 시 원음 바이패스, Web Audio 단일 가청 경로
- **독립 출력 장치 라우팅 (Phase 13)**: 입력/출력 완전 분리, `AudioContext.setSinkId()` 핫스왑, 물리 장치 1:1 단일 노출
- **고급 음성 UX & PTT**: 20단계 6그라디언트 VU, 3초 루프백 테스트, `event.code` PTT, 4중 Stuck Mute 방어

### 4️⃣ Persistent Session & Floating Voice Widget (상주 세션 아키텍처)
- `App.tsx` 최상위에서 `activeView: 'LOBBY' | 'ROOM'` 뷰 상태 호이스팅 — **로비 이동 중에도 WebRTC/STOMP 세션 무중단 유지**
- 통화 중 로비 둘러보기 시 우하단 **미니 플로팅 통화 카드**(`FloatingVoiceWidget`): 30fps VU, Mute 토글, 원클릭 룸 복귀
- 명시적 `[🚪 방 나가기]` 단일 3단계 Teardown(`leaveVoice → leaveRoom → setCurrentRoom(null)`)
- 보이스바는 통화 참여 여부와 무관하게 **상시 렌더링**, 참여자 사이드바 좌측 하단 통화 제어 카드 배치

### 5️⃣ Interactive Chat System (서버 확정 멘션 & 미디어 전송)
- **서버 확정 @멘션**: 서버가 방 멤버 **UID**와 비교해 멘션 대상을 확정(`@UID`, 닉네임 멘션은 후속 예정), Web Audio 무에셋 핑 사운드(880Hz → 1760Hz) 합성
- **메시지 길이**: 한 번에 500자까지(서버 검증), 입력칸에 `(n/500)` 글자 수 표시
- **안전한 이미지 업로드**: 5MB/MIME 검증(`POST /api/rooms/{id}/images`), 클립보드(`Ctrl+V`)로 붙여 넣으면 미리보기(✕로 취소) 후 Enter·전송 때 WebP로 압축 업로드, 입력한 글은 이미지 설명으로 함께 전송, 라이트박스 뷰어
- **방별 이미지 저장**: `uploads/images/{방ID}/`에 저장하고 `/api/images/{방ID}/{파일}`로 제공, 방이 사라지면(마지막 인원 퇴장·GC·방장 삭제) 폴더째 삭제
- **고성능 렌더링**: TanStack Virtual 가상화 리스트, 행마다 ResizeObserver로 실제 높이를 재측정(이미지 로드 등 높이가 바뀐 행만)

### 6️⃣ Dynamic Room Management & Dual Lifecycle
- **동적 방 수정 (`PATCH /api/rooms/{id}`)**: 방장 권한(403)·정원 축소(409) 검증, `ROOM_UPDATED` 이중 STOMP 브로드캐스트
- **방 제목(`title`) 7계층 원자 계약**: `Room` → DTO → Repository → Mapper → Service → Search 전 계층 동기화, 미입력 시 `[게임명] 파티` 기본값
- **휘발성 방**: 마지막 인원이 나가면 즉시 Lua로 완전 파기 (Room GC). 방장이 나가면 가장 먼저 들어온 사람에게 `👑` 위임
- **영구 방**: MariaDB 영속화 + `RoomRehydrator` 복원. **생성자가 방장 권한을 계속 유지**(나가도 위임하지 않고, 빈 방에 처음 들어온 사람도 방장이 되지 않음). 영구 강퇴 목록은 MariaDB에 저장해 서버 재시작 뒤에도 유지, Redis 대화 캐시가 모자라면 MariaDB 대화와 합쳐 복원
- **탭 종료 처리**: 연결이 끊기면 멤버 목록에 "연결 끊김"으로 표시하고, **10초** 안에 돌아오지 않으면 일반 퇴장 처리(임시 방은 방장 위임·마지막 인원이면 파기)
- **방 참여 유지**: 참여 중인 방을 탭 저장소(`sessionStorage`)에 기억해 로비에서 새로고침해도 방 참여 유지. 다른 방으로 옮기면 이전 방에서 바로 나감. 음성은 새로고침하면 끊김
- **서버 재시작 대응**: `/api/health`의 `instanceId`로 재시작을 감지해 새로고침 확인창 표시(포커스 없는 창은 다시 포커스될 때). 서버 시작 15초 뒤 다시 연결하지 않은 멤버를 정리
- **Self-Healing 인증**: 토큰이 없거나 만료돼 REST 요청이 401이면 세션을 다시 받고 1회 재시도, STOMP 재연결 때 방·로비 구독을 다시 등록. `@AuthenticatedUser`로 HTTP Bearer 인가 강제

### 7️⃣ Security (본인 확인 & 방 멤버 보호)
- **서버 발급 UID + 비밀값**: 첫 접속 때 서버가 UID와 비밀값을 발급하고, 비밀값은 SHA-256 해시만 MariaDB `user_credential`에 저장. 비밀값이 없거나 틀리면 새 UID를 발급해 남의 UID로 토큰을 받을 수 없음
- **방 조회**: 방 정보 조회는 로그인 필요, 비공개 방은 멤버만(403 `not_a_member`). 대화 조회는 공개·비공개 모두 멤버만
- **STOMP 구독 허용 목록**: `/topic/lobby`, `/topic/room/{id}`, `/chat`, `/speaker`, `/signal/{본인}`만 허용. 비공개 방 토픽은 멤버만, 공개 방 `/chat`은 비멤버 구독을 오류 없이 무시
- **보내기 검사**: 방 멤버가 아니면(강퇴된 사람 포함) 채팅·시그널링·음성 참여 요청을 무시

---

## 🏗️ Architecture (아키텍처)

```
[ Frontend (React 19 + Vite 7) ]
   │
   ├─ REST API (/api/*) ───────▶ [ Spring Boot 3.5 Backend ]
   │  (Auth, Room, Search, Chat Image)│
   │                                  ├─▶ [ Redis 7 ] (Hash/Set/ZSet/Lua/PubSub - 인메모리 & 동시성)
   ├─ STOMP WebSocket (/ws) ──────────┤
   │  (Chat, Signaling, Room Sync)    └─▶ [ MariaDB 11 ] (영구 방 & 대화 기록 영속화)
   │
   └─ WebRTC P2P Mesh (Voice) ──▶ [ Peer ↔ Peer (Google STUN) ]
```

**Relay-Only 규약**: 모든 실시간 이벤트는 Redis Pub/Sub 채널로만 발행되고, STOMP 브로드캐스트는 `RedisMessageSubscriber`가 단독 수행합니다. 단일 경로 설계로 이중 발송/로컬 브로드캐스트 누수 버그를 구조적으로 차단했습니다.

---

## 🧪 Test & Quality (테스트 및 품질)

백엔드 통합 테스트 **24개 클래스·99개**, 프런트엔드 단위 테스트(vitest) **9개 파일·30개**가 모두 통과합니다. 백엔드 테스트는 테스트 전용 DB(MariaDB `talklite_test`, Redis 1번 DB)를 쓰고 자동으로 정리하므로 개발용 데이터를 지우지 않습니다(`talklite_test`는 `docker/mariadb-init/` 초기화 스크립트가 생성).

```bash
# 백엔드 전체 회귀 테스트 (99/99)
cd backend && .\mvnw.cmd test

# 프런트엔드 단위 테스트 (30/30), 린트 & 빌드
cd frontend && npm test && npm run lint && npm run build

# RNNoise 실동작 검사 (설치된 Chrome에서 잡음 감소량 측정)
npm run check:noise
```

| 테스트 클래스 | 테스트 수 | 검증 대상 | 결과 |
| :--- | :---: | :--- | :---: |
| `DefectRemediationIntegrationTest` | 5 | 실전 결함 DEF-01·02·03·04·06 (인증 강제, 영구 방 생성자 방장 유지, Presence 단절, 태그 정규화, 6인 Lua 가드) | ✅ PASS |
| `SignalRealtimeIntegrationTest` | 3 | WebRTC 시그널링 Offer/Answer/ICE 및 보이스 정원 6인 가드 | ✅ PASS |
| `HostMigrationIntegrationTest` | 2 | 임시 방 방장 퇴장 시 가장 먼저 들어온 사람에게 위임, 영구 방은 생성자 유지 | ✅ PASS |
| `InviteAndAuthIntegrationTest` | 4 | 비공개 방 초대코드 발급, STOMP CONNECT/SUBSCRIBE 보안 인가 | ✅ PASS |
| `SessionCredentialIntegrationTest` | 5 | 서버 발급 UID+비밀값, 틀린 비밀값·발급 안 된 UID 대체, 비밀값 SHA-256 저장 | ✅ PASS |
| `RoomAccessAndRealtimeAuthorizationTest` | 8 | 방·대화 조회 인증, 비공개 방·대화 멤버만, STOMP 구독 허용 목록, 비멤버 채팅·시그널 차단 | ✅ PASS |
| `KickApiIntegrationTest` | 4 | 방장 강퇴 (임시/영구 밴, 음성 퇴장 연동) | ✅ PASS |
| `KickedUserRealtimeAccessIntegrationTest` | 1 | DEF-05: 강퇴된 사용자의 채팅 차단·음성 시작 무시 | ✅ PASS |
| `RoomApiIntegrationTest` | 6 | 방 생성/입장/퇴장 REST + 정원 경계(7인·1인 거부) + title 기본값/truncate | ✅ PASS |
| `CreateRoomTagNormalizationIntegrationTest` | 2 | 방 생성 때 중복 태그 정규화 후 5개 이하면 허용, 6개 이상이면 400 | ✅ PASS |
| `RoomConcurrencyIntegrationTest` | 1 | 정원 3인 방에 10명 동시 입장 시 2명만 성공, 8명 409 (Lua 정원 원자 차단) | ✅ PASS |
| `RoomDeletionIntegrationTest` | 4 | 영구 방 삭제, 비방장 403, 부재 404, 다중 인원 폭파 소멸 | ✅ PASS |
| `RoomGcIntegrationTest` | 3 | 마지막 인원 퇴장 즉시 파기, 초대코드/역색인 SREM, 동시 입퇴장 2중 가드 | ✅ PASS |
| `DisconnectGraceIntegrationTest` | 6 | 연결 끊김 10초 유예 퇴장, 마지막 인원이면 임시 방 파기, 재접속 시 유지, `MEMBER_OFFLINE`/`MEMBER_ONLINE`, `offlineMembers` | ✅ PASS |
| `StartupMembershipSweepIntegrationTest` | 2 | 서버 시작 뒤 다시 연결하지 않은 멤버 정리, 연결된 멤버 유지 | ✅ PASS |
| `PermanentRoomPersistenceIntegrationTest` | 2 | MariaDB 영속화, Re-hydration 복원, title 복원 | ✅ PASS |
| `ChatHistoryIntegrationTest` | 3 | 영구 방 대화 저장, 과거순 복원, Redis 캐시 미스 MariaDB 폴백, 방 삭제 시 대화 소멸 | ✅ PASS |
| `RoomUpdateIntegrationTest` | 4 | PATCH 수정, 비방장 403, 정원 축소 409, 태그 SREM/SADD 원자 재색인 | ✅ PASS |
| `ComprehensiveAuditIntegrationTest` | 10 | 종합 결함 점검 (인증 401/403, 정원 409, 원자 재색인, 멘션/이메일 오탐 방어) | ✅ PASS |
| `PerformanceLatencyIntegrationTest` | 1 | 방 입장 요청 500건(동시 50개) 정원 초과 0건, 평균 200ms·p95 500ms 미만 (MockMvc) | ✅ PASS |
| `SearchApiIntegrationTest` | 19 | 태그 SINTER·부분일치·게임 별칭·검색 범위 필터, 3×2 복합 정렬, 대소문자 정규화, 위반 400, title null 혼합, 방 생성 이력 | ✅ PASS |
| `LobbyVoiceCountIntegrationTest` | 1 | 음성 참여 후 검색·조회 응답의 음성 인원 갱신 | ✅ PASS |
| `ChatRealtimeIntegrationTest` | 2 | STOMP 채팅 실시간 브로드캐스트(실제 서버, 3초 안 수신) 및 clientRequestId 에코 | ✅ PASS |
| `ChatLatencyIntegrationTest` | 1 | 실제 서버 WebSocket 채팅 전달 지연 측정 (아래 표) | ✅ PASS |
| **합계** | **99** | **결함 자동 테스트: DEF-01\~07·09 (DEF-05·07·09는 프런트 vitest 포함), DEF-08은 화면 확인** | **ALL PASS** |

**채팅 전달 지연 측정** (`ChatLatencyIntegrationTest`, 보내는 사람과 받는 사람을 나눠 실제 서버 WebSocket으로 측정)

| 조건 | 결과 |
| :--- | :--- |
| 1건 전송 | 13.65ms |
| 5명이 20건씩 동시 전송(500건 수신) | 평균 33.6ms · p95 50.6ms · 최대 52.5ms, 누락 0건 |

> 같은 PC 안에서 잰 값이라 실제 인터넷 구간의 지연은 들어 있지 않습니다. 테스트 통과 기준은 넉넉하게(p95 1초 미만) 두었습니다.

---

## 🚀 Quick Start (실행 방법)

### 원클릭 실행 (Windows 추천)
```bash
.\start.bat   # Docker + Spring Boot + Vite 일괄 기동
.\stop.bat    # 전체 안전 종료
```
> Docker Desktop을 먼저 실행해 두어야 합니다. 꺼져 있으면 MariaDB에 접속하지 못해 백엔드가 종료됩니다.

### 수동 실행
```bash
# 1) Docker 인프라 기동 (Redis 7 & MariaDB 11)
docker compose up -d

# 2) 백엔드 기동 (8080)
cd backend && .\mvnw.cmd spring-boot:run

# 3) 프런트엔드 기동 (3000)
cd frontend && npm install && npm run dev
```

- **웹 앱:** `http://localhost:3000` · **REST API:** `http://localhost:8080`

---

## 📂 Project Structure (프로젝트 구조)

```
Talklite/
├── backend/                             # Spring Boot 3.5 백엔드
│   └── src/main/java/com/talklite/
│       ├── auth/                        # 익명 세션 토큰 & @AuthenticatedUser 인가
│       ├── chat/                        # @멘션 파싱, 대화 영속화, 이미지 업로드
│       ├── config/                      # WebSocket STOMP, Redis Lua, Static Resource
│       ├── controller/                  # HealthController (/api/health, 서버 instanceId)
│       ├── realtime/                    # Redis Pub/Sub Relay-Only 브로드캐스트
│       ├── room/                        # 방 도메인, title 계약, PATCH 수정, 영속화
│       ├── search/                      # 부분일치·별칭 검색 + 3×2 복합 정렬 엔진
│       ├── signaling/                   # WebRTC 시그널링 (Offer/Answer/ICE)
│       └── voice/                       # 6인 음성 원자 가드 & 발화 상태
├── frontend/                            # React 19 + TypeScript + Vite
│   ├── tests/                           # RNNoise 실동작 검사 (check:noise)
│   └── src/
│       ├── components/                  # Header, SearchBar, RoomCard, VoiceBar, FloatingVoiceWidget,
│       │                                # AudioSettingsModal, NicknameModal, ChatLog, MemberList, Toast 등
│       ├── lib/                         # webrtc, voiceAudioEngine, noise(RNNoise), audioDetector, gamePresets, stomp, api
│       ├── store/                       # Zustand (roomStore, voiceStore, lobbyStore, userStore, toastStore)
│       └── pages/                       # LobbyPage, RoomPage
├── docs/                                # README 스크린샷 (docs/images)
├── docker-compose.yml                   # Redis 7 & MariaDB 11 오케스트레이션
└── start.bat / stop.bat                 # 원클릭 기동/종료 스크립트
```