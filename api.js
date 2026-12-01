
const API_URL = "https://coffee-invitation-new.just-for-us.workers.dev/";

async function sendAnswer(decision) {
  if (!["accepted", "declined"].includes(decision)) {
    throw new Error("پاسخ نامعتبر است.");
  }

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ decision })
  });

  const result = await response.json();

  if (!response.ok || !result.ok) {
    throw new Error(result.error || "ثبت پاسخ ناموفق بود.");
  }

  return result;
}
