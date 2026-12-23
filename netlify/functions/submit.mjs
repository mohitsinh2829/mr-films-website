const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwLXBQdnGXVKxphWRsHl_AgvMM6vLe09SaSYQ4ibJC4W68BbebkV0EZG-7N6iHnbFjz5Q/exec";

export default async (request) => {
  if (request.method !== "POST") {
    return new Response(
      JSON.stringify({ ok: false, error: "Method not allowed" }),
      { status: 405 }
    );
  }

  try {
    const body = await request.text();

    const upstream = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: {
        "content-type": "text/plain;charset=utf-8"
      },
      body,
      redirect: "follow"
    });

    const text = await upstream.text();

    let data;
    try {
      data = JSON.parse(text);
    } catch {
      return new Response(
        JSON.stringify({ ok: false, error: "Unexpected response" }),
        { status: 502 }
      );
    }

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { "content-type": "application/json" }
    });

  } catch (error) {
    return new Response(
      JSON.stringify({ ok: false, error: "Server connection failed" }),
      { status: 502 }
    );
  }
};
