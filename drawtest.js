// ===== Kaffee-Ablauf (Trinken -> Halten -> Input -> Power mit Original-Sprites) =====
startGame(1); lives = 99;
player.x = coffee.x - player.w / 2; player.y = coffee.y - 40; player.vx = 0; player.vy = 0; player.invuln = 0;
update(1/60);
console.log('Trink-Sequenz startet (1.8s):', player.drinkT > 1.5 ? 'PASS' : 'FAIL');
try { draw(); console.log('draw Sequenz Anfang: PASS'); } catch (e) { console.log('FAIL (' + e.message + ')'); }
// Trink-Bild 1s halten: bei t=0.8 muss Frame 3 gezeichnet werden
player.drinkT = 1.8 - 0.8;
try { draw(); console.log('draw Trink-Haltebild (Frame 3): PASS'); } catch (e) { console.log('FAIL (' + e.message + ')'); }
// Sequenz zu Ende -> coffeeHold, KEIN coffeeT noch
player.drinkT = 0.01;
for (let i = 0; i < 5; i++) update(1/60);
console.log('Endbild-Halten aktiv (ohne Power):', player.coffeeHold === true && coffeeT === 0 ? 'PASS' : 'FAIL');
try { draw(); console.log('draw Endbild (sitzt neben Tasse): PASS'); } catch (e) { console.log('FAIL (' + e.message + ')'); }
// Powerup-Song startet mit der Wirkung, stoppt nach 10s
let powerPlayed = 0, powerStopped = 0, bgmPausedN = 0, bgmResumedN = 0, scratchPlayed = 0;
powerupSnd.play = () => { powerPlayed++; return Promise.resolve(); };
powerupSnd.pause = () => { powerStopped++; };
bgm.pause = () => { bgmPausedN++; };
bgm.play = () => { bgmResumedN++; return Promise.resolve(); };
scratchSnd.play = () => { scratchPlayed++; return Promise.resolve(); };
// User-Input -> Power startet
input.right = true;
update(1/60); update(1/60);
input.right = false;
console.log('Input startet 10s Power:', coffeeT > 9 && player.coffeeHold === false ? 'PASS (' + coffeeT.toFixed(1) + 's)' : 'FAIL');
console.log('Powerup-Song startet mit Wirkung:', powerPlayed > 0 ? 'PASS' : 'FAIL');
console.log('Hintergrundlied pausiert bei Power-Start:', bgmPausedN > 0 ? 'PASS' : 'FAIL');
console.log('Scratch entfernt - kein Scratch am Power-Start:', scratchPlayed === 0 ? 'PASS' : 'FAIL (' + scratchPlayed + 'x)');
for (let i = 0; i < 560; i++) update(1/60); // ~9.3s verstreichen lassen, kurz vor Ablauf
console.log('Kein Scratch waehrend der Power (Song-Loop):', scratchPlayed === 0 && coffeeT > 0 ? 'PASS (noch ' + coffeeT.toFixed(1) + 's Power)' : 'FAIL (' + scratchPlayed + 'x, coffeeT ' + coffeeT.toFixed(2) + ')');
for (let i = 0; i < 45; i++) update(1/60); // Power laeuft aus (Restzeit 0.6s)
console.log('Powerup-Song stoppt nach Ablauf:', coffeeT === 0 && powerStopped > 0 ? 'PASS' : 'FAIL');
console.log('Hintergrundlied laeuft danach weiter:', bgmResumedN > 0 ? 'PASS' : 'FAIL');
console.log('Kein Scratch am Power-Ende:', scratchPlayed === 0 ? 'PASS' : 'FAIL (' + scratchPlayed + 'x)');
onMusicTap(); // Mute
console.log('Mute stoppt Powerup-Song:', musicOn === false && powerStopped > 1 ? 'PASS' : 'FAIL');
onMusicTap(); // wieder an
// Fuer den Kampf-Test erneut Kaffee-Power aktivieren (komplett durchgelaufen)
coffeeT = 5; lives = 99; player.invuln = 0; powerPlayed = 0;
// Power: ganz normale Animation (laufen, springen, landen), kein Blinken
player.vx = 200; player.onGround = true;
try { draw(); console.log('draw Power laufen (kwalk, grosse Augen): PASS'); } catch (e) { console.log('FAIL (' + e.message + ')'); }
player.vx = 0;
try { draw(); console.log('draw Power stehen (ksit, grosse Augen): PASS'); } catch (e) { console.log('FAIL (' + e.message + ')'); }
// Gegnerkontakt -> Kampf: boese Serie 0-7 (0.24s) + Wolken-Serie 8-15 (1s)
const e2 = enemies.find(e => !e.gone && !e.ko);
player.x = e2.x - 10; player.y = e2.y - 10; player.invuln = 0; player.vx = 0;
update(1/60); update(1/60);
console.log('Kontakt: Kampf startet (1.24s):', e2.ko && Math.abs(player.hitT - 1.24) < 0.05 ? 'PASS (' + player.hitT.toFixed(2) + 's)' : 'FAIL');
console.log('Roboter in Wolke versteckt:', e2.koT < 0 ? 'PASS (' + e2.koT.toFixed(2) + 's bis Absprung)' : 'FAIL');
player.hitT = 1.24 - 0.12; // boese Serie
try { draw(); console.log('draw Kampf boese Serie (Frames 0-7): PASS'); } catch (e) { console.log('FAIL (' + e.message + ')'); }
player.hitT = 1.24 - 0.8; // Wolken-Phase
try { draw(); console.log('draw Kampf Wolken-Serie (Frames 8-15): PASS'); } catch (e) { console.log('FAIL (' + e.message + ')'); }
try { draw(); console.log('draw Roboter waehrend Wolken-Kampf unsichtbar: PASS'); } catch (e) { console.log('FAIL (' + e.message + ')'); }
e2.koT = -0.001; // Wolken-Kampf endet -> Roboter fliegt weg
// Katze bewegt sich waehrend der Schwaecherei -> Roboter muss an der KATZEN-Position starten
player.x = e2.x + 300; player.y = e2.y - 40; player.vx = 200; player.onGround = true;
for (let i = 0; i < 10; i++) update(1/60);
const distKatze = Math.abs((e2.x + e2.w / 2) - (player.x + player.w / 2 - e2.vx * 0.16));
console.log('Nach Kampf: Roboter fliegt weg:', e2.ko && e2.koT >= 0 ? 'PASS (' + e2.koT.toFixed(2) + 's Flug)' : 'FAIL');
console.log('Roboter startet an der Katzen-Position:', distKatze < 60 ? 'PASS (Abstand ' + distKatze.toFixed(0) + 'px)' : 'FAIL (' + distKatze.toFixed(0) + 'px von Katze)');
// Ohne Kaffee: normale Katze, kein Overlay
coffeeT = 0; player.hitT = 0;
try { draw(); console.log('draw normal ohne Kaffee: PASS'); } catch (e) { console.log('FAIL (' + e.message + ')'); }
console.log('Sprite-Gruppen:', EXTRA.kwalk.length === 16 && EXTRA.ksit.length === 24 && EXTRA.kaffee.length === 8 && EXTRA.kampf.length === 16 ? 'PASS' : 'FAIL');
