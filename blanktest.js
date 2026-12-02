// ===== Regression: benutzte Coffee-Frames duerfen keine Leerzellen sein =====
const { loadImage, createCanvas } = require("canvas");
(async () => {
  async function blank(grp, i) {
    const img = await loadImage("spr_" + grp + "_" + i + ".png");
    const c = createCanvas(img.width, img.height); const x = c.getContext("2d");
    x.drawImage(img, 0, 0);
    const d = x.getImageData(0, 0, img.width, img.height).data;
    let a = 0; for (let j = 3; j < d.length; j += 4) if (d[j] > 10) a++;
    return a === 0;
  }
  let fails = [];
  for (let i = 0; i <= 5; i++) if (await blank("kaffee", i)) fails.push("kaffee_" + i + " leer (Trink-Sequenz/Endbild benutzt 0-5)");
  for (let i = 6; i <= 7; i++) if (!(await blank("kaffee", i))) fails.push("kaffee_" + i + " nicht mehr leer (pruefen)");
  for (let i = 0; i <= 10; i++) if (await blank("kwalk", i)) fails.push("kwalk_" + i + " leer (Walk-Zyklus benutzt 0-10)");
  const KSIT_OK = [0, 2, 8, 9, 10, 16, 17, 18];
  for (const i of KSIT_OK) if (await blank("ksit", i)) fails.push("ksit_" + i + " leer (Sit-Zyklus benutzt KSIT_OK)");
  console.log(fails.length ? "FAIL:\n" + fails.join("\n") : "PASS: keine Leerzellen in benutzten Frames");
})();
