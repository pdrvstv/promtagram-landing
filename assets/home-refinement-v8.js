(()=>{
  'use strict';

  const screens=[
    ['.opening-scene','home','Главная','Promtagram'],
    ['#site-map','site-map','Оглавление','Все разделы'],
    ['.ptg-stats','stats','Promtagram в цифрах','Рабочая база'],
    ['#invest-intro','invest-intro','Инвестиционный офис','Финансирование проектов'],
    ['#solutions','solutions','Пять направлений','Господдержка и финансирование'],
    ['.ref-structure','financial-structure','Финансовое структурирование','Маршрут финансирования'],
    ['#system','system','AI-система','Агенты Promtagram'],
    ['.ref-process','process','Последовательность работы','Этапы сопровождения'],
    ['#founder','founder','Основатель Promtagram','Владимир Король'],
    ['#cases','cases','Практика Promtagram','Кейсы'],
    ['#instruments','instruments','Ориентиры по инструментам','Варианты поддержки'],
    ['#calculator','calculator','Экономика проекта','Калькулятор'],
    ['#practice','practice','Предметный результат','Что получает бизнес'],
    ['#achievements','achievements','Доказательства','Роли и подтверждения'],
    ['#recognition','recognition','Документы и признание','Профессиональные подтверждения'],
    ['#market-recognition','market-recognition','Партнёрство','Сотрудничество'],
    ['#photobank','photobank','Фотобанк','Архив Promtagram'],
    ['#ecosystem','ecosystem','Система господдержки','Институты развития'],
    ['#media','media','Публикации','Экспертные материалы'],
    ['#mission','mission','Наша миссия','Общественный контур'],
    ['#faq','faq','Вопросы и ответы','Частые вопросы'],
    ['#lead','lead','Следующий шаг','Контакты']
  ];
  const imageKeys=new Set(['solutions','system','cases','achievements','recognition','photobank','media','mission']);
  const glyphs=['⌂','≡','▥','◇','▤','↗','✳','⇢','◎','▣','◈','∑','✓','☆','▧','∞','▦','⊕','▱','♡','?','→'];
  function setLabel(section,number,title){
    if(section.matches('.opening-scene')){
      const kicker=section.querySelector('.ptg-hero-kicker:not(.ptg-home-screen-label)');
      if(kicker){let label=section.querySelector('.ptg-home-screen-label');if(!label){label=document.createElement('div');label.className='ptg-hero-kicker ptg-home-screen-label';kicker.before(label);}const next=number+' / '+title.toUpperCase();if(label.textContent!==next)label.textContent=next;return;}
    }
    let label=section.querySelector('.ptg-menu-kicker,.ptg-invest-kicker,.ptg-hero-kicker,.ptg-stats-eyebrow,.ptg-photobank-kicker,.eyebrow,.scene-kicker');
    if(!label){
      label=document.createElement('div');label.className='eyebrow ptg-auto-screen-label';
      const host=section.querySelector('.wrap,.closing-content,.ptg-hero-shell')||section;host.prepend(label);
    }
    const next=number+' / '+title.toUpperCase();if(label.textContent!==next)label.textContent=next;
  }
  function syncSections(){
    const main=document.querySelector('.reference-home main');const grid=document.querySelector('#site-map .ptg-square-grid');if(!main||!grid)return;
    const sections=[...main.children].filter(x=>x.tagName==='SECTION'&&getComputedStyle(x).display!=='none'&&!x.hidden);
    const previous=new Map([...grid.querySelectorAll('.ptg-menu-tile')].map(a=>[a.getAttribute('href'),a]));
    const desired=[];
    sections.forEach((section,i)=>{
      const item=screens.find(x=>section.matches(x[0]));
      const key=item?.[1]||section.id||('section-'+(i+1));if(!section.id)section.id=key;
      const title=item?.[2]||section.querySelector('h2,h1')?.textContent?.trim()||('Раздел '+(i+1));
      const meta=item?.[3]||'Раздел сайта';const number=String(i+1).padStart(2,'0');
      section.dataset.ptgScreen=number;setLabel(section,number,title);
      const href='#'+section.id;let tile=previous.get(href);
      if(!tile){tile=document.createElement('a');tile.className='ptg-menu-tile';tile.href=href;tile.innerHTML='<span class="ptg-menu-num"></span><span class="ptg-page-icon" aria-hidden="true"><span class="ptg-page-face"><span class="ptg-menu-glyph"></span></span></span><span class="ptg-menu-copy"><strong></strong><small></small></span><span class="ptg-menu-arrow" aria-hidden="true">↗</span>';}
      tile.dataset.menuKey=key;tile.dataset.menuColor=String(i%8+1);
      const put=(sel,value)=>{const n=tile.querySelector(sel);if(n&&n.textContent!==value)n.textContent=value;};
      put('.ptg-menu-num',number);put('.ptg-menu-copy strong',title);put('.ptg-menu-copy small',meta);
      put('.ptg-menu-glyph',glyphs[screens.indexOf(item)]||'◇');
      if(!imageKeys.has(key))tile.classList.add('ptg-menu-generic');
      desired.push(tile);
    });
    [...grid.children].forEach(el=>{if(!desired.includes(el))el.remove();});
    desired.forEach((el,i)=>{if(grid.children[i]!==el)grid.insertBefore(el,grid.children[i]||null);});
    const desc=document.querySelector('#site-map .ptg-square-menu-head p');
    const copy='Все экраны главной страницы в фактическом порядке — '+desired.length+' разделов. Выберите нужный экран.';
    if(desc&&desc.textContent!==copy)desc.textContent=copy;
  }

  function apply(){
    const mobileTagline=document.querySelector('.ptg-static-cover-v6-mobile-copy > p');
    if(mobileTagline) mobileTagline.textContent='Инвестиции, господдержка и GR с помощью ИИ';

    const canvas=document.querySelector('.ptg-static-cover-v6-canvas');
    if(canvas&&!canvas.querySelector('.ptg-static-cover-v8-tagline')){
      const tagline=document.createElement('div');
      tagline.className='ptg-static-cover-v8-tagline';
      tagline.textContent='Инвестиции, господдержка и GR с помощью ИИ';
      canvas.appendChild(tagline);
    }

    syncSections();
  }

  window.ptgRenumberScreens=apply;
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',apply,{once:true});
  else apply();
  window.addEventListener("load",()=>{apply();setTimeout(apply,1200);},{once:true});
})();
