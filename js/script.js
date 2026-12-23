/* ===== ДАННЫЕ ===== */
const tours = [
  {id:1,type:'tour',emoji:'🍷',name:'Вкус Тосканы',destination:'Италия, Флоренция',duration:7,price:120000,rating:'4.9',reviews:230,image:'images/toskana.jpg',gradient:'linear-gradient(135deg,#C47D5A 0%,#8B4513 100%)',desc:'Виноградники Кьянти, паста ручной работы и ужины с видом на холмы.'},
  {id:2,type:'tour',emoji:'🥟',name:'Кахетия: вино и застолье',destination:'Грузия, Телави',duration:5,price:65000,rating:'4.8',reviews:180,gradient:'linear-gradient(135deg,#D8A657 0%,#8B6914 100%)',desc:'Домашние вина, хинкали в горах и долгие застолья с тостами.'},
  {id:3,type:'tour',emoji:'🫒',name:'Прованс: трюфели и лаванда',destination:'Франция, Авиньон',duration:6,price:145000,rating:'4.9',reviews:145,gradient:'linear-gradient(135deg,#9B7EC8 0%,#6B4E9B 100%)',desc:'Трюфельные рынки, сыроварни и закаты над лавандовыми полями.'},
  {id:4,type:'tour',emoji:'🥘',name:'Андалусия: гастро-маршрут',destination:'Испания, Севилья',duration:8,price:98000,rating:'4.7',reviews:210,gradient:'linear-gradient(135deg,#E8A04B 0%,#B85C00 100%)',desc:'Тапас-бары, хамон, фламенко и лучшие бодеги юга Испании.'},
  {id:5,type:'tour',emoji:'🍣',name:'Токио — Киото: 12 вкусов',destination:'Япония',duration:10,price:210000,rating:'5.0',reviews:95,gradient:'linear-gradient(135deg,#E87A7A 0%,#A03030 100%)',desc:'От суши-баров до чайных церемоний: двенадцать вкусов Японии.'},
  {id:6,type:'tour',emoji:'🫚',name:'Специи Феса',destination:'Марокко, Фес',duration:7,price:89000,rating:'4.8',reviews:120,gradient:'linear-gradient(135deg,#D4804A 0%,#7A3B0F 100%)',desc:'Медины, специи, тажины и ночные рынки Марокко.'},
  {id:7,type:'sea',emoji:'🚢',name:'Средиземноморье: тур по портам',destination:'Италия — Греция — Турция',duration:12,price:175000,rating:'4.9',reviews:310,gradient:'linear-gradient(135deg,#4A8FB5 0%,#1A4B6B 100%)',desc:'Порты, рынки и гастрономические стоянки Средиземноморья.'},
  {id:8,type:'sea',emoji:'🌊',name:'Греческие острова',destination:'Греция, Киклады',duration:9,price:155000,rating:'4.8',reviews:260,gradient:'linear-gradient(135deg,#5BA8C8 0%,#1F6E8C 100%)',desc:'Свежие морепродукты, белые улочки и вина Санторини.'},
  {id:9,type:'river',emoji:'🏞️',name:'По Рейну: винные города',destination:'Германия — Франция',duration:8,price:132000,rating:'4.7',reviews:90,gradient:'linear-gradient(135deg,#6A9E6A 0%,#2F5F2F 100%)',desc:'Рейнские виноградники, старинные замки и сыроварни Эльзаса.'},
  {id:10,type:'river',emoji:'🌾',name:'Волга: от Москвы до Астрахани',destination:'Россия',duration:10,price:78000,rating:'4.9',reviews:150,gradient:'linear-gradient(135deg,#C89A4A 0%,#7A5A1A 100%)',desc:'Города на Волге, казачья кухня и рыбные рынки Астрахани.'}
];

const TYPE_LABELS={tour:'Гастротур',sea:'Морской круиз',river:'Речной круиз'};

/* ===== УТИЛИТЫ ===== */
function formatPrice(n){return n.toLocaleString('ru-RU')+' ₽';}
function typeLabel(type){return TYPE_LABELS[type]||'Гастротур';}
function getTodayStr(){
  const d=new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

/* ===== ТОСТ ===== */
let toastTimer=null;
function showToast(message){
  const toast=document.getElementById('toast');
  toast.textContent=message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList.remove('show'),3500);
}

