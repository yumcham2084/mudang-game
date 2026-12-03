// Claude 아티팩트의 window.claude.use('db')를 Firebase Firestore로 바꿔 주는 연결 코드.
// Firestore compat SDK는 아티팩트 db와 거의 같은 모양(doc/collection/get/set/add/onSnapshot)이라
// 빠진 기능(acquire)과 관리자 로그인만 채워 줍니다.
(function () {
  var cfg = window.FIREBASE_CONFIG || {};
  var ready = !!(window.firebase && cfg.apiKey && cfg.projectId);
  var dbPromise = null;

  function init() {
    if (dbPromise) return dbPromise;
    dbPromise = (async function () {
      if (!ready) return null;
      try {
        if (!firebase.apps.length) firebase.initializeApp(cfg);
        var db = firebase.firestore();
        var DR = firebase.firestore.DocumentReference.prototype;
        // 닉네임 선점용 잠금: Firestore 보안 규칙이 "이미 있는 계정은 덮어쓰기 금지"로 막아 주므로 항상 통과
        if (!DR.acquire) DR.acquire = async function () { return { acquired: true }; };
        return db;
      } catch (e) {
        console.warn('Firebase 연결 실패', e);
        return null;
      }
    })();
    return dbPromise;
  }

  // 관리자 로그인: Firebase Authentication 이메일/비밀번호 계정으로 확인
  window.mudangAdmin = async function (pw, resume) {
    if (!ready || !window.MUDANG_ADMIN_EMAIL) return false;
    await init();
    var auth = firebase.auth();
    if (resume) {
      var u = await new Promise(function (r) { var off = auth.onAuthStateChanged(function (x) { off(); r(x); }); });
      return !!(u && u.email === window.MUDANG_ADMIN_EMAIL);
    }
    try {
      await auth.signInWithEmailAndPassword(window.MUDANG_ADMIN_EMAIL, pw);
      return true;
    } catch (e) {
      return false;
    }
  };
  window.mudangAdminOut = function () { try { if (ready) firebase.auth().signOut(); } catch (e) {} };

  window.claude = window.claude || {};
  if (!window.claude.use) {
    window.claude.use = async function (name) {
      if (name !== 'db') return null;
      return init();
    };
  }
})();
