import { supabase } from "@/lib/supabase";

export async function translateText(text: string) {
  const { data, error } = await supabase.functions.invoke(
    "Translate",
    {
      body: {
        text,
      },
    }
  );

  console.log("TRANSLATE RESULT:", data);
  console.log("TRANSLATE ERROR:", error);

  if (error) {
    throw error;
  }

  return data.translated;
}