var LANGS = ["ko", "th", "en"];
var LANG_NAME = { ko: "한국어", th: "ภาษาไทย", en: "English" };
var LOCALE = { ko: "ko-KR", th: "th-TH", en: "en-US" };
var LANG = (function () {
  try {
    var v = localStorage.getItem("hinphone-lang");
    if (LANGS.indexOf(v) >= 0) return v;
  } catch (e) {}
  return "ko";
})();
function setLangSaved(l) {
  LANG = l;
  try {
    localStorage.setItem("hinphone-lang", l);
  } catch (e) {}
  document.documentElement.lang = l;
}
document.documentElement.lang = LANG;

var DICT = {
  "지금": { th: "ตอนนี้", en: "now" },
  "손전등을 사용할 수 없어요": { th: "ใช้ไฟฉายไม่ได้", en: "Flashlight unavailable" },
  "카메라를 사용할 수 없어요": { th: "ใช้กล้องไม่ได้", en: "Camera unavailable" },
  "위로 쓸어올려서 잠금 해제": { th: "ปัดขึ้นเพื่อปลดล็อก", en: "Swipe up to unlock" },
  "암호 입력": { th: "ใส่รหัส", en: "Enter Passcode" },
  "긴급 전화를 사용할 수 없어요": { th: "โทรฉุกเฉินไม่ได้", en: "Emergency calls unavailable" },
  "긴급상황": { th: "ฉุกเฉิน", en: "Emergency" },
  "삭제": { th: "ลบ", en: "Delete" },
  "취소": { th: "ยกเลิก", en: "Cancel" },
  "미리보기에서는 사용할 수 없는 앱이에요": { th: "แอปนี้ใช้ในตัวอย่างไม่ได้", en: "This app isn't available in preview" },
  "미리보기에서는 사용할 수 없어요": { th: "ใช้ในตัวอย่างไม่ได้", en: "Not available in preview" },
  "서울": { th: "โซล", en: "Seoul" },
  "맑음": { th: "แดดจ้า", en: "Sunny" },
  "최고": { th: "สูงสุด", en: "H:" },
  "최저": { th: "ต่ำสุด", en: "L:" },
  "오늘 일정 없음": { th: "วันนี้ไม่มีนัด", en: "No events today" },
  "사진": { th: "รูปภาพ", en: "Photos" },
  "카메라": { th: "กล้อง", en: "Camera" },
  "메모": { th: "โน้ต", en: "Notes" },
  "설정": { th: "การตั้งค่า", en: "Settings" },
  "카카오톡": { th: "KakaoTalk", en: "KakaoTalk" },
  "전화": { th: "โทรศัพท์", en: "Phone" },
  "메시지": { th: "ข้อความ", en: "Messages" },
  "메시지버튼": { ko: "메시지", th: "ข้อความ", en: "Message" },
  "음악": { th: "เพลง", en: "Music" },
  "내 스토리": { th: "สตอรี่ของคุณ", en: "Your story" },
  "공유했어요": { th: "แชร์แล้ว", en: "Shared" },
  "댓글 달기...": { th: "แสดงความคิดเห็น...", en: "Add a comment..." },
  "새 게시물은 미리보기에서 사용할 수 없어요": { th: "สร้างโพสต์ใหม่ในตัวอย่างไม่ได้", en: "New posts aren't available in preview" },
  "새로운 알림이 없어요": { th: "ไม่มีการแจ้งเตือนใหม่", en: "No new notifications" },
  "모든 게시물을 확인했어요": { th: "คุณดูโพสต์ครบหมดแล้ว", en: "You're all caught up" },
  "검색": { th: "ค้นหา", en: "Search" },
  "검색 결과가 없어요": { th: "ไม่พบผลการค้นหา", en: "No results found" },
  "릴스": { th: "Reels", en: "Reels" },
  "팔로우": { th: "ติดตาม", en: "Follow" },
  "게시물": { th: "โพสต์", en: "Posts" },
  "팔로워": { th: "ผู้ติดตาม", en: "Followers" },
  "팔로잉": { th: "กำลังติดตาม", en: "Following" },
  "프로필 편집": { th: "แก้ไขโปรไฟล์", en: "Edit profile" },
  "프로필 공유": { th: "แชร์โปรไฟล์", en: "Share profile" },
  "아직 게시물이 없어요": { th: "ยังไม่มีโพสต์", en: "No posts yet" },
  "메모 남기기": { th: "ทิ้งโน้ตไว้", en: "Leave a note" },
  "내 메모": { th: "โน้ตของคุณ", en: "Your note" },
  "메시지 보내기": { th: "ส่งข้อความ", en: "Send a message" },
  "새 메시지는 미리보기에서 사용할 수 없어요": { th: "เขียนข้อความใหม่ในตัวอย่างไม่ได้", en: "New messages aren't available in preview" },
  "요청": { th: "คำขอ", en: "Requests" },
  "프로필 보기": { th: "ดูโปรไฟล์", en: "View profile" },
  "카메라는 미리보기에서 사용할 수 없어요": { th: "กล้องใช้ในตัวอย่างไม่ได้", en: "Camera isn't available in preview" },
  "메시지 보내기...": { th: "ส่งข้อความ...", en: "Message..." },
  "보내기": { th: "ส่ง", en: "Send" },
  "활동": { th: "กิจกรรม", en: "Activity" },
  "더보기": { th: "เพิ่มเติม", en: "More" },
  "댓글": { th: "ความคิดเห็น", en: "Comments" },
  "게시": { th: "โพสต์", en: "Post" },
  "친구": { th: "เพื่อน", en: "Friends" },
  "채팅": { th: "แชท", en: "Chats" },
  "친구 추가": { th: "เพิ่มเพื่อน", en: "Add friend" },
  "새 채팅": { th: "แชทใหม่", en: "New chat" },
  "나": { th: "ฉัน", en: "Me" },
  "보관함": { th: "คลังภาพ", en: "Library" },
  "사진이 없어요": { th: "ไม่มีรูปภาพ", en: "No photos" },
  "제목": { th: "หัวข้อ", en: "Title" },
  "내용을 입력하세요": { th: "พิมพ์ข้อความ", en: "Start typing" },
  "새로운 메모": { th: "โน้ตใหม่", en: "New Note" },
  "추가 텍스트 없음": { th: "ไม่มีข้อความเพิ่มเติม", en: "No additional text" },
  "문자 메시지": { th: "ข้อความ SMS", en: "Text Message" },
  "대화가 없어요": { th: "ไม่มีบทสนทนา", en: "No conversations" },
  "스토리가 없어요": { th: "ไม่มีสตอรี่", en: "No story" },
  "저장됨": { th: "บันทึกแล้ว", en: "Saved" },
  "전송했어요": { th: "ส่งแล้ว", en: "Sent" },
  "전송됨": { th: "ส่งแล้ว", en: "Sent" },
  "카카오톡 메시지": { th: "ข้อความ KakaoTalk", en: "KakaoTalk message" },
  "입력 중...": { th: "กำลังพิมพ์...", en: "typing..." },
  "사진 메시지": { ko: "사진", th: "รูปภาพ", en: "Photo" },
  "최근 통화": { th: "ล่าสุด", en: "Recents" },
  "전체": { th: "ทั้งหมด", en: "All" },
  "부재중": { th: "ไม่ได้รับ", en: "Missed" },
  "편집": { th: "แก้ไข", en: "Edit" },
  "휴대전화": { th: "มือถือ", en: "mobile" },
  "수신 전화": { th: "สายเรียกเข้า", en: "Incoming Call" },
  "발신 전화": { th: "สายโทรออก", en: "Outgoing Call" },
  "부재중 전화": { th: "สายที่ไม่ได้รับ", en: "Missed Call" },
  "취소된 전화": { th: "สายที่ยกเลิก", en: "Canceled Call" },
  "즐겨찾기": { th: "รายการโปรด", en: "Favorites" },
  "연락처": { th: "รายชื่อ", en: "Contacts" },
  "키패드": { th: "แป้นกด", en: "Keypad" },
  "음성 사서함": { th: "ข้อความเสียง", en: "Voicemail" },
  "영상": { th: "วิดีโอ", en: "Video" },
  "메일": { th: "เมล", en: "Mail" },
  "연락처 공유": { th: "แชร์รายชื่อ", en: "Share Contact" },
  "즐겨찾기에 추가": { th: "เพิ่มไปยังรายการโปรด", en: "Add to Favorites" },
  "토요일": { th: "วันเสาร์", en: "Saturday" },
  "목요일": { th: "วันพฤหัสบดี", en: "Thursday" },
  "부재중 전화 없음": { th: "ไม่มีสายที่ไม่ได้รับ", en: "No Missed Calls" },
  "전화버튼": { ko: "전화", th: "โทร", en: "Call" },
  "이 채팅방에서는 답장할 수 없어요": { th: "ไม่สามารถตอบกลับแชทนี้ได้", en: "You can't reply to this chat" },
  "언어": { th: "ภาษา", en: "Language" },
  "일반": { th: "ทั่วไป", en: "General" },
};
function K(s) {
  var d = DICT[s];
  if (!d) return s;
  if (LANG === "ko") return d.ko || s;
  return d[LANG] || s;
}
function L(x) {
  if (x == null) return "";
  if (typeof x === "object" && !Array.isArray(x)) return x[LANG] != null ? x[LANG] : x.ko != null ? x.ko : x.en || x.th || "";
  return x;
}

