// Uso offline e aviso de instalação no iPhone
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
navigator.storage?.persist?.().catch(()=>{});
{const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,app=navigator.standalone||matchMedia('(display-mode:standalone)').matches;
 if(ios&&!app){const d=document.createElement('div');d.id='instalar';d.innerHTML='<b>Instale antes de começar</b><button class="lk">Fechar</button><span class="sm" style="grid-column:1/-1">No Safari, toque em Compartilhar e em “Adicionar à Tela de Início”. O app instalado guarda os treinos separado do Safari.</span>';d.querySelector('button').onclick=()=>d.remove();document.querySelector('.topo').after(d)}}
