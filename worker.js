
export default {
  async fetch(request) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    const headers = {
      ...corsHeaders,
      "Content-Type": "application/json; charset=UTF-8"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders
      });
    }

    if (request.method === "GET") {
      return new Response(JSON.stringify({
        ok: true,
        message: "Coffee Invitation API is running ❤️"
      }), {
        status: 200,
        headers
      });
    }

    if (request.method !== "POST") {
      return new Response(JSON.stringify({
        ok: false,
        error: "Method not allowed"
      }), {
        status: 405,
        headers
      });
    }

    try {
      const data = await request.json();
      const decision = String(data.decision || "");

      if (!["accepted", "declined"].includes(decision)) {
        return new Response(JSON.stringify({
          ok: false,
          error: "Invalid decision"
        }), {
          status: 400,
          headers
        });
      }

      return new Response(JSON.stringify({
        ok: true,
        decision,
        message: "پاسخ دریافت شد ❤️"
      }), {
        status: 200,
        headers
      });

    } catch (error) {
      return new Response(JSON.stringify({
        ok: false,
        error: "Invalid request"
      }), {
        status: 400,
        headers
      });
    }
  }
};