var F = {
  likes: function (n) {
    return { ko: "좋아요 " + n + "개", th: "ถูกใจ " + n + " คน", en: n + " likes" }[LANG];
  },
  viewAll: function (n) {
    return { ko: "댓글 " + n + "개 모두 보기", th: "ดูความคิดเห็นทั้งหมด " + n + " รายการ", en: "View all " + n + " comments" }[LANG];
  },
  seenBy: function (nm) {
    return { ko: nm + "님이 읽음", th: nm + " อ่านแล้ว", en: "Seen by " + nm }[LANG];
  },
  sent: function (tm) {
    if (LANG === "ko") return tm === "방금" ? "방금 보냄" : /^\d/.test(tm) ? tm + " 전에 보냄" : tm + "에 보냄";
    var x = KT(tm);
    if (LANG === "th") return tm === "방금" ? "เพิ่งส่ง" : /^\d/.test(tm) ? "ส่งเมื่อ " + x + "ที่แล้ว" : "ส่ง" + x;
    return tm === "방금" ? "Sent just now" : /^\d/.test(tm) ? "Sent " + x + " ago" : "Sent " + x.toLowerCase();
  },
  read: function (tm) {
    if (LANG === "ko") return tm === "방금" ? "방금 읽음" : /^\d/.test(tm) ? tm + " 전에 읽음" : tm + "에 읽음";
    var x = KT(tm);
    if (LANG === "th") return tm === "방금" ? "อ่านเมื่อสักครู่" : /^\d/.test(tm) ? "อ่านเมื่อ " + x + "ที่แล้ว" : "อ่าน" + x;
    return tm === "방금" ? "Seen just now" : /^\d/.test(tm) ? "Seen " + x + " ago" : "Seen " + x.toLowerCase();
  },
  msgTo: function (u) {
    return { ko: u + "님에게 메시지 보내기...", th: "ส่งข้อความถึง " + u + "...", en: "Reply to " + u + "..." }[LANG];
  },
  cmtAs: function (u) {
    return { ko: u + "(으)로 댓글 달기...", th: "แสดงความคิดเห็นในชื่อ " + u + "...", en: "Add a comment as " + u + "..." }[LANG];
  },
  photosN: function (n) {
    return { ko: n + "장", th: n + " รูป", en: n + " photos" }[LANG];
  },
  photosTotal: function (n) {
    return { ko: "사진 " + n + "장", th: "รูปภาพ " + n + " รูป", en: n + " Photos" }[LANG];
  },
  memosN: function (n) {
    return { ko: n + "개의 메모", th: "โน้ต " + n + " รายการ", en: n + " Notes" }[LANG];
  },
  friendsN: function (n) {
    return { ko: "친구 " + n, th: "เพื่อน " + n, en: "Friends " + n }[LANG];
  },
};

