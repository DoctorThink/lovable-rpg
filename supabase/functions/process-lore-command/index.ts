import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { topic, existingLore } = await req.json();
    const openAIApiKey = Deno.env.get('OPENAI_API_KEY');

    if (!topic) {
      return new Response(
        JSON.stringify({
          availableTopics: [
            'crystal (The Crystal Crown)',
            'shattering (The Great Shattering)',
            'magic (Magic System)',
            'factions (World Factions)'
          ]
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openAIApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are a loremaster who enhances existing lore with rich details while maintaining consistency.'
          },
          {
            role: 'user',
            content: `Enhance this lore about ${topic}: ${existingLore}`
          }
        ],
      }),
    });

    const data = await response.json();
    const enhancedLore = data.choices[0].message.content;

    return new Response(
      JSON.stringify({ enhancedLore }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});