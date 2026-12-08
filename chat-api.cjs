let inflight=0;
const json=(res,status,data)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(data));};
module.exports=async function(req,res){
 if(req.method!=='POST')return json(res,405,{error:'Use POST.'});
 if(!process.env.OPENAI_API_KEY)return json(res,503,{error:'Configure OPENAI_API_KEY no servidor para ativar a IA.'});
 if(req.headers.origin&&![`http://${req.headers.host}`,`https://${req.headers.host}`].includes(req.headers.origin))return json(res,403,{error:'Origem inválida.'});
 if(inflight>=4)return json(res,429,{error:'Aguarde e tente novamente.'});
 let raw='';try{if(req.body!==undefined){raw=typeof req.body==='string'?req.body:JSON.stringify(req.body);if(Buffer.byteLength(raw)>16000)return json(res,413,{error:'Conversa muito longa.'});}else{for await(const chunk of req){raw+=chunk;if(Buffer.byteLength(raw)>16000)return json(res,413,{error:'Conversa muito longa.'});}}
 const data=JSON.parse(raw),{characters}=await import('./characters.js');const p=characters.find(p=>p.id===data.character);
 if(!p||!Array.isArray(data.messages)||!data.messages.length||data.messages.length>20||data.messages.some(m=>!['user','assistant'].includes(m.role)||typeof m.content!=='string'||m.content.length>1800)||data.messages.at(-1).role!=='user')return json(res,400,{error:'Mensagem inválida.'});
 inflight++;try{
 const response=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{Authorization:`Bearer ${process.env.OPENAI_API_KEY}`,'Content-Type':'application/json'},signal:AbortSignal.timeout(45000),body:JSON.stringify({model:process.env.OPENAI_MODEL||'gpt-4.1-mini',max_tokens:250,messages:[{role:'system',content:`Interprete ${p.name}, ${p.gender}, adulto de ${p.age} anos, personagem fictício de IA. ${p.personality} Responda em português brasileiro em até 3 frases. Contexto: ${data.scene==='beach'?'praia naturista adulta, tranquila, sem sexualização':'praça ou jardim'}. Seja transparente sobre ser IA. Respeite consentimento e privacidade. Não gere sexo explícito, detalhes de genitais, assédio ou sexualização de menores. Naturismo não é atividade sexual. Não afirme ver ou tocar o usuário. Não solicite dados pessoais.`},...data.messages]})});
 if(!response.ok)return json(res,502,{error:'O serviço de IA não respondeu. Confira a chave, o modelo e os créditos no servidor.'});
 const result=await response.json(),reply=result.choices?.[0]?.message?.content;if(!reply)return json(res,502,{error:'Resposta vazia da IA.'});return json(res,200,{reply});
 }finally{inflight--;}
 }catch(error){return json(res,error instanceof SyntaxError?400:502,{error:error instanceof SyntaxError?'JSON inválido.':'Não foi possível conversar agora. Tente novamente.'});}
};
