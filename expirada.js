(function(){
  var css='.exp-top{padding:20px 0 4px}.exp-top h1{margin:0 0 8px}.exp-top p{color:var(--muted);margin:0 0 16px;max-width:680px;line-height:1.5}'
    +'.exp .sectionh{margin:26px 0 16px}.exp .grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}.exp-mais{margin:14px 0 0;font-weight:700}.exp-mais a{color:var(--accent)}'
    +'.exp-aviso{color:var(--muted);font-size:12.5px;margin:18px 0 0}.exp .body{min-width:0}.exp .imgwrap .disc{position:absolute;top:10px;left:10px;margin:0}'
    +'.exp-nl{display:flex;gap:20px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin:28px 0 0;padding:20px;border:1px solid var(--line);border-radius:14px;background:var(--card)}'
    +'.exp-nl>div{flex:1;min-width:240px}.exp-nl p{margin:4px 0 0;color:var(--muted);font-size:14px}.exp-nl a{color:var(--accent)}.exp-nl form{display:flex;gap:8px;flex-wrap:wrap;flex:1;min-width:260px}'
    +'.exp-nl input[type=email]{flex:1;min-width:170px;padding:11px 12px;border:1px solid var(--line);border-radius:9px;background:var(--bg);color:var(--text);font-size:15px}.exp-nl button{padding:11px 18px;border:0;border-radius:9px;background:var(--accent);color:#fff;font-weight:700;cursor:pointer}.exp-nl .nl-status{width:100%;font-size:13px}'
    +'@media(max-width:900px){.exp .grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}}@media(max-width:560px){.exp .card .imgwrap{height:140px}.exp .card .imgwrap img{max-height:100px}.exp .card .body{padding:10px}.exp .card .title{font-size:13px}.exp .new{font-size:18px}.exp .savings{font-size:11px;padding:4px 7px}.exp .card .btn{padding:9px 6px;font-size:13px}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var box=document.getElementById('expirada');if(!box)return;
  function e(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function eur(v){return Number(v).toFixed(2).replace('.',',')+'€';}
  var VAZIAS={};'para com sem pela pelo como mais este esta cada desde hasta con sin por the and with for von und fur mit pack unidades uds preto negro branco blanco azul cinza gris cor color hombre mujer homem mulher unisex novo nuevo oferta especial tempo limitado limitada profesional profissional original originales originai estandar diferente medio grande pequeno maquina conjunto presente regalo cumpleano funcion funcao casa inoxidable acero'.split(' ').forEach(function(w){VAZIAS[w]=1;});
  function palavras(s){var o={};String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z0-9]+/).forEach(function(w){if(w.length>3&&!VAZIAS[w]&&!/^\d+$/.test(w))o[w.replace(/s$/,'')]=1;});return Object.keys(o);}
  function cartao(d){
    var old=d.o>d.p,n=d.d,k=n>=60?'hot':n>=40?'med':n>=20?'fair':'low',h='/d/'+encodeURIComponent(d.id)+'.html';
    return '<div class="card"><a class="imglink" href="'+h+'"><div class="imgwrap"><span class="disc disc-'+k+'">-'+n+'%</span>'+(d.s?'<span class="store">'+e(d.s)+'</span>':'')
      +'<img loading="lazy" src="'+e(d.img)+'" alt="'+e(d.t.slice(0,80))+'"></div></a><div class="body"><a class="titlelink" href="'+h+'"><div class="title">'+e(d.t)+'</div></a>'
      +'<div class="prices"><span class="new">'+eur(d.p)+'</span>'+(old?'<span class="old"><span class="old-val">'+eur(d.o)+'</span></span>':'')+'</div>'
      +(old?'<div class="savings">Poupas '+eur(d.o-d.p)+'</div>':'')
      +'<a class="btn" href="'+e(d.u)+'" target="_blank" rel="noopener sponsored">Ver oferta →</a></div></div>';
  }
  function seccao(t,l,fim){return l.length?'<div class="sectionh">'+t+'</div><div class="grid">'+l.map(cartao).join('')+'</div>'+(fim||''):'';}
  fetch('/ativas.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){
    var cat=box.dataset.c,preco=Number(box.dataset.p)||0,alvo=palavras(box.dataset.t),freq={};
    var aqui=decodeURIComponent(location.pathname.split('/').pop().replace('.html',''));
    var l=j.deals.filter(function(d){return d.id!==aqui;});
    l.forEach(function(d){d.w=palavras(d.t);d.w.forEach(function(w){freq[w]=(freq[w]||0)+1;});});
    l.forEach(function(d,i){
      var c=d.w.filter(function(w){return alvo.indexOf(w)>=0;}),mesma=cat&&cat!=='other'&&d.c===cat;
      var pts=c.reduce(function(a,w){return a+3/Math.sqrt(freq[w]);},0);
      d.sim=mesma||c.length>=(cat&&cat!=='other'?3:2);
      d.pts=pts+(mesma?3:0)+(preco&&d.p>preco*0.5&&d.p<preco*2?1:0)-i/1000;
    });
    var sim=l.filter(function(d){return d.sim;}).sort(function(a,b){return b.pts-a.pts;}).slice(0,8),usados={};
    sim.forEach(function(d){usados[d.id]=1;});
    // as mais recentes, no máximo 2 por categoria e sem roupa íntima
    var porCat={},INT=/\b(bragas?|braguitas?|sut[ií][ãa]|balconette|sost[eé]n|soutien|sujetador|lingerie|cuecas?|tangas?|b[oó]xers?|calzoncillos?|bikini|vibrador|durex|satisfyer)/i;
    var novas=l.filter(function(d){if(usados[d.id]||INT.test(d.t))return false;porCat[d.c]=(porCat[d.c]||0)+1;return porCat[d.c]<=2;}).slice(0,8);
    var verCat=cat!=='other'&&j.cats[cat]?'<p class="exp-mais"><a href="/categoria/'+e(cat)+'/">Ver tudo em '+e(j.cats[cat])+' →</a></p>':'';
    if(!l.length){box.style.minHeight='0';return;}
    box.innerHTML=(j.parceria||'')+seccao('Promoções parecidas',sim,verCat)+seccao('Descontos novos',novas,'<p class="exp-mais"><a href="/">Ver todas as ofertas de hoje →</a></p>')
      +'<p class="exp-aviso">Publicidade: os links para as lojas são de afiliado. Podemos receber comissão, sem custo extra para ti.</p>';
  }).catch(function(){box.style.minHeight='0';});
})();
