// ===== Crash-Regression: draw() in allen Kaffee-Zustaenden =====
// (Fing den 'drawExtraCat is not defined'-Absturz vom 02.12.)
startGame(1); lives = 99;
player.drinkT = 0.5; state = 'play';
try { draw(); console.log('draw waehrend TRINKEN: PASS'); } catch (e) { console.log('draw waehrend TRINKEN: FAIL (' + e.message + ')'); }
player.drinkT = 0; coffeeT = 5;
try { draw(); console.log('draw mit KAFFEE-POWER (Boden): PASS'); } catch (e) { console.log('draw mit KAFFEE-POWER: FAIL (' + e.message + ')'); }
player.onGround = false; player.y = 400;
try { draw(); console.log('draw mit KAFFEE-POWER (Luft): PASS'); } catch (e) { console.log('draw Luft: FAIL (' + e.message + ')'); }
player.onGround = true; coffeeT = 0;
// Level 1 mit Maschine
startGame(); lives = 99;
console.log('L1-Maschine vorhanden:', coffee && !coffee.used ? 'PASS' : 'FAIL');
try { draw(); console.log('draw L1 mit Maschine: PASS'); } catch (e) { console.log('draw L1: FAIL (' + e.message + ')'); }
// L1-Kaffee komplett durchspielen
player.x = coffee.x - player.w / 2; player.y = coffee.y - 40; player.vx = 0; player.vy = 0; player.invuln = 0;
update(1/60);
console.log('L1: Trinkphase startet:', player.drinkT > 0 ? 'PASS' : 'FAIL');
for (let i = 0; i < 70; i++) update(1/60);
console.log('L1: 10s Power nach Trinken:', coffeeT > 9 ? 'PASS' : 'FAIL');
try { draw(); console.log('L1 draw mit Power: PASS'); } catch (e) { console.log('L1 draw Power: FAIL (' + e.message + ')'); }
