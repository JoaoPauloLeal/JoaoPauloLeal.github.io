const projetos = [
  {slug:"eventos-folha",pergunta:"O mesmo crédito chegar duas vezes?",texto:"Um reenvio após uma falha de conexão pode gerar dois créditos. Uso uma chave única para reconhecer o evento e uma transação para registrar o lançamento uma vez, mesmo se a fila entregar novamente.",pilha:["Java 21","Spring Boot","RabbitMQ","PostgreSQL","Angular"],acao:"Enviar crédito",linhas:[["Chave","lote-001"],["Valor","R$ 125,90"],["Lançamentos","0"]]},
  {slug:"motor-de-conciliacao",pergunta:"O saldo bater e os registros não?",texto:"Dois erros podem se anular no total. Comparo os registros por chave, calculo valores em centavos e separo linhas duplicadas antes de gravar o histórico de alterações.",pilha:["Python","SQL","Parquet","S3"],acao:"Comparar por chave",linhas:[["F-102","R$ 430 → R$ 403"],["F-106","R$ 0 → R$ 27"],["Saldo","R$ 0"]]},
  {slug:"dev-tools-extension",pergunta:"A resposta da API mudar?",texto:"Na extensão, comparo JSON pelo caminho de cada campo. Também valido arquivos CSV e formato SQL. Os dados ficam na memória da aba, sem exigir acesso aos sites que você visita.",pilha:["React","TypeScript","Manifest V3"],acao:"Comparar JSON",linhas:[["Original",'{"id":42,"total":12590}'],["Revisado",'{"id":42,"total":12600}']]}
];
const sel=s=>document.querySelector(s);
let indice=0,vezes=0;
const botoes=[...document.querySelectorAll(".tabs button")];
function exibir(i) {
  indice=i;vezes=0;
  botoes.forEach((b,n)=>b.setAttribute("aria-pressed",String(n===i)));
  const p=projetos[i];
  sel("#question").textContent=p.pergunta;sel("#answer").textContent=p.texto;
  sel("#source").href="https://github.com/JoaoPauloLeal/"+p.slug;sel("#ci").href=sel("#source").href+"/actions";
  sel(".tags").replaceChildren(...p.pilha.map(s=>{const el=document.createElement("span");el.textContent=s;return el;}));
  sel("#rows").replaceChildren(...p.linhas.map(([rotulo,valor])=>{
    const el=document.createElement("div"),b=document.createElement("b");b.textContent=valor;el.append(rotulo,b);return el;
  }));
  sel("#run").textContent=p.acao;
  sel("#out").textContent=["O crédito ainda não foi enviado.","O total é igual. Há diferenças por registro?","Os dois documentos representam o mesmo valor?"][i];
}
botoes.forEach((b,i)=>b.onclick=()=>exibir(i));
sel("#reset").onclick=()=>exibir(indice);
sel("#run").onclick=()=>{
  vezes++;
  if(indice===0){
    sel("#rows").lastChild.lastChild.textContent="1";
    sel("#run").textContent="Reenviar crédito";
    sel("#out").textContent=vezes===1?"202 · Crédito aceito. Reenvie para testar a mesma chave.":"200 · Chave já recebida. O total continua em R$ 125,90.";
  } else if(indice===1){
    sel("#out").textContent="F-102 tem R$ 27 a menos. F-106 tem R$ 27 a mais. A soma esconde as duas diferenças.";
  } else {
    const [a,b]=projetos[2].linhas.map(l=>JSON.parse(l[1]));
    sel("#out").textContent=Object.keys(a).filter(k=>a[k]!==b[k]).map(k=>"Campo "+k+" alterado de "+a[k]+" para "+b[k]+".").join(" ");
  }
};
exibir(0);
