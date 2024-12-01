import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { prompt, apiKey, context } = await req.json();
    
    if (!apiKey) {
      throw new Error('API key is required');
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // Fetch relevant lore based on context
    const { data: loreData } = await supabase
      .from('game_lore')
      .select('*')
      .limit(5);

    // Fetch system prompts
    const { data: systemPrompts } = await supabase
      .from('ai_system_prompts')
      .select('*')
      .eq('is_active', true);

    // Combine system prompts and lore into context
    const fullContext = `
      ${systemPrompts?.map(p => p.content).join('\n')}
      
      Game Lore Context:
      ${loreData?.map(l => `${l.title}: ${l.content}`).join('\n')}
      
      Current Context:
      ${context || ''}
    `;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `${fullContext}\n\nUser Input: ${prompt}`
            }]
          }]
        })
      }
    );

    const data = await response.json();
    
    // Store the conversation in history
    await supabase
      .from('conversation_history')
      .insert([
        {
          message: prompt,
          role: 'user',
          context: { lore: loreData?.map(l => l.id) },
          session_id: context?.sessionId || crypto.randomUUID()
        },
        {
          message: data.candidates[0].content.parts[0].text,
          role: 'assistant',
          context: { lore: loreData?.map(l => l.id) },
          session_id: context?.sessionId || crypto.randomUUID()
        }
      ]);

    return new Response(
      JSON.stringify(data),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});