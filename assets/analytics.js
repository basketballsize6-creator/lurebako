
(function(){
  var GA_ID = "G-C2TPN9FKFF";
  window.dataLayer = window.dataLayer || [];
  function gtag(){ window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  if (GA_ID) {
    var sc = document.createElement('script');
    sc.async = true;
    sc.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(sc);
    gtag('js', new Date());
    gtag('config', GA_ID);
  }
  function send(name, params){
    params = params || {};
    params.page_path = location.pathname;
    if (GA_ID) { gtag('event', name, params); }
    else { window.dataLayer.push(Object.assign({event: name}, params)); }
  }
  document.addEventListener('click', function(ev){
    var a = ev.target.closest ? ev.target.closest('a') : null;
    if (!a) return;
    if (a.classList && a.classList.contains('shop-btn')) {
      send('shop_click', {
        shop: a.dataset.shop || '',
        item_name: a.dataset.item || document.title,
        item_price: a.dataset.price ? Number(a.dataset.price) : undefined,
        link_url: a.href
      });
    } else if (a.dataset && a.dataset.track) {
      send('cta_click', { cta: a.dataset.track, link_url: a.href });
    }
  }, true);
})();
