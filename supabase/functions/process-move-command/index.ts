import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import * as tf from 'https://cdn.jsdelivr.net/npm/@tensorflow/tfjs/dist/tf.min.js';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { currentLocation, targetLocation, availableConnections } = await req.json();

    // Load pre-trained model for path finding
    const model = await tf.loadLayersModel('path_finding_model.json');

    // Process movement request using TensorFlow.js
    const inputTensor = tf.tensor2d([[
      availableConnections.indexOf(targetLocation),
      availableConnections.length
    ]]);
    
    const prediction = model.predict(inputTensor);
    const canMove = prediction.dataSync()[0] > 0.5;

    return new Response(
      JSON.stringify({
        canMove,
        reason: canMove ? null : "That path is not accessible from your current location."
      }),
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