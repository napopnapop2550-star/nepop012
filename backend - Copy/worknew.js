const backendGreeting = "สวัสดีจากฝั่ง Backend (JavaScript)!";

function getWelcomeMessage(userName = "ผู้ใช้งาน") {
  return `${backendGreeting} ยินดีต้อนรับคุณ ${userName}`;
}

// ใช้ได้ทั้งตอนรันบน Node.js และตอนเรียกใช้คู่กับหน้าเว็บ
if (typeof module !== "undefined" && module.exports) {
  module.exports = { backendGreeting, getWelcomeMessage };
}