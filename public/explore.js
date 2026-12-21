(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  $('year').textContent = new Date().getFullYear();
  if (!window.L) { $('status').textContent = 'The Leaflet map library could not load. Check your network or content blockers.'; return; }
  const map = L.map('map', {scrollWheelZoom: false}).setView([37.4, -99.3], 4);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
  const pinLayer = L.layerGroup().addTo(map);
  let places = [], active = new Set(), pins = new Map();
  const safeWebsite = (text) => { try { const u = new URL(text); return ['https:', 'http:'].includes(u.protocol) ? u.href : null; } catch { return null; } };
  const valid = (p) => p && typeof p.name === 'string' && Number.isFinite(Number(p.lat)) && Number.isFinite(Number(p.lng)) && Math.abs(Number(p.lat)) <= 90 && Math.abs(Number(p.lng)) <= 180;
  const tags = (p) => Array.isArray(p.interests) ? p.interests.filter(i => typeof i === 'string') : [];
  const create = (tag, cls, text) => { const el = document.createElement(tag); if(cls) el.className=cls; if (text !== undefined) el.textContent=text; return el; };
  function labels() {
    const area = $('filters'); area.replaceChildren();
    const interests = [...new Set(places.flatMap(tags))].sort();
    interests.forEach((interest) => {
      const b=create('button','',interest); b.type='button'; b.setAttribute('aria-pressed',String(active.has(interest)));
      b.addEventListener('click',() => { active.has(interest) ? active.delete(interest) : active.add(interest); labels(); render(false); }); area.append(b);
    });
  }
  function render(autoFit) {
    const query=$('search').value.trim().toLowerCase();
    const filtered=places.filter(p => (!query || [p.name,p.state,p.description,...tags(p)].join(' ').toLowerCase().includes(query)) && (!active.size || tags(p).some(t=>active.has(t))));
    $('count').textContent=`${filtered.length} of ${places.length} stops`;
    $('placesList').replaceChildren(); pinLayer.clearLayers(); pins.clear();
    const points=[];
    filtered.forEach(p => {
      const position=[Number(p.lat),Number(p.lng)]; points.push(position);
      const marker=L.marker(position).addTo(pinLayer); pins.set(p.id,marker);
      const popup=create('div'); popup.append(create('strong','',p.name));
      popup.append(create('p','',`${p.state || ''} · ${p.description || ''}`));
      const link=safeWebsite(p.url); if(link){const a=create('a','','OFFICIAL SITE ↗');a.href=link;a.target='_blank';a.rel='noopener noreferrer';popup.append(a);}
      marker.bindPopup(popup);
      const card=create('button','place');card.type='button';card.append(create('strong','',p.name));card.append(create('small','',p.state || ''));
      card.append(create('span','',p.description || ''));card.append(create('div','tags',tags(p).join('  /  ')));
      card.addEventListener('click',()=>{map.setView(position,9);marker.openPopup();document.getElementById('map').scrollIntoView({behavior:'smooth',block:'nearest'});});
      $('placesList').append(card);
    });
    if (!filtered.length) $('placesList').append(create('p','', 'No places match. Try clearing a filter.'));
    if (autoFit && points.length) map.fitBounds(L.latLngBounds(points).pad(.15),{maxZoom:6});
  }
  $('search').addEventListener('input',()=>render(false));
  $('reset').addEventListener('click',()=>{active.clear();$('search').value='';labels();render(true);});
  (async()=>{
    try {
      const response=await fetch('/api/places', {headers:{Accept:'application/json'}});
      if(!response.ok)throw Error(`HTTP ${response.status}`);
      const payload=await response.json();
      places=Array.isArray(payload.places)?payload.places.filter(valid).slice(0,500):[];
      $('datasource').textContent=payload.source==='d1'?'LIVE DATABASE: CLOUDFLARE D1':'STARTER DATASET: STATIC JSON (CONNECT D1 TO EDIT LIVE)';
      labels();render(true);
      $('status').textContent=places.length?'Select any interest to filter the map. Enable scroll-wheel zoom with a map click, or use + and −.':'No places found. Seed your D1 database or supply the starter dataset.';
    } catch(e) {
      $('status').textContent='Could not load the places database. Check /api/places and your deployment. '+e.message;
      $('count').textContent='Unavailable';
    }
  })();
})();