function KT(s) {
  s = L(s);
  if (LANG === "ko" || !s) return s;
  var th = LANG === "th",
    m;
  var fixed = {
    "어제": ["เมื่อวาน", "Yesterday"],
    "오늘": ["วันนี้", "Today"],
    "방금": ["เมื่อสักครู่", "Just now"],
    "지금": ["ตอนนี้", "now"],
  };
  if (fixed[s]) return fixed[s][th ? 0 : 1];
  if ((m = /^(\d+)\s*(시간|분|일|주)\s*(전)?$/.exec(s))) {
    var n = m[1],
      ago = !!m[3];
    var u = { 시간: ["ชั่วโมง", "h"], 분: ["นาที", "m"], 일: ["วัน", "d"], 주: ["สัปดาห์", "w"] }[m[2]];
    if (th) return n + " " + u[0] + (ago ? "ที่แล้ว" : "");
    return n + u[1] + (ago ? " ago" : "");
  }
  if ((m = /^(오전|오후)\s*(\d{1,2}):(\d{2})$/.exec(s))) {
    var h = +m[2] % 12,
      pm = m[1] === "오후";
    if (th) return String(h + (pm ? 12 : 0)).padStart(2, "0") + ":" + m[3] + " น.";
    return (h || 12) + ":" + m[3] + (pm ? " PM" : " AM");
  }
  if ((m = /^(\d{4})년\s*(\d{1,2})월\s*(\d{1,2})일(\s*\S+요일)?$/.exec(s))) {
    var d = new Date(+m[1], +m[2] - 1, +m[3]);
    return d.toLocaleDateString(LOCALE[LANG], { year: "numeric", month: "long", day: "numeric", weekday: m[4] ? "long" : undefined });
  }
  if ((m = /^(\d{1,2})월\s*(\d{1,2})일$/.exec(s))) {
    return new Date(2025, +m[1] - 1, +m[2]).toLocaleDateString(LOCALE[LANG], { month: "long", day: "numeric" });
  }
  return s;
}
