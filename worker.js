
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbykCmqgPfFF0F2vEmZt5HLQm29AltBgs67tvq4FKtbPq_lEmTBKnPUZf4xyy_kbEC8xtg/exec";

export default {
  async fetch(request) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    const jsonHeaders = {
      ...corsHeaders,
      "Content-Type": "application/json; charset=UTF-8"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders
      });
    }

    const url = new URL(request.url);

    if (url.pathname !== "/" && url.pathname !== "/api/answer") {
      return new Response(JSON.stringify({
        ok: false,
        error: "مسیر درخواست معتبر نیست."
      }), {
        status: 404,
        headers: jsonHeaders
      });
    }

    if (request.method === "GET") {
      return new Response(JSON.stringify({
        ok: true,
        message: "Coffee Invitation API is running ❤️"
      }), {
        status: 200,
        headers: jsonHeaders
      });
    }

    if (request.method !== "POST") {
      return new Response(JSON.stringify({
        ok: false,
        error: "Method not allowed"
      }), {
        status: 405,
        headers: jsonHeaders
      });
    }

    try {
      const data = await request.json();
      const decision = String(data.decision || "");

      if (!["accepted", "declined"].includes(decision)) {
        return new Response(JSON.stringify({
          ok: false,
          error: "پاسخ نامعتبر است."
        }), {
          status: 400,
          headers: jsonHeaders
        });
      }

      const googleResponse = await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        redirect: "follow",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          decision: decision
        })
      });

      const responseText = await googleResponse.text();

      let result;

      try {
        result = JSON.parse(responseText);
      } catch {
        return new Response(JSON.stringify({
          ok: false,
          error: "پاسخ Google Apps Script معتبر نیست.",
          details: responseText.slice(0, 300)
        }), {
          status: 502,
          headers: jsonHeaders
        });
      }

      if (!googleResponse.ok || !result.ok) {
        return new Response(JSON.stringify({
          ok: false,
          error: result.error || "ثبت پاسخ در گوگل‌شیت ناموفق بود."
        }), {
          status: 502,
          headers: jsonHeaders
        });
      }

      return new Response(JSON.stringify({
        ok: true,
        decision: decision,
        message: "پاسخ با موفقیت در Google Sheets ثبت شد ❤️"
      }), {
        status: 200,
        headers: jsonHeaders
      });

    } catch (error) {
      return new Response(JSON.stringify({
        ok: false,
        error: "خطا در ارتباط با Google Sheets: " +
          (error.message || "خطای نامشخص")
      }), {
        status: 500,
        headers: jsonHeaders
      });
    }
  }
};
