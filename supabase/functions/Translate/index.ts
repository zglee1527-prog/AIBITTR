import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      headers: corsHeaders,
    });
  }

  try {
    const { text } = await req.json();

    if (!text) {
      throw new Error("No text provided");
    }

    const apiKey = Deno.env.get("OPENAI_API_KEY");

    if (!apiKey) {
      throw new Error("Missing OPENAI_API_KEY");
    }

    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content:
                "Translate the English story into natural Vietnamese for audiobook narration. Only return the Vietnamese translation, no explanation.",
            },
            {
              role: "user",
              content: text,
            },
          ],
          temperature: 0.2,
        }),
      }
    );

    const data = await response.json();

    console.log("OPENAI RESPONSE:", JSON.stringify(data));

    if (!data.choices) {
      throw new Error(JSON.stringify(data));
    }

    const translated =
      data.choices[0].message.content;

    return new Response(
      JSON.stringify({
        translated,
      }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );

  } catch (err) {
    console.error(err);

    return new Response(
      JSON.stringify({
        error: String(err),
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});