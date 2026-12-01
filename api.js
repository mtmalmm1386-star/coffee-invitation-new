
const API_URL = "https://coffee-invitation-new.just-for-us.workers.dev/api/answer";

async function sendAnswer(decision) {
  if (!["accepted", "declined"].includes(decision)) {
    throw new Error("پاسخ نامعتبر است.");
  }

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        decision: decision
      })
    });

    const responseText = await response.text();

    if (!responseText.trim()) {
      throw new Error(
        "سرور پاسخ خالی برگرداند. وضعیت HTTP: " + response.status
      );
    }

    let result;

    try {
      result = JSON.parse(responseText);
    } catch {
      throw new Error(
        "پاسخ سرور معتبر نیست: " + responseText.slice(0, 250)
      );
    }

    if (!response.ok || !result.ok) {
      throw new Error(
        result.error || "ثبت پاسخ در Google Sheets ناموفق بود."
      );
    }

    return result;

  } catch (error) {
    throw new Error(error.message || "خطا در ارتباط با سرور.");
  }
}
