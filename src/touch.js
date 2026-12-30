// Kontrol sentuh: joystick kiri, geser kanan untuk melihat, tombol aksi.
export const touch = { on: false, x: 0, y: 0, run: false };
export function setupTouch({ look, jump, act, pause, active }) {
  const $ = id => document.getElementById(id), area = $('tc'), base = $('js'), knob = $('jk'); let R = 70, jid = null, lid = null, ox = 0, oy = 0, lx = 0, ly = 0;
  const end = () => { jid = null; touch.x = touch.y = 0; touch.run = false; knob.style.transform = ''; base.classList.remove('on', 'run'); base.style.left = base.style.top = ''; };
  area.addEventListener('pointerdown', e => { if (!active() || e.target !== area) return; e.preventDefault(); R = base.offsetWidth / 2 || 70; if (e.clientX < innerWidth * .48 && jid === null) { jid = e.pointerId; ox = Math.max(R + 14, e.clientX); oy = Math.min(innerHeight - R - 14, Math.max(R + 14, e.clientY)); base.style.left = ox + 'px'; base.style.top = oy + 'px'; base.classList.add('on'); } else if (lid === null) { lid = e.pointerId; lx = e.clientX; ly = e.clientY; } try { area.setPointerCapture(e.pointerId); } catch { } });
  area.addEventListener('pointermove', e => { if (e.pointerId === jid) { let x = (e.clientX - ox) / R, y = (e.clientY - oy) / R; const l = Math.hypot(x, y); touch.run = l > 1.12; if (l > 1) { x /= l; y /= l; } knob.style.transform = `translate(${x * R}px,${y * R}px)`; base.classList.toggle('run', touch.run); const m = Math.hypot(x, y) < .16; touch.x = m ? 0 : x; touch.y = m ? 0 : y; } else if (e.pointerId === lid) { look(e.clientX - lx, e.clientY - ly); lx = e.clientX; ly = e.clientY; } });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) area.addEventListener(t, e => { if (e.pointerId === jid) end(); if (e.pointerId === lid) lid = null; });
  const btn = (id, f) => $(id).addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (active()) f(); }); btn('bj', jump); btn('be', act); btn('pr', act); btn('bp', pause); addEventListener('contextmenu', e => { if (touch.on) e.preventDefault(); }); touch.reset = () => { end(); lid = null; };
}
export const looksMobile = () => matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 900;
export function goFull() { const d = document.documentElement; try { const p = (d.requestFullscreen || d.webkitRequestFullscreen)?.call(d); Promise.resolve(p).catch(() => { }); } catch { } }
