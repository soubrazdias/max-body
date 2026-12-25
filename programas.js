// Programas do livro. Cada item: e exercicio | sets series | rest descanso em s (null = o livro nao define) | opt opcional | ss emenda no proximo
const ser=(n,r,o={})=>Array.from({length:n},()=>({r:String(r),min:parseInt(r),...o}));
const lados=(n,r,o={})=>Array.from({length:n},()=>['E','D']).flat().map(s=>({r:String(r),min:parseInt(r),side:s,...o}));
const seg=(s,o={})=>({r:s+' s',sec:s,min:s,...o});
const FASE1=[[70,8,1,60,10,2,55],[75,8,1,65,10,2,60],[80,8,1,70,10,2,65],[85,8,1,75,10,2,70],[93,5,1,83,8,2,73],[98,5,1,88,8,2,78],[103,5,1,93,8,2,83],[108,5,1,98,8,2,88],[113,3,1,103,5,2,93],[118,3,1,108,5,2,98],[123,2,1,113,5,2,103],[130,1,1]];
const FASE2=[[60,50,3,10],[65,55,3,10],[80,70,2,6],[85,75,2,6],[95,80,2,4],[100,85,1,4]];
const FASE3=[[108,5,4,93,5,2,88],[113,5,3,98,5,2,93],[118,5,2,103,5,2,98],[123,5,1,108,5,2,103],[128,3,4,113,3,2,108],[133,3,3,118,3,2,113],[138,2,2,123,2,2,118],[143,2,1,128,2,2,123],[150,1,1]];
const pegadas=w=>[{e:'sup_comp',sets:ser(w[2],w[1],{pct:w[0]}),rest:null},...(w[3]?[{e:'sup_aberto',sets:ser(w[5],w[4],{pct:w[3]}),rest:null},{e:'sup_fechado',sets:ser(w[5],w[4],{pct:w[6]}),rest:null}]:[])];
const PROG=[
{id:'occam',n:'Protocolo de Occam',cap:C.oc1+' e II',meta:'Ganhar massa muscular',fig:'puxada',freq:'A e B alternados, com 2 ou mais dias de descanso',dur:'Menos de 30 min por semana',regra:'carga',
 res:'Dois exercícios por treino, uma única série de cada até a falha, em ritmo 5/5. Quanto mais forte você fica, mais descansa.',
 opts:[{k:'eq',n:'Equipamento',v:[['maq','Aparelhos'],['livre','Pesos livres']]},{k:'opt',n:'Exercícios opcionais',v:[['nao','Só o essencial'],['sim','Incluir']]}],
 notas:['Antes de começar, passe pelo menos 7 dias sem treino de força.','Descanse 3 minutos exatos entre os exercícios.','Não acrescente exercícios.','O livro atribui a maioria dos fracassos a comer pouco para sustentar o crescimento.'],
 seq:(n,c)=>{const A=n%2===0,L=c.eq==='livre',o=c.opt==='sim';return A?{key:'A',nome:'Treino A',itens:[{e:L?'remada_yates':'puxada',sets:ser(1,'7+'),rest:180,falha:1},{e:L?'desenv_barra':'desenv_maq',sets:ser(1,'7+'),rest:180,falha:1},...(o?[{e:'miotatico',sets:ser(1,'10'),rest:60,opt:1},{e:'vomito',sets:ser(1,'10'),rest:0,opt:1}]:[])]}
  :{key:'B',nome:'Treino B',itens:[{e:'supino',sets:ser(1,'7+'),rest:180,falha:1},{e:L?'agacho':'leg',sets:ser(1,'10+'),rest:180,falha:1},...(o?[{e:'swing',sets:ser(1,'50'),rest:60,opt:1}]:[]),{e:'bike',sets:[seg(180)],rest:0}]}}},
{id:'minimo',n:'Treino minimalista de 3 dias',cap:C.bum,meta:'Definir com pouco volume',fig:'swing',freq:'Segunda, quarta e sexta',dur:'Cerca de 20 min por treino',days:[1,3,5],
 res:'A rotina que o autor usou em 2005: balanço e abdominal na segunda e na sexta, força de tronco na quarta.',
 notas:['Se não completar as 75 repetições, divida em séries com 60 segundos de intervalo.','O autor às vezes acrescentava 1 a 3 dias de descanso entre os treinos, sem diferença no resultado.','Referência do autor: kettlebell de 24 kg.'],
 seq:n=>{const d=n%3,sem=Math.floor(n/3);return d===1?{key:'2',nome:'Força de tronco',itens:[{e:'supino45',sets:lados(3,5),rest:120,alt:1},{e:'remada_yates',sets:ser(3,5),rest:120,alt:1,T:[2,1,2,0]},{e:'rosca_inv',sets:ser(2,6),rest:180,T:[2,0,2,0]}]}
  :{key:d?'3':'1',nome:d?'Balanço e abdômen, dia 3':'Balanço e abdômen, dia 1',itens:[{e:'swing',sets:ser(1,'75+'),rest:60},{e:'miotatico',sets:ser(1,d?'12-15':'10-15'),rest:60},...(d&&sem%2?[{e:'swing1',sets:lados(1,'25+'),rest:0}]:[])]}}},
{id:'cinco',n:'Kettlebell em 5 minutos',cap:C.bum,meta:'Perder gordura com o mínimo',fig:'ponte',freq:'Segunda, quarta e sexta',dur:'5 min por treino',days:[1,3,5],
 res:'A sequência de Fleur: três exercícios, uma série de cada, antes do café da manhã.',
 notas:['Escolha um peso de 10 kg ou mais que permita 20 repetições perfeitas, mas não mais que 30, e vá aumentando até 50.','No livro, o teste durou 4 semanas e veio junto com mudanças no café da manhã.'],
 seq:()=>({key:'1',nome:'Sequência de 5 minutos',itens:[{e:'ponte',sets:ser(1,20),rest:0},{e:'perdigueiro',sets:lados(1,15),rest:0},{e:'swing',sets:ser(1,50),rest:0}]})},
{id:'abd',n:'Abdominais em 6 minutos',cap:C.abd,meta:'Definir o abdômen',fig:'miotatico',freq:'Segunda e sexta',dur:'6 min por treino',days:[1,5],
 res:'Só dois exercícios: um com amplitude total do reto abdominal e outro para o transverso, o músculo que segura a barriga.',
 opts:[{k:'opt',n:'Pontes e alongamento',v:[['nao','Só os dois'],['sim','Incluir']]}],
 notas:['O autor fazia depois dos balanços com kettlebell.','Segundo o livro, a barriga só aparece com gordura corporal abaixo de 12%, o que depende da dieta.'],
 seq:(n,c)=>({key:'1',nome:'Abdômen',itens:[{e:'miotatico',sets:ser(1,10),rest:60},{e:'vomito',sets:ser(1,10),rest:60},...(c.opt==='sim'?[{e:'prancha',sets:[seg(30)],rest:0,opt:1},{e:'prancha_lat',sets:[seg(30,{side:'E'}),seg(30,{side:'D'})],rest:0,opt:1},{e:'flexor',sets:[seg(30,{side:'E'}),seg(30,{side:'D'})],rest:0,opt:1}]:[])]})},
{id:'neo',n:'Treino A/B do Neozelandês',cap:C.bum,meta:'Glúteos, quadril e força geral',fig:'agacho_dev',freq:'A na segunda, B na sexta',dur:'2 a 4 circuitos',days:[1,5],
 res:'Dois circuitos completos com foco na cadeia posterior. O autor considera 2 voltas suficientes para 80 a 90% do benefício.',
 opts:[{k:'voltas',n:'Voltas no circuito',v:[['2','2'],['3','3'],['4','4']]}],
 notas:['Use um peso com que você faria no máximo 13 repetições e pare em 10.','O livro só dá o nome desses exercícios e remete às fotos do site do autor. As ilustrações marcadas como interpretação são minha leitura do nome.','Se começar a adiar o treino, volte ao balanço duas vezes por semana.'],
 seq:(n,c)=>{const v=+(c.voltas||2);return n%2===0?{key:'A',nome:'Treino A',circ:1,itens:[{e:'ponte',sets:ser(1,20),rest:0,pre:1},{e:'agacho_dev',sets:ser(v,10),rest:null},{e:'remada_uni',sets:lados(v,10),rest:null},{e:'passada',sets:ser(v,10),rest:null},{e:'flexao',sets:ser(v,10),rest:null},{e:'swing',sets:ser(v,'20-25'),rest:null}]}
  :{key:'B',nome:'Treino B',circ:1,itens:[{e:'ponte',sets:ser(1,20),rest:0,pre:1},{e:'remada_apoio',sets:lados(v,'10-12'),rest:null},{e:'barra_neg',sets:ser(v,10),rest:null},{e:'bola_uni',sets:lados(v,'6-12'),rest:null},{e:'prancha',sets:Array.from({length:v},()=>seg(30)),rest:null},{e:'prancha_lat',sets:Array.from({length:v},()=>[seg(30,{side:'E'}),seg(30,{side:'D'})]).flat(),rest:null},{e:'ext_bola',sets:ser(v,'15-25'),rest:null}]}}},
{id:'nerd',n:'De nerd a monstro',cap:C.nerd,meta:'Massa com corpo inteiro',fig:'pullover',freq:'2 treinos por semana',dur:'30 min por treino, 28 dias',days:[1,4],regra:'carga',
 res:'Corpo inteiro duas vezes por semana, uma série até a falha por exercício, com 80 a 120 segundos de tensão em ritmo 5/5.',
 opts:[{k:'desc',n:'Descanso entre exercícios',v:[['180','3 min'],['30','30 s']]}],
 notas:['80 a 120 segundos em ritmo 5/5 equivalem a 8 a 12 repetições.','O descanso de 30 segundos é a adaptação que o livro sugere às mulheres que querem perder gordura.','O livro não fixa os dias: segunda e quinta é sugestão do aplicativo.','Para a maioria dos iniciantes, o próprio autor recomenda o Protocolo de Occam.'],
 seq:(n,c)=>{const d=+(c.desc||180),x=(e,o={})=>({e,sets:ser(1,'8-12'),rest:d,falha:1,...o});return{key:'1',nome:'Corpo inteiro',itens:[x('pullover',{rest:0,ss:1}),x('remada_yates'),x('leg'),x('voador',{rest:0,ss:1}),x('paralela'),x('flex_perna'),x('rosca_inv'),x('panturrilha'),x('pescoco',{falha:0}),x('abd_maq',{rest:0})]}}},
{id:'tres',n:'Divisão em três séries',cap:C.oc2,meta:'Quando o ganho desacelerar',fig:'paralela',freq:'Descanso cresce de 1 para 3 dias',dur:'Extensão, flexão e pernas',regra:'carga',
 res:'Para quem já reduziu o Occam a uma sessão por semana e parou de ganhar peso: empurrar, puxar e pernas em dias separados.',
 opts:[{k:'vol',n:'Volume',v:[['2','2 por treino'],['tudo','Lista completa']]}],
 notas:['Descanso: 1 dia nas duas primeiras semanas, 2 dias nas três seguintes e 3 dias depois.','O autor avalia que os dois primeiros exercícios de cada lista já dão pelo menos 80% do ganho.','No leg press, busque 120 segundos ou mais antes da falha.'],
 seq:(n,c)=>{const l=[['Extensão',['supino','paralela','desenv_maq']],['Flexão',['pullover','remada_yates','puxada','encolhimento']],['Pernas',['leg','adutora','flex_perna','ext_perna','pant_sent']]][n%3],e=c.vol==='tudo'?l[1]:l[1].slice(0,2);return{key:l[0],nome:l[0],itens:e.map(e=>({e,sets:ser(1,e==='leg'?'12+':'7+'),rest:180,falha:1}))}}},
{id:'pre',n:'Pré-habilitação',cap:C.pre,meta:'Prevenir lesões e corrigir assimetrias',fig:'corte',freq:'Semana 1: terça, quinta e sábado. Depois, segunda e sexta',dur:'30 a 60 min por treino',
 res:'Aprenda os movimentos, teste os dois lados e corrija o mais fraco com 5 séries contra 2 do lado forte.',
 notas:['Diferença acima de 10% entre os lados é desequilíbrio.','A série acaba quando a postura quebra, não quando o músculo falha.','Refaça o teste a cada 4 a 6 semanas.','Entre as repetições, solte o peso e recomponha a postura.'],
 seq:(n,c,S)=>{const t=()=>({key:'teste',nome:'Teste dos dois lados',itens:[{e:'corte',sets:lados(1,'6-12'),rest:60},{e:'levanta',sets:lados(1,'6-12'),rest:60},{e:'turco',sets:lados(2,5),rest:60},{e:'lt2b1p',sets:lados(1,5),rest:60},{e:'ltc1b1p',sets:lados(1,5),rest:60},{e:'agacho_total',sets:ser(1,10),rest:0}]});
  if(n===0)return{key:'coord',nome:'Coordenação, com pouco ou nenhum peso',itens:[{e:'turco',sets:lados(2,'3-5'),rest:60},{e:'lt2b1p',sets:lados(3,'3-5'),rest:60},{e:'ltc1b1p',sets:lados(3,'3-5'),rest:60}]};
  if(n<3||(n>12&&(n-13)%10===9))return t();
  if(n<13){const fx=e=>{const f=(S.weak||{})[e]||'E',g=f==='E'?'D':'E';return{e,fraco:f,rest:60,sets:[g,f,g,f,f,f,f].map(s=>({r:'3-5',min:3,side:s,weak:s===f}))}};return{key:'corrige',nome:'Correção do lado fraco',itens:[fx(S.cl||'corte'),...(S.ag10===false?[fx('corte2')]:[]),fx('turco'),fx('ltc1b1p')]}}
  return{key:'mantem',nome:'Manutenção e reforço',itens:['turco','corte2','lt2b1p','corte','ltc1b1p'].map(e=>({e,sets:lados(2,'3-5'),rest:60}))}}},
{id:'super',n:'Super-humano sem esforço',cap:C.sup,meta:'Força máxima sem ganhar peso',fig:'terra',freq:'Segunda, quarta e sexta',dur:'Menos de 60 min, menos de 5 de esforço',days:[1,3,5],rm:['supino','terra'],
 res:'Pouquíssimas repetições pesadas, 5 minutos de descanso e nunca até a falha. É o treino de força de Barry Ross.',
 opts:[{k:'emp',n:'Exercício de empurrar',v:[['sup','Supino'],['flex','Flexão']]}],
 notas:['Cada série dura menos de 15 segundos.','Termine se sentindo mais forte do que quando começou.','Se não se recuperar, faça o levantamento-terra só na segunda e na sexta.','A contagem dos 5 minutos começa depois dos saltos.'],
 seq:(n,c)=>({key:'1',nome:'Força máxima',itens:[{e:'por_cima',sets:ser(1,'6-7'),rest:0},c.emp==='flex'?{e:'flexao',sets:ser(1,'10-12'),rest:300}:{e:'sup_comp',sets:[{r:'2-3',min:2,pct:95},{r:'5',min:5,pct:85}],rest:300,rm:'supino'},{e:'terra',sets:[{r:'2-3',min:2,pct:95},{r:'5',min:5,pct:85}],rest:60,rm:'terra',alt:1},{e:'salto',sets:ser(2,'5-7'),rest:300,alt:1},{e:'tortura',sets:ser(n<3?3:n<6?4:5,3),rest:30}]})},
{id:'supino27',n:'Supino em 27 semanas',cap:C.ele,meta:'Aumentar o supino em até 50%',fig:'sup_comp',freq:'1 vez por semana',dur:'12 + 6 + 9 semanas',days:[1],rm:['supino'],total:27,
 res:'O plano de Marty Gallagher: três pegadas, uma pausa de seis semanas com halteres e o ataque final. Toda carga sai do seu máximo atual.',
 notas:['Feito para quem já treina há anos e domina o supino.','Exige ganhar peso: cerca de 0,5 kg por semana para quem pesa menos de 91 kg, segundo o livro.','Não falte a nenhuma sessão. Nunca levante pesos livres sozinho.','O livro não define o descanso entre as séries.'],
 seq:n=>{const w=Math.min(n,26);if(w<12)return{key:'F1',nome:`Fase 1, semana ${w+1} de 12`,itens:pegadas(FASE1[w])};if(w<18){const f=FASE2[w-12];return{key:'F2',nome:`Fase 2, semana ${w-11} de 6`,itens:[{e:'sup_pausa',sets:ser(f[2],f[3],{pct:f[0]/2}),rest:null},{e:'sup_inc',sets:ser(f[2],f[3],{pct:f[1]/2}),rest:null}]}}return{key:'F3',nome:`Fase 3, semana ${w-17} de 9`,itens:pegadas(FASE3[w-18])}}}
];
