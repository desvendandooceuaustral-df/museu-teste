/* Cópia dos scripts inline do index.html (tema, navegação/formulário, calendário e galeria).
   Atenção: o calendário lê os dados do bloco <script id="calData" type="application/json"> do index.html. */
(function(){
      var theme = "light";
      try {
        var stored = localStorage.getItem("desvendando-theme");
        if (stored === "light" || stored === "dark") theme = stored;
        else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) theme = "dark";
      } catch (_) {}
      document.documentElement.dataset.theme = theme;
    })();

(function(){
      'use strict';
      const root = document.documentElement;
      const themeButton = document.getElementById('themeToggle');
      const themeMeta = document.getElementById('themeColorMeta');
      function applyTheme(theme, persist){
        const current = theme === 'dark' ? 'dark' : 'light';
        root.dataset.theme = current;
        if(themeButton){
          const next = current === 'dark' ? 'light' : 'dark';
          const label = next === 'dark' ? 'Ativar tema escuro' : 'Ativar tema claro';
          themeButton.setAttribute('aria-label', label);
          themeButton.setAttribute('title', label);
          themeButton.setAttribute('aria-pressed', String(current === 'dark'));
          const text = themeButton.querySelector('.theme-label');
          if(text) text.textContent = next === 'dark' ? 'Tema escuro' : 'Tema claro';
        }
        if(themeMeta) themeMeta.setAttribute('content', current === 'dark' ? '#0a1525' : '#f5f7fb');
        if(persist){try{localStorage.setItem('desvendando-theme', current);}catch(_){/* A troca segue funcional mesmo sem armazenamento. */}}
      }
      if(themeButton){
        applyTheme(root.dataset.theme || 'light', false);
        themeButton.addEventListener('click', function(){applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);});
      }

      const pagesMenuButton = document.getElementById('pagesMenuToggle');
      const pagesMenu = document.getElementById('pagesMenu');
      const pagesMenuClose = document.getElementById('pagesMenuClose');
      const pagesMenuBackdrop = document.getElementById('pagesMenuBackdrop');
      const pagePanels = Array.from(document.querySelectorAll('[data-page-panel]'));
      const pageButtons = pagesMenu ? Array.from(pagesMenu.querySelectorAll('[data-page-target]')) : [];
      function setPagesMenu(open){
        if(!pagesMenuButton || !pagesMenu) return;
        pagesMenu.classList.toggle('is-open',open);
        if(pagesMenuBackdrop) pagesMenuBackdrop.classList.toggle('is-open',open);
        document.body.classList.toggle('side-menu-open',open);
        pagesMenuButton.setAttribute('aria-expanded',String(open));
        pagesMenuButton.setAttribute('aria-label',open?'Fechar menu de páginas':'Abrir menu de páginas');
        pagesMenuButton.setAttribute('title',open?'Fechar menu de páginas':'Abrir menu de páginas');
        pagesMenu.setAttribute('aria-hidden',String(!open));
        pagesMenu.inert = !open;
        if(open && pagesMenuClose) pagesMenuClose.focus();
        else if(!open && document.activeElement && pagesMenu.contains(document.activeElement)) pagesMenuButton.focus();
      }
      function showPage(pageId, anchorId, updateAddress){
        const selected = pagePanels.find(panel => panel.dataset.pagePanel === pageId);
        if(!selected) return;
        pagePanels.forEach(panel => {
          const active = panel === selected;
          panel.hidden = !active;
          panel.classList.toggle('is-active',active);
          panel.setAttribute('aria-hidden',String(!active));
        });
        pageButtons.forEach(button => {
          const active = button.dataset.pageTarget === pageId;
          button.classList.toggle('is-active',active);
          if(active) button.setAttribute('aria-current','page'); else button.removeAttribute('aria-current');
        });
        setPagesMenu(false);
        const target = anchorId ? document.getElementById(anchorId) : null;
        if(updateAddress){
          const hash = target ? '#' + anchorId : '#apresentacao';
          try{history.pushState({page:pageId},'',hash);}catch(_){}
        }
        requestAnimationFrame(function(){
          if(target){target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});}
          else window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
        });
      }
      if(pagesMenuButton && pagesMenu){
        pagesMenuButton.addEventListener('click',function(){setPagesMenu(pagesMenuButton.getAttribute('aria-expanded')!=='true');});
        if(pagesMenuClose) pagesMenuClose.addEventListener('click',function(){setPagesMenu(false);});
        if(pagesMenuBackdrop) pagesMenuBackdrop.addEventListener('click',function(){setPagesMenu(false);});
        pageButtons.forEach(button => button.addEventListener('click',function(){showPage(button.dataset.pageTarget,button.dataset.pageAnchor,true);}));
        document.addEventListener('keydown',function(event){if(event.key==='Escape')setPagesMenu(false);});
      }
      function activatePageFromHash(scrollToTarget){
        const id = decodeURIComponent((window.location.hash || '').slice(1));
        if(!id) return;
        const target = document.getElementById(id);
        const panel = target ? target.closest('[data-page-panel]') : null;
        if(panel){
          const alreadyActive = !panel.hidden;
          pagePanels.forEach(item => {item.hidden = item !== panel; item.classList.toggle('is-active',item === panel); item.setAttribute('aria-hidden',String(item !== panel));});
          pageButtons.forEach(button => {const active=button.dataset.pageTarget===panel.dataset.pagePanel;button.classList.toggle('is-active',active);if(active)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');});
          if(scrollToTarget && target && !alreadyActive) requestAnimationFrame(() => target.scrollIntoView({behavior:'auto',block:'start'}));
        }
      }
      if(pagesMenu){
        setPagesMenu(false);
        activatePageFromHash(false);
        window.addEventListener('popstate',function(){activatePageFromHash(true);});
        document.querySelectorAll('a[href^="#"]').forEach(link => {
          link.addEventListener('click',function(event){
            const href = link.getAttribute('href') || '';
            if(href.length < 2) return;
            const target = document.getElementById(decodeURIComponent(href.slice(1)));
            const panel = target ? target.closest('[data-page-panel]') : null;
            if(!target || !panel || !panel.hidden) return;
            event.preventDefault();
            showPage(panel.dataset.pagePanel,target.id,true);
          });
        });
      }


      const activityFilters = document.querySelectorAll('[data-activity-filter]');
      const activityCards = document.querySelectorAll('[data-activity-category]');
      activityFilters.forEach(function(button){
        button.addEventListener('click',function(){
          const category=button.dataset.activityFilter;
          activityFilters.forEach(function(item){
            const active=item===button;
            item.classList.toggle('is-active',active);
            item.setAttribute('aria-pressed',String(active));
          });
          activityCards.forEach(function(card){card.hidden=category!=='all'&&card.dataset.activityCategory!==category;});
        });
      });

      const lightbox=document.getElementById('lightbox');
      const lightboxImage=document.getElementById('lightboxImage');
      const closeButton=document.getElementById('lightboxClose');
      let previousFocus=null;
      function closeLightbox(){
        if(!lightbox || !lightboxImage) return;
        lightbox.classList.remove('is-open');
        lightbox.setAttribute('aria-hidden','true');
        document.body.classList.remove('no-scroll');
        lightboxImage.removeAttribute('src');
        lightboxImage.alt='';
        if(previousFocus&&previousFocus.focus) previousFocus.focus();
      }
      document.querySelectorAll('[data-lightbox]').forEach(function(button){
        button.addEventListener('click',function(){
          if(!lightbox || !lightboxImage) return;
          previousFocus=button;
          lightboxImage.src=button.getAttribute('data-lightbox');
          lightboxImage.alt=button.getAttribute('data-alt')||'Fotografia do acervo do Desvendando o Céu Austral';
          lightbox.setAttribute('aria-hidden','false');
          lightbox.classList.add('is-open');
          document.body.classList.add('no-scroll');
          if(closeButton) closeButton.focus();
        });
      });
      if(closeButton) closeButton.addEventListener('click',closeLightbox);
      if(lightbox) lightbox.addEventListener('click',function(event){if(event.target===lightbox)closeLightbox();});
      document.addEventListener('keydown',function(event){if(event.key==='Escape'){if(lightbox&&lightbox.classList.contains('is-open'))closeLightbox();}});

      // Envio sem redirecionamento: mantém o visitante no formulário e envia uma cópia integral ao e-mail informado.
      const visitForm=document.getElementById('visitForm');
      const formFeedback=document.getElementById('formFeedback');
      const formFallback=document.getElementById('formFallback');
      if(visitForm && formFeedback){
        visitForm.addEventListener('submit',async function(event){
          event.preventDefault();
          if(!visitForm.reportValidity()) return;
          const submitButton=visitForm.querySelector('button[type="submit"]');
          const resetButton=visitForm.querySelector('button[type="reset"]');
          const originalLabel=submitButton ? submitButton.textContent : '';
          const emailField=visitForm.querySelector('[name="email"]');
          const visitorEmail=emailField ? String(emailField.value).trim() : '';
          const copyField=visitForm.querySelector('[name="_cc"]');
          const replyField=visitForm.querySelector('[name="_replyto"]');
          const urlField=visitForm.querySelector('[name="_url"]');
          if(copyField) copyField.value=visitorEmail;
          if(replyField) replyField.value=visitorEmail;
          if(urlField) urlField.value=window.location.href.split('#')[0];
          const data=new FormData(visitForm);
          const payload={};
          data.forEach(function(value,key){
            if(Object.prototype.hasOwnProperty.call(payload,key)){
              if(Array.isArray(payload[key])) payload[key].push(value);
              else payload[key]=[payload[key],value];
            } else payload[key]=value;
          });
          formFeedback.className='form-feedback';
          formFeedback.textContent='Enviando sua solicitação…';
          formFeedback.classList.add('is-visible');
          if(formFallback) formFallback.hidden=true;
          if(submitButton){submitButton.disabled=true;submitButton.textContent='Enviando…';}
          if(resetButton) resetButton.disabled=true;
          try{
            const response=await fetch(visitForm.action,{
              method:'POST',
              headers:{'Content-Type':'application/json','Accept':'application/json'},
              body:JSON.stringify(payload)
            });
            const result=await response.json().catch(function(){return null;});
            if(!response.ok || !result || !result.success){
              const message=result && (result.message || result.errors && result.errors.join(', '));
              throw new Error(message || 'O serviço não confirmou o recebimento.');
            }
            formFeedback.className='form-feedback is-visible';
            formFeedback.textContent='O serviço de formulários aceitou sua solicitação. A cópia integral será encaminhada ao e-mail informado. Isso ainda não confirma a data da visita. Na primeira ativação, a equipe do Museu precisa confirmar o endereço institucional no e-mail enviado pelo FormSubmit; enquanto essa confirmação não for feita, a entrega final pode ficar pendente.';
            formFeedback.focus();
          }catch(error){
            formFeedback.className='form-feedback is-visible is-error';
            formFeedback.textContent='Não foi possível confirmar o envio pelo formulário. Seus dados continuam preenchidos. Você pode tentar novamente ou enviar a solicitação diretamente pelo e-mail institucional.';
            if(formFallback){
              const fields=Array.from(new FormData(visitForm).entries()).filter(function(entry){return !String(entry[0]).startsWith('_');});
              const body=fields.map(function(entry){return entry[0]+': '+entry[1];}).join('\n');
              formFallback.href='mailto:desvendandooceuaustral.df@ufrpe.br?subject='+encodeURIComponent('Solicitação de visita ao Museu')+'&body='+encodeURIComponent(body);
              formFallback.hidden=false;
            }
            formFeedback.focus();
            console.error('Erro no envio do formulário:',error);
          }finally{
            if(submitButton){submitButton.disabled=false;submitButton.textContent=originalLabel;}
            if(resetButton) resetButton.disabled=false;
          }
        });
        visitForm.addEventListener('reset',function(){
          window.setTimeout(function(){
            formFeedback.className='form-feedback';
            formFeedback.textContent='';
            if(formFallback){formFallback.hidden=true;formFallback.removeAttribute('href');}
            ['_cc','_replyto','_url'].forEach(function(name){
              const field=visitForm.querySelector('[name="'+name+'"]');
              if(field) field.value='';
            });
          },0);
        });
      }

      const backTop=document.querySelector('.back-top');
      function updateBackTop(){if(backTop)backTop.classList.toggle('is-visible',window.scrollY>500);}
      window.addEventListener('scroll',updateBackTop,{passive:true});
      updateBackTop();

      if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
        const revealItems=document.querySelectorAll('.section-heading,.value-card,.timeline-item,.activity-card,.oasi-stat,.partner-card,.community-box,.gallery-item,.source-card,.contact-card,.social-panel');
        if(revealItems.length){
          root.classList.add('motion-ready');
          revealItems.forEach(function(item){item.classList.add('reveal');});
          const observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});},{threshold:.12,rootMargin:'0px 0px -20px 0px'});
          revealItems.forEach(function(item){observer.observe(item);});
        }
      }
    })();

