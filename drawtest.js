// ===== Draw-Regression: alle Kaffee-/Kampf-Zustaende =====
startGame(1); lives = 99;
player.drinkT = 0.5; state = 'play';
try { draw(); console.log('draw TRINKEN: PASS'); } catch (e) { console.log('draw TRINKEN: FAIL (' + e.message + ')'); }
player.drinkT = 0; coffeeT = 5;
try { draw(); console.log('draw Kaffee normal (grosse Augen): PASS'); } catch (e) { console.log('FAIL (' + e.message + ')'); }
player.hitT = 0.3;
try { draw(); console.log('draw Kampf-Flash (hitT): PASS'); } catch (e) { console.log('FAIL (' + e.message + ')'); }
player.hitT = 0; coffeeT = 0;
try { draw(); console.log('draw normal ohne Kaffee: PASS'); } catch (e) { console.log('FAIL (' + e.message + ')'); }
// Hit-Animation beim Gegnerkontakt
startGame(1); lives = 99;
player.x = coffee.x - player.w / 2; player.y = coffee.y - 40; player.vx = 0; player.vy = 0; player.invuln = 0;
update(1/60);
for (let i = 0; i < 70; i++) update(1/60);
const e2 = enemies.find(e => !e.gone && !e.ko);
player.x = e2.x - 10; player.y = e2.y - 10; player.vx = 0; player.vy = 0; player.invuln = 0;
update(1/60); update(1/60);
console.log('Kontakt-KO loest Kampf-Flash aus:', e2.ko && player.hitT > 0 ? 'PASS (hitT=' + player.hitT.toFixed(2) + ')' : 'FAIL');
try { draw(); console.log('draw nach Treffer: PASS'); } catch (e) { console.log('FAIL (' + e.message + ')'); }
for (let i = 0; i < 40; i++) update(1/60);
console.log('Kampf-Flash nach 0.45s vorbei:', player.hitT <= 0 ? 'PASS' : 'FAIL');
console.log('Kaffee laeuft weiter (10s):', coffeeT > 5 ? 'PASS (' + coffeeT.toFixed(1) + 's)' : 'PRUEFEN');