/* ===== ДАТЫ ===== */
function initDateInputs(){
  const todayStr=getTodayStr();
  const from=document.getElementById('dateFrom');
  const to=document.getElementById('dateTo');
  from.min=todayStr;
  to.min=todayStr;
  from.addEventListener('change',()=>{
    if(from.value){
      to.min=from.value;
      if(to.value && to.value<from.value) to.value='';
    }else{
      to.min=todayStr;
    }
  });
}

/* ===== КАРТОЧКИ ===== */
function createDestCard(tour){
  const card=document.createElement('article');
  card.className='dest-card';
  card.innerHTML=`
    <div class="dest-img" style="background:${tour.gradient}">
      <span class="dest-price">от ${formatPrice(tour.price)}</span>
      <span class="dest-emoji">${tour.emoji}</span>
    </div>
    <h3 class="dest-name">${tour.name}</h3>
    <div class="dest-tags">${tour.destination} · ${typeLabel(tour.type)}</div>
    <div class="dest-rating"><span class="star">★</span> ${tour.rating} <span>(${tour.reviews})</span></div>`;
  card.addEventListener('click',()=>openBooking(tour));
  return card;
}

function createTourCard(tour){
  const card=document.createElement('div');
  card.className='tour-card';
  card.innerHTML=`
    <div class="tour-image" style="background:${tour.gradient}">
      <span class="tour-badge">${typeLabel(tour.type)}</span>
      <span class="tour-emoji">${tour.emoji}</span>
    </div>
    <div class="tour-body">
      <h3 class="tour-name">${tour.name}</h3>
      <div class="tour-destination">${tour.destination}</div>
      <p class="tour-desc">${tour.desc}</p>
      <div class="tour-footer">
        <div class="tour-meta">
          <span class="tour-duration">${tour.duration} дней</span>
          <span class="tour-price">${formatPrice(tour.price)}<span> / чел</span></span>
        </div>
        <button class="tour-btn" data-id="${tour.id}">Забронировать</button>
      </div>
    </div>`;
  card.querySelector('.tour-btn').addEventListener('click',e=>{
    e.stopPropagation();
    openBooking(tour);
  });
  return card;
}

/* ===== ЛЕНТА НАПРАВЛЕНИЙ ===== */
const destRow=document.getElementById('destRow');
tours.forEach(t=>destRow.appendChild(createDestCard(t)));
document.getElementById('destPrev').addEventListener('click',()=>destRow.scrollBy({left:-320,behavior:'smooth'}));
document.getElementById('destNext').addEventListener('click',()=>destRow.scrollBy({left:320,behavior:'smooth'}));