(function(){
  'use strict';
  var dataEl=document.getElementById('calData');
  var grid=document.getElementById('calBody');
  if(!dataEl||!grid) return;
  var DATA=JSON.parse(dataEl.textContent), EVENTS=DATA.events, NOTES=DATA.monthNotes, CATS=DATA.cats, YEAR=DATA.year;
  var MONTHS=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
  var WEEK=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
  var WEEK3=['dom','seg','ter','qua','qui','sex','sáb'];
  var label=document.getElementById('calMonthLabel'), listEl=document.getElementById('calList'), listTitle=document.getElementById('calListTitle');
  var caption=document.getElementById('calCaption'), statusEl=document.getElementById('calStatus');
  var prev=document.getElementById('calPrev'), next=document.getElementById('calNext');
  var chips=Array.prototype.slice.call(document.querySelectorAll('.cal-chip-month'));
  var now=new Date(), state={m:(now.getFullYear()===YEAR?now.getMonth():0), day:null};
  function pad(n){return n<10?'0'+n:''+n;}
  function iso(m,d){return YEAR+'-'+pad(m+1)+'-'+pad(d);}
  function dt(s){var p=s.split('-');return new Date(+p[0],+p[1]-1,+p[2]);}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function onDay(m,d){var k=iso(m,d);return EVENTS.filter(function(e){return e.s<=k&&(e.e||e.s)>=k;});}
  function inMonth(m){var a=iso(m,1),b=iso(m,new Date(YEAR,m+1,0).getDate());return EVENTS.filter(function(e){return e.s<=b&&(e.e||e.s)>=a;});}
  function longDate(e){
    var a=dt(e.s),s=a.getDate()+' de '+MONTHS[a.getMonth()].toLowerCase();
    if(e.e){var b=dt(e.e);return 'de '+a.getDate()+(a.getMonth()!==b.getMonth()?' de '+MONTHS[a.getMonth()].toLowerCase():'')+' a '+b.getDate()+' de '+MONTHS[b.getMonth()].toLowerCase()+' de '+YEAR;}
    return WEEK[a.getDay()]+', '+s+' de '+YEAR;
  }
  function renderGrid(){
    var m=state.m, first=new Date(YEAR,m,1).getDay(), days=new Date(YEAR,m+1,0).getDate(), html='', d=1;
    for(var r=0;r<6&&d<=days;r++){
      html+='<tr>';
      for(var c=0;c<7;c++){
        if((r===0&&c<first)||d>days){html+='<td class="cal-empty"></td>';continue;}
        var evs=onDay(m,d), sel=state.day===d?' is-selected':'';
        if(evs.length){
          var kinds=[],seen={};evs.forEach(function(e){if(!seen[e.k]){seen[e.k]=1;kinds.push(e.k);}});
          var dots=kinds.slice(0,4).map(function(k){return '<i class="dot dot-'+k+'"></i>';}).join('');
          var lbl=d+' de '+MONTHS[m].toLowerCase()+': '+evs.map(function(e){return e.t+' ('+CATS[e.k]+')';}).join('; ');
          html+='<td><button type="button" class="cal-day has-events'+sel+'" data-day="'+d+'" aria-label="'+esc(lbl)+'"'+(sel?' aria-current="date"':'')+'><span class="cal-num">'+d+'</span><span class="cal-dots" aria-hidden="true">'+dots+'</span></button></td>';
        }else{
          html+='<td><span class="cal-day"><span class="cal-num">'+d+'</span></span></td>';
        }
        d++;
      }
      html+='</tr>';
    }
    grid.innerHTML=html;
  }
  function gcal(e){
    var a=dt(e.s), b=e.e?dt(e.e):dt(e.s); b.setDate(b.getDate()+1);
    function f(x){return x.getFullYear()+pad(x.getMonth()+1)+pad(x.getDate());}
    var det=CATS[e.k]+'. '+e.n+'. Calendário 2027 do Museu de Ciências Desvendando o Céu Austral (UFRPE).';
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(e.t)+'&dates='+f(a)+'/'+f(b)+'&details='+encodeURIComponent(det)+'&ctz=America%2FRecife';
  }
  function renderList(){
    var m=state.m, items=inMonth(m), out='';
    items.forEach(function(e){
      var a=dt(e.s), range=e.e?(pad(a.getDate())+'–'+pad(dt(e.e).getDate())):pad(a.getDate());
      var wk=e.e?WEEK3[a.getDay()]+' a '+WEEK3[dt(e.e).getDay()]:WEEK3[a.getDay()];
      out+='<li class="cal-item cat-'+e.k+'" data-from="'+a.getDate()+'" data-to="'+(e.e?dt(e.e).getDate():a.getDate())+'">'
        +'<div class="cal-date" aria-hidden="true"><strong>'+range+'</strong><span>'+wk+'</span></div>'
        +'<div class="cal-body"><p class="cal-tag"><span class="cal-chip cat-'+e.k+'"><i class="dot dot-'+e.k+'" aria-hidden="true"></i>'+esc(CATS[e.k])+'</span>'+(e.c?'<span class="cal-flag">A confirmar</span>':'')+'</p>'
        +'<h4>'+esc(e.t)+'</h4><p class="cal-note"><span class="sr-only">Data: </span>'+esc(longDate(e))+' · '+esc(e.n)+'</p>'
        +'<div class="cal-actions"><button class="cal-save" data-id="'+e.id+'" type="button">'+CALPLUS+'<span>Salve esse dia no seu calendário clicando aqui</span></button>'
        +'<a class="cal-gcal" href="'+gcal(e)+'" rel="noopener noreferrer" target="_blank">Google Agenda ↗</a></div></div></li>';
    });
    NOTES.filter(function(n){return n.m===m;}).forEach(function(n){
      out+='<li class="cal-item cal-item-note cat-'+n.k+'"><div class="cal-date" aria-hidden="true"><strong>'+MONTHS[m].slice(0,3).toLowerCase()+'</strong><span>mês</span></div>'
        +'<div class="cal-body"><p class="cal-tag"><span class="cal-chip cat-'+n.k+'"><i class="dot dot-'+n.k+'" aria-hidden="true"></i>'+esc(CATS[n.k])+'</span><span class="cal-flag">Data a confirmar</span></p><h4>'+esc(n.t)+'</h4><p class="cal-note">'+esc(n.n)+'</p></div></li>';
    });
    if(!out) out='<li class="cal-empty-month">Nenhuma data cadastrada para este mês.</li>';
    listEl.innerHTML=out;
    listTitle.textContent='Neste mês · '+MONTHS[m]+' de '+YEAR;
  }
  function render(){
    var m=state.m;
    label.textContent=MONTHS[m]+' de '+YEAR;
    caption.textContent='Calendário de '+MONTHS[m]+' de '+YEAR+'. Os dias com botão têm datas especiais.';
    prev.disabled=m===0; next.disabled=m===11;
    chips.forEach(function(c){var on=+c.dataset.month===m;c.classList.toggle('is-active',on);if(on)c.setAttribute('aria-current','true');else c.removeAttribute('aria-current');});
    renderGrid(); renderList();
    var act=document.querySelector('.cal-chip-month.is-active');
    if(act&&act.parentNode&&act.parentNode.scrollTo){var p=act.parentNode;p.scrollTo({left:act.offsetLeft-(p.clientWidth-act.offsetWidth)/2,behavior:'auto'});}
  }
  function go(m){state.m=Math.max(0,Math.min(11,m));state.day=null;statusEl.textContent='';render();}
  prev.addEventListener('click',function(){go(state.m-1);});
  next.addEventListener('click',function(){go(state.m+1);});
  chips.forEach(function(c){c.addEventListener('click',function(){go(+c.dataset.month);});});
  grid.addEventListener('click',function(ev){
    var btn=ev.target.closest('.cal-day.has-events'); if(!btn) return;
    state.day=+btn.dataset.day; renderGrid();
    var again=grid.querySelector('.cal-day[data-day="'+state.day+'"]'); if(again) again.focus({preventScroll:true});
    var hit=null;
    Array.prototype.forEach.call(listEl.querySelectorAll('.cal-item'),function(li){
      var inR=li.dataset.from&&state.day>=+li.dataset.from&&state.day<=+li.dataset.to;
      li.classList.toggle('is-hit',!!inR); if(inR&&!hit) hit=li;
    });
    if(hit){var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;hit.scrollIntoView({block:'nearest',behavior:rm?'auto':'smooth'});}
  });
  /* ---------- .ics ---------- */
  var enc=window.TextEncoder?new TextEncoder():null;
  function icsEsc(t){return String(t).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n');}
  function fold(line){
    if(!enc||enc.encode(line).length<=75) return line;
    var parts=[],cur='',len=0,limit=75;
    for(var i=0;i<line.length;){var cp=line.codePointAt(i),ch=String.fromCodePoint(cp),l=enc.encode(ch).length;
      if(len+l>limit){parts.push(cur);cur=ch;len=l;limit=74;}else{cur+=ch;len+=l;} i+=ch.length;}
    parts.push(cur); return parts.join('\r\n ');
  }
  function stamp(){return new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');}
  function ymd(x){return x.getFullYear()+pad(x.getMonth()+1)+pad(x.getDate());}
  function buildIcs(e){
    var a=dt(e.s), b=e.e?dt(e.e):dt(e.s); b.setDate(b.getDate()+1);
    var site=(/^https?:/.test(location.protocol))?(location.href.split('#')[0]):'';
    var desc=CATS[e.k]+'. '+e.n+'.'+(e.c?' Data a confirmar.':'')+'\nCalendário 2027 do Museu de Ciências Desvendando o Céu Austral (UFRPE).'+(site?'\n'+site:'');
    var L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Museu DCA//Calendario 2027//PT-BR','CALSCALE:GREGORIAN','METHOD:PUBLISH',
      'X-WR-CALNAME:Museu DCA — Calendário 2027','BEGIN:VEVENT','UID:'+e.id+'@museu-dca','DTSTAMP:'+stamp(),
      'DTSTART;VALUE=DATE:'+ymd(a),'DTEND;VALUE=DATE:'+ymd(b),'SUMMARY:'+icsEsc(e.t),'DESCRIPTION:'+icsEsc(desc),
      'CATEGORIES:'+icsEsc(CATS[e.k]),'TRANSP:TRANSPARENT','END:VEVENT','END:VCALENDAR'];
    return L.map(fold).join('\r\n')+'\r\n';
  }
  function saveIcs(name,text){
    var ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
    try{
      if(ios){window.location.href='data:text/calendar;charset=utf-8,'+encodeURIComponent(text);return;}
      var blob=new Blob([text],{type:'text/calendar;charset=utf-8'}), url=URL.createObjectURL(blob), a=document.createElement('a');
      a.href=url;a.download=name;a.rel='noopener';document.body.appendChild(a);a.click();a.remove();
      setTimeout(function(){URL.revokeObjectURL(url);},5000);
    }catch(err){window.open('data:text/calendar;charset=utf-8,'+encodeURIComponent(text),'_blank');}
  }
  listEl.addEventListener('click',function(ev){
    var b=ev.target.closest('.cal-save'); if(!b) return;
    var e=EVENTS.filter(function(x){return x.id===b.dataset.id;})[0]; if(!e) return;
    var slug=e.t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
    saveIcs('museu-dca-'+e.s+'-'+slug+'.ics',buildIcs(e));
    statusEl.textContent='Arquivo de calendário gerado para “'+e.t+'”. Abra-o para adicionar o dia ao seu calendário (iPhone, Android, Outlook e outros). Se preferir, use o link do Google Agenda.';
  });
  var CALPLUS='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.5" y="5" width="17" height="15.500" rx="2.500"/><path d="M3.500 9.500h17M8 3v4M16 3v4M12 12.500v5M9.500 15h5"/></svg>';
  render();
})();

(function(){
  var sec=document.getElementById('galeria'), btn=document.getElementById('galleryMotionToggle');
  if(!sec||!btn) return;
  var label=btn.querySelector('span'), icon=btn.querySelector('svg');
  var PAUSE='<path d="M8 5v14M16 5v14"/>', PLAY='<path d="M7 4.5v15l12-7.5z"/>';
  btn.addEventListener('click',function(){
    var paused=sec.classList.toggle('is-paused');
    label.textContent=paused?'Retomar o movimento do fundo':'Pausar o movimento do fundo';
    icon.innerHTML=paused?PLAY:PAUSE;
  });
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(entries){entries.forEach(function(e){sec.classList.toggle('is-offscreen',!e.isIntersecting);});},{rootMargin:'120px'}).observe(sec);
  }
})();
