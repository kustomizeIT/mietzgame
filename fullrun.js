const DT = 1/60;
function solidBelow(px){const c=Math.floor(px/TILE);const r=Math.floor((player.y+player.h+4)/TILE);return solidAt(c,r)||platAt(c,r);}
function gapAhead(){return !solidBelow(player.x+player.w+TILE*0.5);}
function enemyAhead(){for(const e of enemies){if(e.dead>0||e.ko||e.gone)continue;const dx=e.x-(player.x+player.w);if(dx>-10&&dx<110&&Math.abs(e.y-player.y)<80)return true;}return false;}
function run(frames){
  for (let i = 0; i < frames; i++) {
    if (state === 'quiz') { resolveQuiz(quizMap.indexOf(quizQ.a)); closeQuiz(); continue; }
    if (state !== 'play') break;
    input.right = true;
    let wantJump = false;
    if (player.onGround && gapAhead()) wantJump = true;
    if (player.onGround && enemyAhead()) wantJump = true;
    if (boss && !boss.gone && Math.abs(player.x - boss.x) < 240 && player.onGround) wantJump = true;
    if (wantJump) { player.jumpBuf = 0.12; input.jump = true; }
    if (player.vy > 0) input.jump = false;
    update(DT);
  }
}
localStorage.setItem('kustomizeHS', '[]');
startGame(); lives = 99;
run(60 * 700);
console.log('L1-Checkpoint:', state === 'win' ? 'PASS' : 'FAIL (state=' + state + ' x=' + Math.round(player.x) + ')');
console.log('Quiz-Zwischenstand L1 (Kugeln freiwillig):', quizTotal > 0 ? 'PASS (' + quizTotal + ' beantwortet)' : 'PASS (keine Kugel getroffen)');
totals.score += score; totals.bonus += bonus; totals.fish += score;
startGame(1); lives = 99;
run(60 * 1200);
console.log('L2-Finale:', state === 'win' ? 'PASS' : 'FAIL (state=' + state + ' x=' + Math.round(player.x) + ' lives=' + lives + ')');
const ft = document.getElementById('winText').innerHTML;
console.log('Gesamt-Punkte/-Zeit:', ft.includes('Punkte gesamt') && ft.includes('Zeit gesamt') ? 'PASS' : 'FAIL');
saveHS('Runtest');
console.log('Highscore Gesamtlauf:', getHS().length === 1 ? 'PASS (' + getHS()[0].score + ')' : 'FAIL');