/* ===== ВКЛАДКИ ===== */
let activeTab='tour';
function setTab(tab){
  activeTab=tab;
  document.querySelectorAll('.search-tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));
}
document.querySelectorAll('.search-tab').forEach(tab=>{
  tab.addEventListener('click',()=>setTab(tab.dataset.tab));
});

/* ===== ПОИСК ===== */
const searchBtn=document.getElementById('searchBtn');
const searchResults=document.getElementById('searchResults');

function searchTours(){
  const query=document.getElementById('destination').value.trim().toLowerCase();
  const dateFrom=document.getElementById('dateFrom').value;
  const dateTo=document.getElementById('dateTo').value;
  const typeFilter=activeTab;
  const todayStr=getTodayStr();

  if(dateFrom && dateFrom<todayStr){
    showToast('Дата заезда не может быть в прошлом');
    return;
  }
  if(dateTo && dateTo<todayStr){
    showToast('Дата выезда не может быть в прошлом');
    return;
  }
  if(dateFrom && dateTo && dateTo<dateFrom){
    showToast('Дата выезда не может быть раньше даты заезда');
    return;
  }

  const filtered=tours.filter(t=>{
    let typeMatch;
    if(typeFilter==='tour'){
      typeMatch=(t.type==='tour'||t.type==='hotel');
    }else{
      typeMatch=(t.type===typeFilter);
    }
    if(!typeMatch) return false;
    if(!query) return true;
    return t.name.toLowerCase().includes(query)
        || t.destination.toLowerCase().includes(query)
        || t.desc.toLowerCase().includes(query);
  });

  if(filtered.length===0){
    searchResults.classList.remove('visible');
    searchResults.innerHTML='';
    openModal('notFoundModal');
    return;
  }

  searchResults.innerHTML='';
  const header=document.createElement('div');
  header.className='search-results-header';
  header.innerHTML=`
    <span class="search-results-title">Найдено туров: ${filtered.length}</span>
    <span class="search-results-count">${typeLabel(activeTab).toLowerCase()}</span>`;
  const grid=document.createElement('div');
  grid.className='search-results-grid';
  filtered.forEach(t=>grid.appendChild(createTourCard(t)));

  searchResults.appendChild(header);
  searchResults.appendChild(grid);
  searchResults.classList.add('visible');
  searchResults.scrollIntoView({behavior:'smooth',block:'nearest'});
}

searchBtn.addEventListener('click',searchTours);
document.getElementById('destination').addEventListener('keydown',e=>{
  if(e.key==='Enter') searchTours();
});

/* ===== ПОИСК ИЗ ШАПКИ / МОБ. МЕНЮ ===== */
const SECTION_KEYWORDS=[
  {keys:['о нас','тимур','шеф','ассоль','команда'],target:'#about'},
  {keys:['направления','популярные','страны','куда'],target:'#directions'},
  {keys:['как это работает','шаги','бронирование','этапы'],target:'#steps'},
  {keys:['контакты','связь','телефон','почта','соцсети'],target:'#contacts'},
  {keys:['туры','путешествия','категории','гастро','круизы'],target:'#categories'}
];

function handleHeaderSearch(rawQuery){
  const query=rawQuery.trim();
  closeMobileMenu();

  if(!query){
    document.getElementById('search').scrollIntoView({behavior:'smooth',block:'start'});
    return;
  }
  const q=query.toLowerCase();

  for(const item of SECTION_KEYWORDS){
    if(item.keys.some(k=>q.includes(k)||k.includes(q))){
      const el=document.querySelector(item.target);
      if(el){
        el.scrollIntoView({behavior:'smooth',block:'start'});
        return;
      }
    }
  }

  const matchesAll=tours.filter(t=>
    t.name.toLowerCase().includes(q) ||
    t.destination.toLowerCase().includes(q) ||
    t.desc.toLowerCase().includes(q)
  );

  document.getElementById('destination').value=query;

  if(matchesAll.length>0){
    const types=matchesAll.map(t=>t.type);
    if(types.includes('tour')) setTab('tour');
    else if(types.includes('sea')) setTab('sea');
    else setTab('river');
  }else{
    setTab('tour');
  }

  document.getElementById('search').scrollIntoView({behavior:'smooth',block:'start'});
  setTimeout(()=>searchTours(),350);
}

document.getElementById('headerSearchForm').addEventListener('submit',e=>{
  e.preventDefault();
  handleHeaderSearch(document.getElementById('headerSearchInput').value);
});
document.getElementById('mobileSearchForm').addEventListener('submit',e=>{
  e.preventDefault();
  handleHeaderSearch(document.getElementById('mobileSearchInput').value);
});

/* ===== МОБИЛЬНОЕ МЕНЮ ===== */
const burgerBtn=document.getElementById('burgerBtn');
const mobileMenu=document.getElementById('mobileMenu');
function closeMobileMenu(){
  mobileMenu.classList.remove('open');
  burgerBtn.setAttribute('aria-expanded','false');
  burgerBtn.textContent='☰';
}
burgerBtn.addEventListener('click',()=>{
  const isOpen=mobileMenu.classList.toggle('open');
  burgerBtn.setAttribute('aria-expanded',String(isOpen));
  burgerBtn.textContent=isOpen?'✕':'☰';
});
mobileMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMobileMenu));

/* ===== ОБУЧЕНИЕ НАВИГАЦИИ (ТУР) ===== */
const TOUR_KEY='assol_tour_done_v1';
const TOUR_STEPS=[
  {selector:'.header-search-form',mobileSelector:'#burgerBtn',title:'Поиск по сайту',text:'Введите страну, город или раздел — например «Тоскана» или «О нас». Поиск сразу подскажет, куда перейти.'},
  {selector:'.nav',mobileSelector:'#burgerBtn',title:'Разделы сайта',text:'Здесь быстрый переход к популярным направлениям, турам, этапам работы, блоку «О нас» и контактам.'},
  {selector:'#search',title:'Подбор тура',text:'Выберите вкладку — туры и отели, морские или речные круизы. Затем укажите даты заезда и выезда и число гостей.'},
  {selector:'#destination',title:'Куда едем?',text:'Напишите страну, город или регион. Если подходящего тура нет в базе, мы покажем сообщение и предложим следить за анонсами в соцсетях.'},
  {selector:'#directions',title:'Популярные направления',text:'Листайте карточки свайпом или стрелками. Нажмите на карточку — откроется форма бронирования.'},
  {selector:'#categories',title:'Категории туров',text:'Клик по категории (гастротуры, морские или речные круизы) переключает вкладку поиска и прокручивает к нему.'},
  {selector:'#about',title:'О нас',text:'Тимур Асланов — шеф-повар и основатель «Ассоль» — рассказывает, как рождаются авторские маршруты.'},
  {selector:'#registerBtn',title:'Регистрация',text:'Создайте аккаунт, чтобы бронировать туры и получать персональные подборки.'}
];

