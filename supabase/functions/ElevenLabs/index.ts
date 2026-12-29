// OpenAI Text-to-Speech proxy. The OPENAI_API_KEY lives only in the edge
// function's secrets — it is never exposed to the frontend. Streams the MP3
// audio straight through from OpenAI while it is being generated.

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

const ALLOWED_FORMATS = new Set(['mp3', 'opus', 'aac', 'flac', 'wav', 'pcm']);

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    if (req.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), {
        status: 405,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const apiKey = Deno.env.get("ELEVENLABS_API_KEY");

if (!apiKey) {
  return new Response(
    JSON.stringify({ error: "Missing ElevenLabs API key." }),
    {
      status: 503,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    }
  );
}

const body = (await req.json()) as {
  text?: string;
  voice?: string;
};

const text = body.text?.trim();

if (!text || text.length > 4096) {
  return new Response(
    JSON.stringify({ error: "Text is required." }),
    {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    }
  );
}

const VOICES = {
  "vi-female": "xcUHYwly5XagSoNxyhsO",
  "vi-male": "g162JKs5amEq9aKDB5d8",
  "en-female": "EXAVITQu4vr4xnSDxMaL",
  "en-male": "JBFqnCBsd6RMkjVDRZzb",
};
console.log("BODY:", body);
console.log("VOICE FROM FRONTEND:", body.voice);

const voiceId =
  VOICES[body.voice as keyof typeof VOICES] ??
  VOICES["vi-female"];

console.log("VOICE ID USED:", voiceId);
console.log("TEXT:", text);

   const upstream = await fetch(
  `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/stream`,
  {
    method: "POST",
    headers: {
      "xi-api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "audio/mpeg",
    },
    body: JSON.stringify({
      text,
      model_id: "eleven_turbo_v2_5",
      voice_settings: {
        stability: 0.5,
        similarity_boost: 0.75,
      },
    }),
  }
);

if (!upstream.ok || !upstream.body) {
  const detail = await upstream.text().catch(() => "");

  if (
    upstream.status === 402 ||
    detail.includes("quota_exceeded") ||
    detail.includes("quota")
  ) {
    console.log("Eleven quota hết -> fallback browser/OpenAI");
    
    // fallback ở đây
  }
}
return new Response(upstream.body, {
  status: 200,
  headers: {
    ...corsHeaders,
    "Content-Type": "audio/mpeg",
    "Cache-Control": "no-store",
  },
});
  } catch (err) {
    return new Response(
      JSON.stringify({
        error: err instanceof Error ? err.message : "Unexpected error",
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