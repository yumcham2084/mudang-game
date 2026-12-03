# 고유어 무당 키우기

우리말(고유어) 문제를 맞혀 서양 괴물을 물리치는 방치형 퇴마 게임입니다.
브라우저만 있으면 누구나 바로 할 수 있습니다. Claude나 GitHub 계정은 필요 없습니다.

## 파일

| 파일 | 하는 일 |
| --- | --- |
| `index.html` | 게임 전체 (그래픽, 소리, 기능) |
| `firebase-config.js` | Firebase 연결 설정. 비어 있으면 이 기기에만 저장 |
| `db-adapter.js` | 게임의 저장·랭킹 코드를 Firebase Firestore에 연결 |
| `firestore.rules` | Firestore 보안 규칙 (관리자만 공지·편지·설정을 바꿀 수 있게) |

## Firebase 연결 (랭킹, 클라우드 저장, 관리자 원격 조정)

1. https://console.firebase.google.com 에서 프로젝트를 만듭니다.
2. **Firestore Database** → 데이터베이스 만들기 (프로덕션 모드, 지역 `asia-northeast3` 서울).
3. **Firestore → 규칙** 탭에 `firestore.rules` 내용을 붙여 넣고, `ADMIN_EMAIL`을 관리자 이메일로 바꾼 뒤 게시합니다.
4. **Authentication** → 시작하기 → 로그인 방법에서 **이메일/비밀번호**를 켭니다.
   **사용자** 탭에서 관리자 계정(이메일 + 비밀번호)을 하나 추가합니다.
5. **Authentication → 설정 → 승인된 도메인**에 `<GitHub 아이디>.github.io`를 추가합니다.
6. **프로젝트 설정 → 내 앱 → 웹 앱 추가**로 받은 `firebaseConfig` 값을 `firebase-config.js`에 붙여 넣고,
   `MUDANG_ADMIN_EMAIL`에 관리자 이메일을 적습니다.

게임에서 닉네임 **관리자** + 관리자 계정 비밀번호로 들어가면 관리 화면이 열립니다.
`firebaseConfig`의 apiKey는 공개돼도 괜찮은 값입니다. 실제 보호는 보안 규칙이 합니다.
