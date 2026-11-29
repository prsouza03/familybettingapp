const r = await fetch('https://ocofvhvilspvibnkyumg.supabase.co/functions/v1/update-results', {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ day: '2026-11-28' }),
});
console.log('FN', r.status, (await r.text()).slice(0, 600));
