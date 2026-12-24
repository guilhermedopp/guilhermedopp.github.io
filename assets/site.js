(function(){
  var S=window.SERIE,$=function(i){return document.getElementById(i)},g=$('grade'),out=$('leitura');
  var b=$('abrir'),im=$('caixa');
  if(b)b.addEventListener('click',function(){
    var dentro=b.getAttribute('aria-pressed')!=='true',o=im.dataset.outra||im.src.replace('alerta-calor','alerta-dentro');
    im.dataset.outra=im.src;im.src=o;b.setAttribute('aria-pressed',dentro);
    b.textContent=dentro?'Ver por fora':'Ver por dentro';
    im.alt=dentro?'Interior da caixa em 3D, com suportes para a placa e os parafusos':'Modelo 3D da caixa do alerta de calor, com luz circular, alto-falante e entradas de ar';
  });
  if(!S||!g)return;
  var DIA=864e5,ini=Date.UTC(2015,0,1),cel=[],at=0,COL=0;
  var cores=['#1C5A73','#23798A','#36A39B','#6FD0B8','#C9F5E3'],tam=[.3,.45,.62,.8,.98];
  function txt(t,ano){return new Date(t).toLocaleDateString('pt-BR',{day:'numeric',month:'long',year:ano?'numeric':undefined,timeZone:'UTC'})}
  function monta(){
    var c=innerWidth<700?26:52;if(c===COL)return;COL=c;
    g.innerHTML='';$('anos').innerHTML='';$('meses').innerHTML='';cel=[];at=0;g.style.setProperty('--col',COL);
    var passo=364/COL;
    for(var a=2015;a<=2025;a++){
      var y=document.createElement('span');y.textContent=a;$('anos').appendChild(y);
      for(var s=0;s<COL;s++){
        // o ultimo periodo leva os dias que sobram do ano
        var t0=Date.UTC(a,0,1)+s*passo*DIA,t1=s===COL-1?Date.UTC(a,11,31):t0+(passo-1)*DIA,n=0,d=0;
        for(var t=t0;t<=t1;t+=DIA){n+=parseInt(S.resp[Math.round((t-ini)/DIA)],16);d++}
        var m=n/d,k=m<2?0:m<3?1:m<4.5?2:m<6?3:4,e=document.createElement('i');
        e.style.cssText='--c:'+cores[k]+';--r:'+tam[k]+';--i:'+Math.round(s*52/COL);
        g.appendChild(e);cel.push({e:e,t0:t0,t1:t1,n:n,m:m});
      }
    }
    ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'].forEach(function(m){
      var x=document.createElement('span');x.textContent=COL===26?m[0].toUpperCase():m;$('meses').appendChild(x)});
    $('unidade').textContent=COL===26?'Cada ponto é um período de 14 dias':'Cada ponto é uma semana';
    sel(cel.reduce(function(b,c,i){return c.m>cel[b].m?i:b},0));
  }
  function sel(i){
    cel[at].e.classList.remove('sel');at=i;var c=cel[i];c.e.classList.add('sel');
    out.textContent=txt(c.t0)+' a '+txt(c.t1,true)+': '+c.n+(c.n===1?' internação':' internações');
  }
  function alt(){monta();$('anos').style.height=g.offsetHeight+'px'}
  alt();addEventListener('resize',alt);
  function toque(ev){var i=[].indexOf.call(g.children,document.elementFromPoint(ev.clientX,ev.clientY));if(i>=0&&i!==at)sel(i)}
  g.addEventListener('pointermove',toque);g.addEventListener('pointerdown',toque);
  g.addEventListener('keydown',function(ev){
    var p={ArrowLeft:-1,ArrowRight:1,ArrowUp:-COL,ArrowDown:COL}[ev.key];
    if(!p)return;ev.preventDefault();var i=at+p;if(i>=0&&i<cel.length)sel(i)});
})();
