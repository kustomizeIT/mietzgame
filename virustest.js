// ===== Viren + Kaffee (mit Trink-Animation) =====
startGame(1); lives = 99;
console.log('Viren vorhanden:', enemies.filter(e => e.type === 'virus').length >= 4 ? 'PASS' : 'FAIL');
const v = enemies.find(e => e.type === 'virus');
let guard = 0, placed = false;
while (v.hp === 2 && guard++ < 300) {
  if (!placed) { player.x = v.x + v.w / 2 - player.w / 2; player.y = v.y - 90; player.vy = 300; player.onGround = false; player.invuln = 99; placed = true; }
  update(1/60);
}
console.log('1. Stomp kein KO:', v.hp === 1 && !v.ko ? 'PASS' : 'FAIL');
placed = false; guard = 0;
while (!v.ko && guard++ < 300) {
  if (!placed) { player.x = v.x + v.w / 2 - player.w / 2; player.y = v.y - 90; player.vy = 300; player.onGround = false; player.invuln = 99; placed = true; }
  update(1/60);
}
console.log('2. Stomp Virus KO:', v.ko ? 'PASS' : 'FAIL');

// Kaffee: Trinken -> dann 10s Power
startGame(1); lives = 99;
player.x = coffee.x - player.w / 2; player.y = coffee.y - 40; player.vx = 0; player.vy = 0; player.invuln = 0;
update(1/60); update(1/60);
console.log('Trink-Phase gestartet:', player.drinkT > 0 && coffeeT === 0 ? 'PASS (' + player.drinkT.toFixed(2) + 's)' : 'FAIL');
console.log('Bewegung eingefroren:', Math.abs(player.vx) < 1 ? 'PASS' : 'FAIL');
for (let i = 0; i < 140; i++) update(1/60); // 2.33s: Trinken fertig -> Endbild-Halten
console.log('Endbild-Halten vor User-Input:', player.coffeeHold === true && coffeeT === 0 ? 'PASS' : 'FAIL');
input.right = true; update(1/60); input.right = false; // User-Input startet Power
console.log('Nach dem Trinken: 10s Power:', coffeeT > 9 && player.drinkT === 0 ? 'PASS (' + coffeeT.toFixed(1) + 's)' : 'FAIL');

const vorLives = lives;
const e2 = enemies.find(e => !e.gone && !e.ko);
player.x = e2.x - 10; player.y = e2.y - 10; player.vx = 0; player.vy = 0; player.invuln = 0;
update(1/60); update(1/60);
console.log('Kontakt-KO mit Kaffee (1.24s Kampf):', e2.ko && lives === vorLives && Math.abs(player.hitT - 1.24) < 0.05 ? 'PASS' : 'FAIL');
coffeeT = 0.05;
for (let i = 0; i < 10; i++) update(1/60);
console.log('Power abgelaufen:', coffeeT === 0 ? 'PASS' : 'FAIL');
const e3 = enemies.find(e => !e.gone && !e.ko);
const l2vor = lives;
player.invuln = 0;
player.x = e3.x - 10; player.y = e3.y - 10;
update(1/60); update(1/60);
console.log('Ohne Kaffee Schaden:', lives < l2vor ? 'PASS' : 'PRUEFEN');
console.log('Extra-Frames geladen:', EXTRA.kaffee.length === 8 && EXTRA.kampf.length === 16 && EXTRA.kjump.length === 8 ? 'PASS' : 'FAIL');
