/* GeoYoga · gestor de cookies (art. 22.2 LSSI + Guía AEPD). Analítica solo tras aceptar. */
(function(){
  var GA='G-NXESNMWK5C',KEY='geoyoga_cookies',MAX=730*864e5; // consentimiento: máx. 24 meses
  function get(){try{var v=JSON.parse(localStorage.getItem(KEY));if(v&&Date.now()-v.t<MAX)return v.c}catch(e){}return null}
  function set(c){try{localStorage.setItem(KEY,JSON.stringify({c:c,t:Date.now()}))}catch(e){}}
  function loadGA(){
    if(window.__gaOn)return;window.__gaOn=1;
    window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
    gtag('js',new Date());gtag('config',GA,{anonymize_ip:true});
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA;document.head.appendChild(s);
  }
  function clearGA(){
    var host=location.hostname,parts=host.split('.');
    document.cookie.split(';').forEach(function(c){
      var n=c.split('=')[0].trim();
      if(n==='_ga'||n.indexOf('_ga_')===0||n.indexOf('_gid')===0){
        document.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
        document.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain='+host;
        document.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=.'+parts.slice(-2).join('.');
      }
    });
    window['ga-disable-'+GA]=true;
  }
  var css=document.createElement('style');
  css.textContent='#ck{position:fixed;left:1rem;right:1rem;bottom:1rem;z-index:1000;max-width:720px;margin:0 auto;background:#FAF7F2;border:1px solid #B5C4A8;box-shadow:0 10px 30px rgba(44,48,40,.18);padding:1.2rem 1.4rem;font-family:Inter,sans-serif;font-size:.8rem;line-height:1.7;color:#2C3028;display:none}'
  +'#ck p{margin-bottom:.9rem}#ck a{color:#7A8C6E}'
  +'#ck .ck-b{display:flex;gap:.7rem;flex-wrap:wrap}'
  +'#ck button{flex:1;min-width:130px;padding:.7rem 1rem;border:1.5px solid #7A8C6E;background:transparent;color:#7A8C6E;font:500 .72rem Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;transition:all .25s}'
  +'#ck button:hover{background:#7A8C6E;color:#fff}';
  document.head.appendChild(css);
  var b=document.createElement('div');b.id='ck';b.setAttribute('role','dialog');b.setAttribute('aria-label','Cookies');
  b.innerHTML='<p><span data-lang="es">Usamos cookies de analítica (Google Analytics) <strong>solo si las aceptas</strong>, para entender cómo se usa la web. Puedes aceptarlas o rechazarlas con la misma facilidad y cambiar tu decisión cuando quieras. <a href="legal.html#cookies">Más información</a>.</span><span data-lang="fr" class="il">Nous utilisons des cookies d\'analyse (Google Analytics) <strong>uniquement si tu les acceptes</strong>, pour comprendre l\'usage du site. Tu peux les accepter ou les refuser aussi facilement et changer d\'avis à tout moment. <a href="legal.html#cookies">Plus d\'informations</a>.</span></p>'
  +'<div class="ck-b"><button type="button" id="ck-no"><span data-lang="es">Rechazar</span><span data-lang="fr" class="il">Refuser</span></button><button type="button" id="ck-yes"><span data-lang="es">Aceptar</span><span data-lang="fr" class="il">Accepter</span></button></div>';
  function show(){b.style.display='block'}
  function hide(){b.style.display='none'}
  function init(){
    document.body.appendChild(b);
    document.getElementById('ck-yes').onclick=function(){set('granted');loadGA();hide()};
    document.getElementById('ck-no').onclick=function(){set('denied');clearGA();hide()};
    var c=get();if(c==='granted')loadGA();else if(c===null)show();
  }
  window.openCookieSettings=show;
  if(document.body)init();else document.addEventListener('DOMContentLoaded',init);
})();
