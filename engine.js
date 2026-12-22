export const duration = 45000;
export function round(start) {
  return {start, last:start, angle:0, target:125, direction:1, hits:0, misses:0,
    perfect:0, streak:0, best:0, score:0, lock:start, left:duration, width:31};
}
export function advance(s, now) {
  const elapsed = Math.min(duration, now - s.start);
  const dt = elapsed - (s.last - s.start);
  if (dt <= 0) return;
  const t = elapsed / duration;
  const avg = (elapsed - dt / 2) / duration;
  s.angle = (s.angle + s.direction * dt * (.166 + .116 * avg)) % 360;
  s.target = (s.target - s.direction * dt * .022) % 360;
  s.width = 31 - 11*t;
  s.last = s.start + elapsed;
  s.left = duration - elapsed;
}
export function launch(s, now) {
  advance(s, now);
  if (!s.left || now < s.lock) return;
  const delta = Math.abs(((s.angle - s.target) % 360 + 540) % 360 - 180);
  const hit = delta <= s.width;
  const perfect = delta <= s.width * .29;
  s.lock = now + (hit ? 140 : 430);
  if (!hit) {
    s.streak = 0;
    s.misses++;
    return 'Miss';
  }
  s.hits++;
  if (perfect) s.perfect++;
  s.best = Math.max(s.best, ++s.streak);
  const points = (perfect ? 200 : 100) + Math.min(10,s.streak - 1)*10;
  s.score += points;
  if (s.hits % 4 === 0) s.direction *= -1;
  s.target = s.angle + s.direction * [133,202,102,170,228,120,186][s.hits%7];
  return (perfect ? 'Perfect' : 'Pass') + ' +' + points;
}
export function rank(rows, entry) {
  return [...rows, entry].sort((a,b)=>b.score-a.score || b.perfect-a.perfect).slice(0,8);
}