const tourLayer=document.getElementById('tourLayer');
const tourSpot=document.getElementById('tourSpot');
const tourTip=document.getElementById('tourTip');
const tourStepEl=document.getElementById('tourStep');
const tourTitleEl=document.getElementById('tourTitle');
const tourTextEl=document.getElementById('tourText');
const tourNextBtn=document.getElementById('tourNextBtn');

let tourActive=false;
let tourIndex=0;
let tourTarget=null;
let tourRaf=null;

function isElVisible(el){
  if(!el) return false;
  if(el.offsetParent===null && getComputedStyle(el).position!=='fixed') return false;
  const r=el.getBoundingClientRect();
  return r.width>0 && r.height>0;
}

function getStepTarget(step){
  let el=document.querySelector(step.selector);
  if(isElVisible(el)) return el;
  if(step.mobileSelector){
    el=document.querySelector(step.mobileSelector);
    if(isElVisible(el)) return el;
  }
  return null;
}

function nextVisibleIndex(from){
  let i=from;
  while(i<TOUR_STEPS.length && !getStepTarget(TOUR_STEPS[i])) i++;
  return i;
}

function startTour(){
  if(tourActive) return;
  closeMobileMenu();
  tourActive=true;
  tourTarget=null;
  tourLayer.classList.add('active');
  window.addEventListener('resize',scheduleTourReposition);
  window.addEventListener('scroll',scheduleTourReposition,true);
  showTourStep(0);
}

function endTour(markDone){
  if(!tourActive) return;
  tourActive=false;
  tourTarget=null;
  tourLayer.classList.remove('active');
  window.removeEventListener('resize',scheduleTourReposition);
  window.removeEventListener('scroll',scheduleTourReposition,true);
  if(tourRaf){cancelAnimationFrame(tourRaf);tourRaf=null;}
  if(markDone){
    try{localStorage.setItem(TOUR_KEY,'1');}catch(e){}
  }
}

function scheduleTourReposition(){
  if(!tourActive||!tourTarget) return;
  if(tourRaf) return;
  tourRaf=requestAnimationFrame(()=>{
    tourRaf=null;
    tourSpot.style.transition='none';
    positionTour(tourTarget);
  });
}

function positionTour(target){
  if(!target) return;
  const rect=target.getBoundingClientRect();
  const pad=8;
  const spotTop=rect.top-pad;
  const spotLeft=rect.left-pad;
  const spotW=rect.width+pad*2;
  const spotH=rect.height+pad*2;

  tourSpot.style.top=spotTop+'px';
  tourSpot.style.left=spotLeft+'px';
  tourSpot.style.width=spotW+'px';
  tourSpot.style.height=spotH+'px';

  const tipW=tourTip.offsetWidth||320;
  const tipH=tourTip.offsetHeight||170;
  const vw=window.innerWidth;
  const vh=window.innerHeight;
  const margin=12;

  let top;
  if(spotTop+spotH+margin+tipH<=vh-8){
    top=spotTop+spotH+margin;
  }else if(spotTop-margin-tipH>=8){
    top=spotTop-margin-tipH;
  }else{
    top=Math.max(8,Math.min(vh-tipH-8,(vh-tipH)/2));
  }

  let left=spotLeft+spotW/2-tipW/2;
  left=Math.max(margin,Math.min(vw-tipW-margin,left));

  tourTip.style.top=top+'px';
  tourTip.style.left=left+'px';
}

