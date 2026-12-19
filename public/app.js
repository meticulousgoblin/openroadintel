(() => {
  'use strict';
  const form = document.querySelector('#tripForm');
  const body = document.querySelector('#resultBody');
  const tag = document.querySelector('#resultTag');
  const actions = document.querySelector('#resultActions');
  const submit = document.querySelector('#generate');
  let lastPlan = '';
  document.querySelector('#year').textContent = String(new Date().getFullYear());

  function outline(trip) {
    const interests = trip.interests.length ? trip.interests.join(', ') : 'a variety of sights';
    const lines = [
      `ROUTE BRIEF: ${trip.origin} → ${trip.destination}`,
      `${trip.days} days  |  ${trip.pace} pace  |  Interests: ${interests}`,
      '',
      'STARTER OUTLINE (not an AI-generated itinerary)',
      'The AI service is not configured or currently unavailable. Here is an editable structure you can still use:',
      ''
    ];
    for (let day = 1; day <= trip.days; day++) {
      let focus = day === 1 ? 'Departure and first discoveries' : day === trip.days ? 'Final stretch and arrival' : `Explore an interesting stop along the way`;
      lines.push(`DAY ${day} — ${focus}`);
      lines.push('• Choose a realistic driving segment using a navigation app.');
      lines.push('• Search for a well-reviewed stop connected to your interests.');
      lines.push('• Check opening times, road conditions, fees, and lodging.');
      lines.push('');
    }
    if (trip.notes) lines.push(`YOUR NOTES: ${trip.notes}`, '');
    lines.push('Tip: Enable the Cloudflare Workers AI binding named AI to get location-aware suggestions. Always verify the results before travel.');
    return lines.join('\n');
  }

  function show(text, status) {
    lastPlan = text;
    body.replaceChildren();
    body.classList.add('has-plan');
    const el = document.createElement('div');
    el.className = 'plan-text';
    el.textContent = text;
    body.append(el);
    tag.textContent = status;
    actions.hidden = false;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const trip = {
      origin: String(data.get('origin')).trim().slice(0, 80),
      destination: String(data.get('destination')).trim().slice(0, 80),
      days: Number(data.get('days')),
      pace: String(data.get('pace')),
      interests: data.getAll('interest').map(String).slice(0, 6),
      notes: String(data.get('notes') || '').trim().slice(0, 500)
    };
    if (!trip.origin || !trip.destination) return;
    submit.disabled = true;
    submit.firstChild.textContent = 'BUILDING ROUTE... ';
    tag.textContent = 'WORKING';
    try {
      const response = await fetch('/api/plan', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(trip) });
      if (!response.ok) throw new Error(`API unavailable (${response.status})`);
      const payload = await response.json();
      if (!payload.plan || typeof payload.plan !== 'string') throw new Error('Empty response');
      show(payload.plan, 'AI ROUTE BRIEF');
    } catch (_err) {
      show(outline(trip), 'STARTER MODE');
    } finally {
      submit.disabled = false;
      submit.firstChild.textContent = 'GENERATE MY ROAD TRIP ';
    }
  });
  document.querySelector('#copyBtn').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(lastPlan); document.querySelector('#copyBtn').textContent = 'COPIED ✓'; }
    catch { document.querySelector('#copyBtn').textContent = 'SELECT TEXT TO COPY'; }
    setTimeout(() => {document.querySelector('#copyBtn').textContent = 'COPY BRIEF ↗';}, 2200);
  });
  document.querySelector('#printBtn').addEventListener('click', () => window.print());
})();