(function(){
  var S=window.SERIE,g=document.getElementById('grade'),out=document.getElementById('leitura');
  if(!S||!g)return;
  var DIA=864e5,ini=Date.UTC(2015,0,1),cel=[];
  var ondas=S.ondas.map(function(o){return[Date.parse(o[0]),Date.parse(o[1])]});
  function txt(t,ano){return new Date(t).toLocaleDateString('pt-BR',{day:'numeric',month:'long',year:ano?'numeric':undefined,timeZone:'UTC'})}
  for(var a=2015;a<=2025;a++){
    var y=document.createElement('span');y.textContent=a;document.getElementById('anos').appendChild(y);
    for(var s=0;s<52;s++){
      // a última semana leva os dias que sobram do ano (8 ou 9 dias)
      var t0=Date.UTC(a,0,1)+s*7*DIA,t1=s===51?Date.UTC(a,11,31):t0+6*DIA,n=0,d=0;
      for(var t=t0;t<=t1;t+=DIA){n+=parseInt(S.resp[Math.round((t-ini)/DIA)],16);d++}
      var m=n/d,e=document.createElement('i');
      var calor=ondas.some(function(o){return o[0]<=t1&&o[1]>=t0});
      e.className='n'+(m<2?0:m<3?1:m<4.5?2:m<6?3:4)+(calor?' onda':'');
      g.appendChild(e);cel.push({e:e,t0:t0,t1:t1,n:n,calor:calor,m:m});
    }
  }
  ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'].forEach(function(m){
    var x=document.createElement('span');x.textContent=innerWidth<600?m[0].toUpperCase():m;document.getElementById('meses').appendChild(x)});
  function alt(){document.getElementById('anos').style.height=g.offsetHeight+'px'}
  alt();addEventListener('resize',alt);
  var at=0;
  function sel(i){
    cel[at].e.classList.remove('sel');at=i;var c=cel[i];c.e.classList.add('sel');
    out.textContent='De '+txt(c.t0)+' a '+txt(c.t1,true)+': '+c.n+(c.n===1?' internação':' internações')+(c.calor?', com onda de calor.':'.');
  }
  function toque(ev){var i=[].indexOf.call(g.children,document.elementFromPoint(ev.clientX,ev.clientY));if(i>=0&&i!==at)sel(i)}
  g.addEventListener('pointermove',toque);g.addEventListener('pointerdown',toque);
  g.addEventListener('keydown',function(ev){
    var p={ArrowLeft:-1,ArrowRight:1,ArrowUp:-52,ArrowDown:52}[ev.key];
    if(!p)return;ev.preventDefault();var i=at+p;if(i>=0&&i<cel.length)sel(i)});
  sel(cel.reduce(function(b,c,i){return c.m>cel[b].m?i:b},0));
})();
