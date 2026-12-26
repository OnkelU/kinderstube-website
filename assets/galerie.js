// Fotos gross anzeigen, mit Wischen, Pfeiltasten und Weiter/Zurueck
(function(){
  var l=[].slice.call(document.querySelectorAll('a.foto'));
  if(!l.length||!window.HTMLDialogElement)return;
  var d=document.createElement('dialog'),n=0,x0=null;
  d.className='box';d.setAttribute('aria-label','Foto');
  d.innerHTML='<img alt=""><p></p><div><button type="button">Zurück</button><button type="button">Schließen</button><button type="button">Weiter</button></div>';
  document.body.appendChild(d);
  var b=d.querySelectorAll('button');
  function z(i){n=(i+l.length)%l.length;var t=l[n].getAttribute('data-text');d.querySelector('img').src=l[n].href;d.querySelector('img').alt=t;d.querySelector('p').textContent=t+' ('+(n+1)+' von '+l.length+')'}
  l.forEach(function(a,i){a.addEventListener('click',function(e){e.preventDefault();z(i);d.showModal()})});
  b[0].onclick=function(){z(n-1)};b[1].onclick=function(){d.close()};b[2].onclick=function(){z(n+1)};
  d.addEventListener('click',function(e){if(e.target===d)d.close()});
  d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')z(n-1);if(e.key==='ArrowRight')z(n+1)});
  d.addEventListener('touchstart',function(e){x0=e.changedTouches[0].clientX},{passive:true});
  d.addEventListener('touchend',function(e){var w=e.changedTouches[0].clientX-x0;if(Math.abs(w)>50)z(n+(w<0?1:-1))});
})();
