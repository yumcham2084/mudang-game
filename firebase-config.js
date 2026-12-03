// Firebase 연결 설정
// Firebase 콘솔 → 프로젝트 설정 → 내 앱(웹) → SDK 설정의 firebaseConfig 값을 그대로 붙여 넣으세요.
// 값이 비어 있으면 게임은 "이 기기에만 저장" 모드로 돌아갑니다 (랭킹·관리자 기능 꺼짐).
window.FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

// 관리자 계정: Firebase 콘솔 → Authentication → 사용자 추가 로 만든 이메일.
// 게임에서 닉네임 "관리자" + 이 계정의 비밀번호로 들어가면 관리자 화면이 열립니다.
window.MUDANG_ADMIN_EMAIL = "";
