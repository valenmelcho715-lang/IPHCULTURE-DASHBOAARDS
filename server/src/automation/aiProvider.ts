const cleanBase=(value:string)=>value.replace(/\/+$/,'');

export function aiProvider(){
  const openRouterKey=process.env.OPENROUTER_API_KEY?.trim();
  const openAiKey=process.env.OPENAI_API_KEY?.trim();
  const openRouter=!!openRouterKey;
  const key=openRouterKey||openAiKey||'';
  const base=cleanBase(openRouter
    ?(process.env.OPENROUTER_BASE_URL||'https://openrouter.ai/api/v1')
    :(process.env.OPENAI_BASE_URL||'https://api.openai.com/v1'));
  let model=(process.env.AI_MODEL||process.env.OPENROUTER_MODEL||process.env.OPENAI_MODEL||(openRouter?'openai/gpt-4.1-mini':'gpt-4.1-mini')).trim();
  if(openRouter&&!model.includes('/'))model=`openai/${model}`;
  return {key,model,responsesUrl:`${base}/responses`,name:openRouter?'openrouter':'openai'} as const;
}