function showTourStep(i){
  i=nextVisibleIndex(i);
  if(i>=TOUR_STEPS.length){ endTour(true); return; }
  tourIndex=i;
  const step=TOUR_STEPS[i];
  const target=getStepTarget(step);
  tourTarget=target;

  tourStepEl.textContent=`Шаг ${i+1} из ${TOUR_STEPS.length}`;
  tourTitleEl.textContent=step.title;
  tourTextEl.textContent=step.text;
  const isLast=nextVisibleIndex(i+1)>=TOUR_STEPS.length;
  tourNextBtn.textContent=isLast?'Готово':'Далее';

  tourTip.style.opacity='0';

  const rect=target.getBoundingClientRect();
  const inHeader=!!target.closest('.header');
  const needScroll=!inHeader && (rect.top<90 || rect.bottom>window.innerHeight-140);

  if(needScroll){
    tourSpot.style.transition='none';
    target.scrollIntoView({behavior:'smooth',block:'center'});
    setTimeout(()=>{
      if(!tourActive||tourTarget!==target) return;
      tourSpot.style.transition='all .35s cubic-bezier(.22,1,.36,1)';
      positionTour(target);
      tourTip.style.opacity='1';
    },460);
  }else{
    tourSpot.style.transition='all .4s cubic-bezier(.22,1,.36,1)';
    positionTour(target);
    requestAnimationFrame(()=>{
      if(tourActive&&tourTarget===target) tourTip.style.opacity='1';
    });
  }
}

tourNextBtn.addEventListener('click',()=>{
  const next=nextVisibleIndex(tourIndex+1);
  if(next>=TOUR_STEPS.length){ endTour(true); }
  else{ showTourStep(next); }
});
document.getElementById('tourClose').addEventListener('click',()=>endTour(true));
document.getElementById('tourSkip').addEventListener('click',()=>endTour(true));

document.getElementById('helpBtn').addEventListener('click',()=>startTour());
document.getElementById('mobileHelpBtn').addEventListener('click',()=>{
  closeMobileMenu();
  startTour();
});

/* ===== МОДАЛКИ ===== */
function openModal(id){
  document.getElementById(id).classList.add('active');
  document.body.style.overflow='hidden';
}
function closeModal(id){
  document.getElementById(id).classList.remove('active');
  document.body.style.overflow='';
}
document.querySelectorAll('.modal-overlay').forEach(overlay=>{
  overlay.addEventListener('click',e=>{
    if(e.target===overlay) closeModal(overlay.id);
  });
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(tourActive){ endTour(true); return; }
    document.querySelectorAll('.modal-overlay.active').forEach(m=>closeModal(m.id));
    closeMobileMenu();
  }
});

/* ===== БРОНИРОВАНИЕ ===== */
function openBooking(tour){
  document.getElementById('bookingTourName').textContent=tour.name;
  document.getElementById('bookingMeta').textContent=
    `${tour.destination} · ${tour.duration} дней · ${formatPrice(tour.price)} за человека`;
  openModal('bookingModal');
}
document.getElementById('bookingForm').addEventListener('submit',e=>{
  e.preventDefault();
  const form=e.target;
  closeModal('bookingModal');
  setTimeout(()=>openModal('successModal'),220);
  form.reset();
});

/* ===== РЕГИСТРАЦИЯ ===== */
document.getElementById('registerBtn').addEventListener('click',()=>{
  closeMobileMenu();
  openModal('registerModal');
});
document.getElementById('registerForm').addEventListener('submit',e=>{
  e.preventDefault();
  const form=e.target;
  closeModal('registerModal');
  showToast('Вы успешно зарегистрированы! Добро пожаловать в «Ассоль» ✨');
  form.reset();
});

/* ===== ПЕРЕХОД К ПОИСКУ ===== */
function goToSearch(){
  document.getElementById('search').scrollIntoView({behavior:'smooth',block:'start'});
  setTimeout(()=>document.getElementById('destination').focus({preventScroll:true}),500);
}
document.getElementById('allDirectionsBtn').addEventListener('click',()=>{setTab('tour');goToSearch();});
document.getElementById('allToursBtn').addEventListener('click',()=>{setTab('tour');goToSearch();});
document.querySelectorAll('.cat-card').forEach(card=>{
  card.addEventListener('click',()=>{setTab(card.dataset.cat);goToSearch();});
});

/* ===== REVEAL ПРИ СКРОЛЛЕ ===== */
const observer=new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
},{threshold:.1,rootMargin:'0px 0px -50px 0px'});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

/* ===== ТЕНЬ ХЕДЕРА ПРИ СКРОЛЛЕ ===== */
const header=document.getElementById('header');
window.addEventListener('scroll',()=>{
  header.style.boxShadow=window.scrollY>20?'0 4px 20px rgba(25,59,70,.06)':'none';
});

/* ===== ИНИЦИАЛИЗАЦИЯ ===== */
initDateInputs();

/* Автозапуск обучения при первом визите */
try{
  const done=localStorage.getItem(TOUR_KEY);
  if(!done){
    setTimeout(()=>{
      if(tourActive) return;
      if(document.querySelector('.modal-overlay.active')) return;
      startTour();
    },900);
  }
}catch(e){}
