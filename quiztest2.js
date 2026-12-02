// ===== Quiz-Tests: Checkpoints statt Roboter-Zwang =====
startGame(); lives = 99;
console.log('Checkpoints L1 vorhanden:', checkpoints.length >= 5 ? 'PASS (' + checkpoints.length + ')' : 'FAIL');
const diffs = quizPool.slice(0, 6).map(q => q.diff[0]);
console.log('Balance L/M-Rotation:', JSON.stringify(diffs) === JSON.stringify(['L','M','L','M','L','M']) ? 'PASS (' + diffs.join(',') + ')' : 'PRUEFEN (' + diffs.join(',') + ')');
const ids = quizPool.map(q => q.id);
console.log('Pool 50 eindeutig:', new Set(ids).size === 50 ? 'PASS' : 'FAIL');

// Roboter-Sprung: KEIN Quiz mehr
const e1 = enemies[0];
player.x = e1.x; player.y = e1.y - 150; player.vx = 0; player.vy = 0; player.onGround = false; player.invuln = 0;
for (let i = 0; i < 200; i++) { update(1/60); if (e1.ko) break; }
console.log('Roboter KO ohne Quiz:', e1.ko && state === 'play' ? 'PASS' : 'FAIL (state=' + state + ')');

// Checkpoint 1: Sprung in die Kugel -> Quiz
const cp1 = checkpoints[0];
player.x = cp1.x - player.w / 2; player.y = cp1.y - player.h / 2; player.vx = 0; player.vy = 0; player.invuln = 0;
for (let i = 0; i < 10; i++) update(1/60);
console.log('Checkpoint oeffnet Quiz:', state === 'quiz' ? 'PASS' : 'FAIL');
console.log('Kugel verbraucht:', cp1.taken ? 'PASS' : 'FAIL');
console.log('quizMap 3 eindeutige Optionen:', quizMap.length === 3 && new Set(quizMap).size === 3 ? 'PASS' : 'FAIL (doppelte!)');
console.log('quizMap enthaelt Antwort:', quizMap.includes(quizQ.a) ? 'PASS' : 'FAIL');
console.log('Countdown 25s:', quizT > 24 ? 'PASS (' + quizT.toFixed(1) + ')' : 'FAIL');
const ci = quizMap.indexOf(quizQ.a);
resolveQuiz(ci);
console.log('Richtig = 6 Punkte (1+5):', bonus === 6 ? 'PASS' : 'FAIL (' + bonus + ')');
closeQuiz();
console.log('state play:', state === 'play' ? 'PASS' : 'FAIL');
console.log('Timer laeuft:', runTime > 0 ? 'PASS' : 'FAIL');
saveHS('Testkatze');
console.log('Highscore:', getHS().length === 1 && getHS()[0].name === 'Testkatze' ? 'PASS' : 'FAIL');

// Checkpoint 2: Timeout zaehlt
const cp2 = checkpoints[1];
player.x = cp2.x - player.w / 2; player.y = cp2.y - player.h / 2; player.vx = 0; player.vy = 0; player.invuln = 0;
for (let i = 0; i < 10; i++) update(1/60);
console.log('Zweiter Checkpoint oeffnet Quiz:', state === 'quiz' ? 'PASS' : 'FAIL');
quizT = 0.01; for (let k = 0; k < 3; k++) update(1/60);
console.log('Timeout gezaehlt:', quizTotal === 2 && quizRight === 1 ? 'PASS' : 'FAIL');
closeQuiz();
console.log('Musik-Objekt da:', typeof bgm !== 'undefined' && bgm.loop === true && bgm.volume === 0.15 ? 'PASS' : 'FAIL');
// REGRESSION: Gerenderte Optionen duerfen nie 'undefined' sein
startGame(); lives = 99;
const cp3 = checkpoints[2];
player.x = cp3.x - player.w / 2; player.y = cp3.y - player.h / 2; player.vx = 0; player.vy = 0; player.invuln = 0;
for (let i = 0; i < 10; i++) update(1/60);
console.log('Dritter Checkpoint:', state === 'quiz' ? 'PASS' : 'FAIL');
console.log('Alle 3 Optionen sind Texte:', quizMap.every(o => typeof o === 'string' && o.length > 0) ? 'PASS' : 'FAIL');
console.log('Optionen stammen aus der Frage:', quizMap.every(o => quizQ.opts.includes(o)) ? 'PASS' : 'FAIL');
closeQuiz();
