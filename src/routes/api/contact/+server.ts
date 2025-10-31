import type { RequestHandler } from "@sveltejs/kit";

function isValidEmail(email: string): boolean {
  return /.+@.+\..+/.test(email);
}

export const POST: RequestHandler = async ({ request }) => {
  try {
    const body = await request.json();
    const name = (body?.name ?? "").trim();
    const email = (body?.email ?? "").trim();
    const message = (body?.message ?? "").trim();

    if (!name || !email || !message) {
      return new Response(JSON.stringify({ ok: false, error: "All fields are required" }), {
        status: 400,
        headers: { "content-type": "application/json" }
      });
    }

    if (!isValidEmail(email)) {
      return new Response(JSON.stringify({ ok: false, error: "Invalid email" }), {
        status: 400,
        headers: { "content-type": "application/json" }
      });
    }

    // Simulate async processing (e.g., send email / persist)
    await new Promise((r) => setTimeout(r, 400));

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "content-type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: "Bad request" }), {
      status: 400,
      headers: { "content-type": "application/json" }
    });
  }
};


