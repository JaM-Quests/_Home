// Original low-resolution arcade posters. The canvas is decorative.
function drawCover(canvas, id) {
  const c = canvas.getContext("2d");
  function rect(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), w, h);
  }
  function disc(x, y, r, color) {
    for (let j = -r; j <= r; j++) {
      let w = Math.floor(Math.sqrt(r * r - j * j));
      rect(x - w, y + j, 2 * w + 1, 1, color);
    }
  }
  function sky(a, b) {
    let g = c.createLinearGradient(0, 0, 0, 108);
    g.addColorStop(0, a);
    g.addColorStop(1, b);
    rect(0, 0, 192, 108, g);
  }
  function stars(n) {
    for (let i = 1; i <= n; i++)
      rect((i * 71) % 192, (i * i * 13) % 101, i % 5 ? 1 : 2, 1, "#ffffffaa");
  }
  function platform(x, y, w) {
    rect(x, y, w, 12, "#30214d");
    rect(x, y, w, 5, "#97475a");
    rect(x, y, w, 3, "#ffb25d");
    rect(x + 3, y + 6, w - 6, 2, "#633153");
  }
  function cloud(x, y) {
    rect(x, y, 34, 4, "#fff6df");
    rect(x + 6, y - 4, 19, 4, "#fff6df");
    rect(x + 11, y - 7, 10, 3, "#fff6df");
  }
  const dark = "#17132c",
    gold = "#ffcf40",
    white = "#fff9e8";
  switch (id) {
    case "floor-is-lava":
      sky("#4c174e", "#ff651a");
      for (let i = 0; i < 12; i++) {
        let h = (i * 39) % 45;
        rect(i * 18, 78 - h, 17, h, "#702340");
        rect(i * 18 + 3, 80 - h, 3, 7, "#ff8832");
      }
      rect(0, 77, 192, 31, "#ff4a14");
      for (let i = 0; i < 95; i++)
        rect(
          (i * 37) % 192,
          77 + ((i * 17) % 32),
          3 + (i % 11),
          2,
          i % 3 ? gold : "#ff8b12",
        );
      for (let i = 0; i < 36; i++)
        rect((i * 47) % 192, (i * 17) % 80, 2, 3, "#ffbc4c");
      platform(-8, 69, 55);
      platform(70, 50, 45);
      platform(137, 32, 55);
      rect(140, 8, 2, 24, white);
      rect(142, 8, 14, 11, "#57f2ce");
      for (let i = 0; i < 10; i++)
        rect(46 + i * 3, 45 + (i - 6) ** 2 * 0.38, 2, 2, white);
      break;
    case "diez-adventure":
      sky("#7963dc", "#ffbf9b");
      disc(56, 44, 25, "#ffe9ac");
      cloud(14, 32);
      cloud(129, 58);
      for (let i = 0; i < 20; i++)
        rect(i * 12, 74 - ((i * 7) % 21), 11, 45, "#6c4a9d");
      rect(0, 89, 192, 19, dark);
      rect(0, 86, 192, 4, "#ff926b");
      disc(89, 74, 16, dark);
      disc(88, 53, 19, dark);
      for (let i = 0; i < 17; i++) {
        rect(70, 28 + i, i, 1, dark);
        rect(106 - i, 28 + i, i, 1, dark);
      }
      for (let x of [78, 92]) {
        rect(x, 49, 9, 7, "#bcff62");
        rect(x + 4, 49, 2, 7, dark);
      }
      rect(87, 58, 4, 2, "#ff879e");
      for (let i = 0; i < 36; i++)
        disc(100 + i, 76 + Math.round(6 * Math.sin(i / 7)), 3, dark);
      disc(140, 32, 8, gold);
      disc(148, 29, 6, gold);
      rect(153, 29, 5, 3, "#ff674c");
      rect(148, 26, 2, 2, dark);
      rect(129, 27, 10, 6, "#ff9545");
      break;
    case "star-raid-arcade":
      sky("#100d35", "#482586");
      stars(125);
      disc(28, 26, 16, "#b74691");
      rect(6, 23, 45, 3, "#ec7fbb");
      for (let x of [52, 96, 140]) {
        rect(x - 9, 28, 18, 11, "#f95889");
        rect(x - 5, 24, 10, 4, "#ff9bb9");
        for (let s of [-1, 1]) {
          rect(x + s * 12 - 2, 33, 5, 9, "#fe688b");
          rect(x + s * 5 - 2, 32, 4, 3, dark);
          rect(x + s * 7 - 2, 40, 4, 4, "#fea4ad");
        }
      }
      for (let x of [79, 111]) rect(x, 51, 2, 13, "#54ffff");
      for (let i = 0; i < 26; i++) {
        let w = 2 + Math.floor(i / 4) + (i > 13 ? i - 13 : 0);
        rect(96 - w, 61 + i, w * 2, 1, i % 6 === 5 ? "#adc8ea" : white);
      }
      rect(92, 72, 8, 11, "#29cdfa");
      rect(89, 87, 14, 5, "#ff4b57");
      rect(93, 92, 6, 9, gold);
      break;
    case "snakes-and-ladders":
      sky("#007a85", "#20b8ac");
      for (let i = 0; i < 7; i++)
        for (let j = 0; j < 5; j++)
          rect(
            29 + i * 19,
            7 + j * 19,
            18,
            18,
            (i + j) % 2 ? "#ffcd68" : "#fff0c1",
          );
      for (let i = 0; i < 66; i++) {
        let x = 53 + i * 0.48;
        rect(x, 86 - i, 3, 1, dark);
        rect(x + 17, 86 - i, 3, 1, dark);
        if (i % 10 === 3) rect(x, 86 - i, 17, 3, dark);
      }
      for (let i = 0; i < 65; i++)
        disc(125 + Math.round(12 * Math.sin(i / 10)), 88 - i, 5, "#d72c61");
      disc(124, 24, 10, "#fb4568");
      rect(119, 20, 3, 4, white);
      rect(127, 20, 3, 4, white);
      break;
    case "super-parkour-builder":
      sky("#2580ed", "#92f7fa");
      cloud(0, 24);
      cloud(93, 35);
      cloud(150, 66);
      for (let i = 0; i < 5; i++) {
        let x = i * 34 - 4,
          y = 85 - i * 16;
        rect(x, y, 35, 13, "#603eb9");
        rect(x, y, 35, 6, "#ae88ff");
        rect(x, y, 35, 3, white);
        disc(x + 15, y - 10, 5, "#e9980e");
        rect(x + 13, y - 14, 4, 8, gold);
      }
      for (let j = 0; j < 2; j++)
        for (let i = 0; i < 10; i++) {
          rect(41 + i * 2, 18 + i * 2 + j * 9, 6, 5, white);
          rect(41 + i * 2, 54 - i * 2 + j * 9, 6, 5, white);
        }
      break;
    case "tykva-v-basseyne":
      sky("#062037", "#069ea8");
      for (let i = 0; i < 13; i++) rect(i * 16, 0, 1, 80, "#073c55");
      for (let i = 1; i < 5; i++) rect(0, i * 16, 192, 1, "#073c55");
      rect(92, 14, 8, 19, "#769938");
      rect(99, 13, 9, 6, "#afe45e");
      for (let x of [78, 114, 96])
        disc(x, 58, x === 96 ? 32 : 27, x === 96 ? "#ff8b14" : "#ed5910");
      for (let i = 0; i < 12; i++) {
        rect(70 + i, 42 + i, 15, 1, dark);
        rect(108 - i, 42 + i, 15, 1, dark);
      }
      rect(77, 63, 38, 7, dark);
      rect(84, 63, 6, 4, gold);
      rect(101, 67, 6, 3, gold);
      rect(0, 76, 192, 33, "#076c91");
      for (let i = 0; i < 65; i++)
        rect(
          (i * 37) % 192,
          76 + ((i * 7) % 32),
          12,
          2,
          i % 2 ? "#48e2de" : "#0baebd",
        );
      break;
    case "three-jugs":
      sky("#3862b7", "#6aaff9");
      rect(0, 88, 192, 20, "#274c90");
      for (let [x, h, f] of [
        [23, 60, 37],
        [77, 74, 59],
        [132, 48, 17],
      ]) {
        rect(x + 32, 95 - h, 13, 23, white);
        rect(x + 34, 99 - h, 7, 15, "#5394de");
        rect(x, 87 - h, 35, h, white);
        rect(x + 3, 89 - h, 29, h - 5, "#b1e6ff");
        rect(x + 3, 84 - f, 29, f, "#009aca");
        rect(x + 3, 84 - f, 29, 3, "#4efaff");
        rect(x - 3, 85 - h, 41, 5, white);
        for (let i = 0; i < h - 10; i += 9) rect(x + 5, 78 - i, 7, 2, white);
      }
      break;
    case "cliff-dash":
      sky("#f58665", "#ffe0a2");
      disc(102, 39, 23, "#ffe8ae");
      for (let i = 0; i < 192; i++) {
        let y = 53 + Math.floor(10 * Math.cos(i / 12) + 11 * Math.cos(i / 23));
        rect(i, y, 1, 100, "#b65169");
      }
      for (let [x, y, w] of [
        [0, 59, 68],
        [125, 48, 68],
      ]) {
        rect(x, y, w, 70, "#5d315b");
        for (let i = 0; i < 8; i++)
          rect(x + i * 9, y, 5, 8 + ((i * 7) % 38), "#954159");
        rect(x, y, w, 6, "#ef9152");
        rect(x, y, w, 3, "#ffe378");
      }
      disc(87, 30, 6, dark);
      rect(81, 36, 10, 14, dark);
      rect(73, 38, 27, 4, dark);
      rect(91, 34, 10, 5, dark);
      rect(72, 48, 11, 5, dark);
      rect(90, 47, 10, 5, dark);
      rect(97, 51, 5, 8, dark);
      rect(65, 35, 19, 4, "#ff273b");
      break;
    case "flooded-maze":
      sky("#112945", "#49707d");
      for (let i = 0; i < 13; i++) rect(i * 16, 0, 1, 76, "#213f52");
      for (let i = 0; i < 6; i++) rect(0, i * 14, 192, 1, "#213f52");
      rect(62, 16, 68, 61, "#122a37");
      rect(69, 20, 54, 2, "#84adbb");
      rect(79, 24, 34, 3, "#c2e8de");
      rect(0, 73, 192, 35, "#124961");
      for (let i = 0; i < 78; i++)
        rect((i * 43) % 192, 75 + ((i * 19) % 32), 3 + i % 12, 1,
          i % 4 ? "#337b89" : "#7fced0");
      for (let [x, y, w] of [[5, 94, 58], [124, 92, 63], [19, 70, 32]]) {
        rect(x, y, w, 9, "#344b58");
        rect(x, y, w, 4, "#a2b3b8");
        rect(x + 2, y + 5, w - 4, 2, "#526672");
      }
      for (let j = 0; j < 5; j++) {
        for (let i = 0; i < 31; i++) {
          const x = 70 + j * 12 + Math.round(7 * Math.sin(i / 7 + j));
          disc(x, 57 + i, 5 - (i > 23 ? 2 : 0), "#376b67");
          if (i % 7 === 0) disc(x + 1, 57 + i, 2, "#a4c7a6");
        }
      }
      disc(95, 48, 28, "#446b65");
      disc(88, 42, 19, "#648f7e");
      for (let x of [77, 89, 101, 113]) {
        disc(x, 43 + Math.abs(x - 95) / 5, 5, "#d5bb78");
        rect(x - 1, 44 + Math.abs(x - 95) / 5, 3, 5, "#101934");
      }
      break;
    case "funny-elevator": {
      sky("#d69eea", "#fdd9e7");
      // Candy-coloured lift and tiled floor.
      rect(0, 76, 192, 32, "#cdb9e4");
      for (let i = 0; i < 10; i++) {
        rect(i * 22, 0, 1, 76, "#c28ed1");
        disc(i * 22 + 10, 25, 4, "#eab4e4");
        disc(i * 22 + 10, 51, 4, "#eab4e4");
      }
      for (let i = 0; i < 6; i++) {
        rect(0, 79 + i * 6, 192, 1, "#9c89c6");
        rect(i * 36 + 2, 77, 1, 31, "#9c89c6");
      }
      rect(50, 9, 94, 77, "#785a9c");
      rect(55, 14, 84, 70, "#fff1df");
      rect(60, 19, 74, 62, "#69497e");
      rect(60, 19, 21, 62, "#dce6f6");
      rect(113, 19, 21, 62, "#dce6f6");
      rect(63, 23, 3, 54, "#f7f1ff");
      rect(127, 23, 3, 54, "#f7f1ff");
      rect(86, 8, 24, 10, "#362747");
      rect(91, 11, 3, 5, "#a9f3d9");
      rect(100, 11, 5, 2, "#a9f3d9");
      rect(100, 14, 5, 2, "#a9f3d9");
      rect(149, 34, 11, 29, "#785a9c");
      disc(154, 41, 3, "#fff0a2");
      disc(154, 53, 3, "#92ffe6");
      // Pupsik: pink, round, cheerful, and waving both arms.
      disc(78, 64, 13, "#e475a7");
      disc(115, 64, 13, "#e475a7");
      disc(97, 70, 26, "#e783b5");
      disc(97, 76, 18, "#ffcfdf");
      disc(97, 43, 26, "#f59bc6");
      disc(81, 24, 7, "#e475a7");
      disc(114, 24, 7, "#e475a7");
      disc(87, 40, 10, white);
      disc(106, 42, 11, white);
      disc(89, 41, 4, dark);
      disc(104, 43, 4, dark);
      disc(97, 50, 4, "#d65f9b");
      rect(87, 55, 21, 7, "#713955");
      rect(92, 55, 5, 3, white);
      rect(99, 55, 5, 3, white);
      disc(80, 48, 4, "#ffcada");
      disc(113, 50, 4, "#ffcada");
      // A pink sprinkled donut in the foreground.
      disc(39, 84, 17, "#b9764e");
      disc(39, 81, 16, "#ff83ba");
      disc(39, 81, 6, "#a787bb");
      for (let [x, y, color] of [[26,77,white],[39,69,gold],[48,75,"#9be9ff"],
        [48,88,white],[32,92,gold],[27,87,"#a6eec7"]])
        rect(x, y, 4, 2, color);
      break;
    }
    case "hospital-ghost-escape": {
      // Night ward with a tiled floor and a glowing exit.
      sky("#112135", "#367578");
      for (let x = 0; x < 192; x += 16) rect(x, 0, 1, 80, "#152f43");
      for (let y = 0; y < 80; y += 16) rect(0, y, 192, 1, "#152f43");
      rect(0, 54, 192, 5, "#4e9695");
      rect(0, 78, 192, 30, "#101d31");
      for (let y of [81, 87, 96]) rect(0, y, 192, 1, "#285164");
      for (let i = -4; i <= 4; i++)
        for (let y = 0; y < 30; y++)
          rect(102 + i * (17 + y * 0.9), 78 + y, 2, 1, "#285164");
      rect(109, 23, 43, 55, "#102338");
      rect(113, 27, 35, 51, "#66d7a2");
      rect(116, 30, 29, 48, "#17655c");
      rect(120, 34, 21, 14, "#0b2932");
      rect(139, 55, 4, 4, gold);
      rect(117, 6, 27, 14, "#389e8b");
      rect(129, 8, 4, 10, white);
      rect(126, 11, 10, 4, white);
      for (let i = 0; i < 10; i++)
        rect(113 - i * 2, 78 + i * 3, 35 + i * 4, 2, "#5effab44");
      // A ragged, pale ghost with red eyes.
      const mist = "#b8eee2";
      rect(45, 93, 46, 4, "#070e20");
      disc(67, 43, 30, "#62acaf");
      disc(64, 41, 27, mist);
      for (let i = 0; i < 11; i++) {
        const x = 34 + i * 6;
        const h = 30 + (i % 3 === 1 ? 10 : 3) + (i % 2) * 4;
        rect(x, 43, 6, h, i > 8 ? "#62acaf" : mist);
        rect(x, 43 + h, 6, 5, "#62acaf");
      }
      disc(67, 45, 21, "#193043");
      for (let x of [57, 76]) {
        disc(x, 42, 6, "#922547");
        rect(x - 3, 40, 7, 5, "#ff4f68");
        rect(x - 1, 41, 3, 2, white);
        rect(x, 46, 2, 7, "#cc3150");
      }
      rect(64, 53, 6, 8, "#080d23");
      for (let x of [27, 102]) disc(x, 57, 8, mist);
      // Wooden hiding crate.
      rect(147, 63, 37, 35, "#522f39");
      rect(149, 65, 33, 31, "#e29c60");
      rect(153, 69, 25, 23, "#864949");
      for (let i = 0; i < 23; i++) {
        rect(153 + i, 69 + i, 3, 1, "#ffc380");
        rect(175 - i, 69 + i, 3, 1, "#ffc380");
      }
      break;
    }
    case "horror-maze":
      sky("#382c55", "#140d24");
      for (let i = 0; i < 6; i++) {
        let x = i * 13;
        rect(x, 0, 6, 108, "#100b20");
        rect(186 - x, 0, 6, 108, "#100b20");
        rect(x, 4 + i * 6, 192 - x * 2, 4, "#130f26");
        rect(x, 101 - i * 6, 192 - x * 2, 3, "#130f26");
      }
      rect(74, 38, 44, 36, "#070611");
      for (let x of [84, 103]) {
        disc(x, 53, 5, "#720c3a");
        rect(x - 3, 51, 7, 4, "#ff224b");
        rect(x - 1, 52, 3, 2, white);
      }
      rect(85, 10, 22, 3, "#ff4875");
      break;
  }
}
