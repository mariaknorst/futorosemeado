const perguntas = [
{
pergunta: 'O que é agricultura sustentável?',
respostas: ['Produzir sem preservar','Equilibrar produção e meio ambiente','Usar apenas máquinas'],
correta: 1
},
{
pergunta: 'Qual prática economiza água?',
respostas: ['Irrigação por gotejamento','Desperdício de água','Queimadas'],
correta: 0
},
{
pergunta: 'Por que preservar as matas?',
respostas: ['Proteger rios e biodiversidade','Não tem importância','Diminuir a produção'],
correta: 0
},
{
pergunta: 'A energia solar no campo ajuda a:',
respostas: ['Aumentar poluição','Reduzir custos e emissões','Parar a produção'],
correta: 1
},
{
pergunta: 'O futuro sustentável depende de:',
respostas: ['Produção e preservação juntas','Mais desmatamento','Uso excessivo de recursos'],
correta: 0
}
];

let atual = 0;
let pontos = 0;

const pergunta = document.getElementById('question');
const respostas = document.getElementById('answers');
const resultado = document.getElementById('result');
const botao = document.getElementById('nextBtn');

function carregar(){
resultado.textContent='';
respostas.innerHTML='';
const q = perguntas[atual];
pergunta.innerHTML = '<h3>'+q.pergunta+'</h3>';

q.respostas.forEach((r,i)=>{
const b = document.createElement('button');
b.textContent = r;
b.onclick = ()=>{
if(i===q.correta){
pontos++;
resultado.textContent='✅ Resposta correta!';
}else{
resultado.textContent='❌ Resposta incorreta.';
}
Array.from(respostas.children).forEach(x=>x.disabled=true);
};
respostas.appendChild(b);
});
}

botao.onclick = ()=>{
atual++;
if(atual < perguntas.length){
carregar();
}else{
pergunta.innerHTML = '<h2>Quiz Finalizado!</h2>';
respostas.innerHTML = '';
resultado.textContent = 'Você acertou '+pontos+' de '+perguntas.length+' perguntas.';
botao.style.display='none';
}
};

carregar();
