// Весь код сайта «Red Bull: двенадцать вкусов» в одном файле. Автор: Артем Брусникин

/* ==================== flavors ==================== */
// Вкусы и банки взяты с присланного фото. Чтобы поменять цвета или тексты, правьте этот файл.
// bg/light/dark: фон, wordColor: огромное слово, juice: цвет напитка, снят с фото настоящих Red Bull в стакане (обзоры energydrinkmania.net), turb: мутность (0 прозрачный, 1 как молоко),
// kcal, mix (состав): на банку 250 мл, с этикеток в Open Food Facts и магазинах США; у киви, граната и инжира общий состав линейки, отдельной этикетки не нашлось,
// fruits: имена файлов из папки fruits, can: оформление банки (base фон, ink надписи, accent строка вкуса, silver цвет быка).
window.RB = window.RB || {};
RB.flavors = [
  { id: 'original', word: 'ОРИГИНАЛ', name: 'Оригинал', edition: 'Red Bull Energy Drink', line: 'Тот самый вкус. Лёд обязателен.',
    kcal: 115, mix: 'Газированная вода, сахароза, глюкоза, лимонная кислота, таурин 0,4%, карбонаты натрия и магния, кофеин 0,03%, ароматизаторы, красители (карамель, рибофлавин), витамины B3, B5, B6 и B12.',
    bg: '#1d43bd', light: '#6d97f0', dark: '#050f38', wordColor: '#8fb0f7', juice: '#db8614', turb: 0.05, fruits: ['ice'], can: { original: true } },
  { id: 'watermelon', word: 'АРБУЗ', name: 'Арбуз', edition: 'The Red Edition', line: 'Сочная мякоть и холодок корки.',
    kcal: 113, mix: 'Газированная вода, сахароза, глюкоза, лимонная кислота, цитрат натрия, таурин 0,4%, кофеин 0,03%, ароматизаторы, красители (антоцианы, рибофлавин), витамины B3, B5, B6 и B12.',
    bg: '#1f7d48', light: '#74cf92', dark: '#042414', wordColor: '#a4e6b9', juice: '#ee2b1c', turb: 0.05, fruits: ['melonSlice', 'melonHalf', 'melonSlice'],
    can: { base: '#c11a2b', ink: '#ffffff', name: 'RED', flavor: 'Watermelon', accent: '#58c46a' } },
  { id: 'tropical', word: 'ТРОПИК', name: 'Тропические фрукты', edition: 'The Tropical Edition', line: 'Ананас, апельсин и маракуйя.',
    kcal: 115, mix: 'Газированная вода, сахар, глюкоза, лимонная кислота, таурин, цитрат натрия, ароматизаторы, кофеин, красители, стабилизаторы (эфиры глицерина и древесной смолы, ацетат-изобутират сахарозы), витамины B3, B5, B6 и B12.',
    bg: '#c23a10', light: '#ff8b4a', dark: '#4a0c02', wordColor: '#ffb27a', juice: '#eda51a', turb: 0.16, fruits: ['pineapple', 'orangeCut', 'passionCut', 'orange', 'orangeCut', 'passionCut', 'orange', 'orangeCut', 'pineapple', 'passionCut'],
    can: { base: '#fdc60a', ink: '#3b3a36', name: 'TROPICAL', flavor: 'Tropical Fruits', accent: '#55534a' } },
  { id: 'dragonfruit', word: 'ПИТАЙЯ', name: 'Питайя', edition: 'The Green Edition', line: 'Драконий фрукт, яркий и нежный.',
    kcal: 113, mix: 'Газированная вода, сахар, глюкоза, лимонная кислота, таурин, цитрат натрия, ароматизаторы, кофеин, красители (в том числе синий блестящий), витамины B3, B5, B6 и B12.',
    bg: '#b51a6c', light: '#f27fb8', dark: '#3b0220', wordColor: '#f9a9d0', juice: '#b0123c', turb: 0.05, fruits: ['dragonCut', 'dragon'],
    can: { base: '#17a043', ink: '#ffffff', name: 'GREEN', flavor: 'Dragon Fruit', accent: '#ff62a8' } },
  { id: 'coconut', word: 'КОКОС', name: 'Кокос и ягоды', edition: 'The Coconut Edition', line: 'Белая мякоть и горсть черники.',
    kcal: 113, mix: 'Газированная вода, сахар, глюкоза, лимонная кислота, таурин, цитрат натрия, ароматизаторы, кофеин, краситель синий блестящий, стабилизаторы (эфиры глицерина и древесной смолы, ацетат-изобутират сахарозы), витамины B3, B5, B6 и B12.',
    bg: '#2a95bf', light: '#a3e2f4', dark: '#06384f', wordColor: '#c9f0fb', juice: '#52bcc8', turb: 0.72, fruits: ['coconutCut', 'coconut', 'blueberry', 'coconutCut', 'blueberry', 'blueberry', 'coconut', 'blueberry'],
    can: { base: '#f5f5f6', ink: '#6d6e72', silver: '#77787d', name: 'COCONUT', flavor: 'Coconut|Berry', accent: '#17609c' } },
  { id: 'strawberry', word: 'КЛУБНИКА', name: 'Клубника и абрикос', edition: 'The Amber Edition', line: 'Спелая клубника, тёплый абрикос.',
    kcal: 113, mix: 'Газированная вода, сахар, глюкоза, лимонная кислота, таурин, цитрат натрия, ароматизаторы, кофеин, красители, витамины B3, B5, B6 и B12.',
    bg: '#268b82', light: '#93ddca', dark: '#042f2d', wordColor: '#b5ecdd', juice: '#e6142c', turb: 0.06, fruits: ['strawberry', 'apricotCut', 'strawberry', 'apricot', 'strawberry'],
    can: { base: '#f5850f', ink: '#ffffff', name: 'AMBER', flavor: 'Strawberry|Apricot', accent: '#c81f3a' } },
  { id: 'blueberry', word: 'ЧЕРНИКА', name: 'Черника', edition: 'The Blue Edition', line: 'Лесная ягода с лёгкой кислинкой.',
    kcal: 115, mix: 'Газированная вода, сахароза, глюкоза, лимонная кислота, таурин 0,4%, карбонаты натрия и магния, кофеин 0,03%, ароматизаторы, красители (антоцианы, синий блестящий), витамины B3, B5, B6 и B12.',
    bg: '#7b68c6', light: '#cabff5', dark: '#20144f', wordColor: '#d6cdfa', juice: '#6b1040', turb: 0.05, fruits: ['blueberry'],
    can: { base: '#232f9c', ink: '#ffffff', name: 'BLUE', flavor: 'Blueberry', accent: '#94b8f5' } },
  { id: 'peach', word: 'ПЕРСИК', name: 'Персик и нектарин', edition: 'The Peach Edition', line: 'Мягкий, летний, медовый.',
    kcal: 113, mix: 'Газированная вода, сахар, глюкоза, лимонная кислота, таурин, цитрат натрия, ароматизаторы, кофеин, стабилизаторы (эфиры глицерина и древесной смолы, ацетат-изобутират сахарозы), витамины B3, B5, B6 и B12.',
    bg: '#e8905a', light: '#ffd9b0', dark: '#7d2c0f', wordColor: '#ffe0c0', juice: '#e9e8e3', turb: 0.8, fruits: ['nectarine', 'peachCut', 'peach'],
    can: { base: '#b0122e', ink: '#f7b08a', name: 'PEACH', flavor: 'Peach-Nectarine', accent: '#ff9348' } },
  { id: 'kiwi', word: 'КИВИ', name: 'Киви', edition: 'The Summer Edition', line: 'Кисло-сладкий, с летним характером.',
    kcal: 113, mix: 'Газированная вода, сахар, глюкоза, лимонная кислота, таурин, цитрат натрия, ароматизаторы, кофеин, красители, витамины B3, B5, B6 и B12.',
    bg: '#3f8a4a', light: '#b0dd86', dark: '#0a2b12', wordColor: '#c8ea9f', juice: '#b4dc84', turb: 0.05, fruits: ['kiwiCut', 'kiwi', 'kiwiCut'],
    can: { base: '#a0c41b', ink: '#383d31', name: 'SUMMER', flavor: 'Kiwi Twist', accent: '#4b574d' } },
  { id: 'grape', word: 'ВИНОГРАД', name: 'Виноград Кёхо', edition: 'The Purple Edition', line: 'Крупный японский виноград.',
    kcal: 118, arginine: 300, mix: 'Сахар, глюкоза, лимонная кислота, углекислый газ, гидрокарбонат натрия, ароматизаторы, L-аргинин, кофеин, красители (фиолетовая морковь, виноград, синий блестящий), витамины B3, B5 и B6.',
    bg: '#ab7cc2', light: '#ecd0f5', dark: '#391650', wordColor: '#efd9f7', juice: '#8a1c5e', turb: 0.05, fruits: ['grapes'],
    can: { base: '#7d2a8e', ink: '#ffffff', silver: '#cfc6bb', name: 'PURPLE', flavor: '巨峰フレーバー', accent: '#ffffff' } },
  { id: 'pomegranate', word: 'ГРАНАТ', name: 'Гранат', edition: 'The Winter Edition', line: 'Тёмный, терпкий, рубиновый.',
    kcal: 115, mix: 'Газированная вода, сахар, глюкоза, лимонная кислота, таурин, цитрат натрия, ароматизаторы, кофеин, красители, витамины B3, B5, B6 и B12.',
    bg: '#c96a76', light: '#f9c9c4', dark: '#4d0f1e', wordColor: '#fbd3cd', juice: '#d40c22', turb: 0.06, fruits: ['pomCut', 'pomegranate', 'pomCut'],
    can: { base: '#8f1231', ink: '#e6cdd2', silver: '#a7abb3', name: 'WINTER', flavor: 'Pomegranate', accent: '#f0dfe2' } },
  { id: 'figapple', word: 'ИНЖИР', name: 'Инжир и яблоко', edition: 'The Winter Edition', line: 'Мёд инжира, хруст яблока.',
    kcal: 113, mix: 'Газированная вода, сахар, глюкоза, лимонная кислота, таурин, цитрат натрия, ароматизаторы, кофеин, красители, витамины B3, B5, B6 и B12.',
    bg: '#ad5040', light: '#f0a98a', dark: '#380d0d', wordColor: '#f7c0a4', juice: '#f6bf22', turb: 0.05, fruits: ['fig', 'apple'],
    can: { base: '#226a60', ink: '#ffffff', name: 'WINTER', flavor: 'Fig Apple', accent: '#e9c54e' } },
];
;
/* ==================== label ==================== */
// Этикетки по присланному фото. Контур быка снят с фотографии банки и развёрнут с цилиндра.
(function () {
  const BULL = 'M-1329 -2.9L-1328 33L-1323 41L-1304 48.7L-1285 52.7L-1267 55.5L-1257 55.5L-1249 55.1L-1203 47.4L-1175 40.7L-1155 33.3L-1153 28.5L-1147 26.4L-1135 25L-1115 23.2L-1077 20.7L-1037 19L-940 16.3L-833 14.4L-738 12.9L-691 11.8L-676 11.9L-666 12.5L-658 13.8L-656 15.2L-657 17L-660 18.6L-676 23.2L-687 27.4L-710 34.1L-730 38.6L-762 43.7L-789 50.5L-798 53.5L-811 58.8L-834 66.6L-851 77.2L-863 82.3L-890 107L-892 117.4L-888 127.3L-879 134.2L-863 153.6L-854 158.5L-843 167.5L-820 179.7L-811 184L-800 192.2L-791 196.5L-788 201.3L-778 210.1L-774 216.2L-770 230.8L-771 236.7L-778 245.5L-793 257.2L-798 259.9L-811 263.8L-814 266L-812 267.8L-806 268.9L-800 269.2L-789 269.1L-772 267.9L-738 263.6L-723 260.6L-702 248.7L-699 242.9L-686 232.2L-680 228.2L-672 225.9L-667 226.6L-664 227.4L-661 230L-662 235.9L-656 247.6L-668 258.8L-683 266L-684 268.4L-682 269.9L-678 270.5L-668 271.1L-658 271L-645 270L-635 268.8L-598 262.2L-579 258L-570 255.1L-547 245.5L-528 235.1L-522 233.3L-512 231.9L-499 231.1L-489 230.9L-478 231.1L-456 232L-436 232.3L-412 232.2L-398 231.6L-364 228.9L-324 224.7L-303 223.2L-282 222.3L-258 222L-221 219.9L-206 219.3L-155 215.5L-106 212.7L-98 211.9L-88 210.3L-77 207.7L-72 205.8L-70 204.2L-67 200.2L-67 197.6L-73 194.4L-79 192.5L-93 189.3L-96 187.4L-93 185.7L-80 182.6L-75 181L-74 179.4L-78 177.1L-86 174.9L-95 173.5L-130 169.8L-150 168L-158 166.9L-186 161.9L-199 158.1L-213 155.7L-218 154.2L-217 152.6L-211 151.6L-191 149.2L-159 144.6L-92 137.7L-80 135.8L-77 135L-75 133.7L-76 131.8L-84 129.5L-129 123.3L-163 116.2L-171 113.7L-177 111.3L-178 110L-177 109L-165 109.2L-146 110.6L-100 116.9L-87 118.3L-61 120.5L-50 121.2L-6 123L31 123.1L49 123.8L66 124.9L73 125.6L82 127L87 128.1L95 131.3L98 133.1L95 146.7L88 158.9L88 161.9L91 165.6L104 173.1L105 174.4L102 176L98 176.5L92 176.3L84 175.4L66 172.5L53 169.3L44 165.9L40 162.4L40 159.7L41 153.4L44 148.8L44 143.2L47 138.4L46 136.8L40 134.6L34 133.8L28 133.4L15 133.3L6 133.6L-2 134.2L-11 135.3L-21 137.6L-24 139.2L-25 140.6L-24 153.6L-26 164.8L-25 169.1L-22 172.3L-16 175.5L-9 177.6L8 181.1L29 185L42 188.5L46 190.9L48 193.8L47 194.1L47 194.6L44 195.2L41 196.2L40 197L41 198.2L45 198.1L48 196.5L48 195.4L54 194.2L70 194L86 194.4L101 195.1L115 195.2L137 194.2L146 193.5L163 191.6L177 190.9L191 190.9L211 191.3L242 192.8L293 192.2L337 191.2L391 188.9L449 187.6L465 187L498 185L520 182.7L527 181.3L532 179.7L545 174.7L549 172.3L549 168.3L541 161.3L541 158.4L548 156.1L578 149.9L585 147.5L589 145.4L590 137.1L588 133.7L581 131.2L576 130.5L568 130L559 129.9L548 130.3L518 132.7L481 135L464 136.8L449 139.3L441 141.9L436 145.6L434 149.1L436 155.8L432 160.3L430 161.6L422 163.6L407 165.8L389 167.4L374 168.2L351 168.7L338 169.4L301 170.6L288 170.8L276 170.4L242 168.5L230 166.9L225 165.9L221 164.3L216 160.8L217 157.9L241 142.2L251 139L293 129.7L314 121.7L319 117.4L321 111L319 107.3L320 105.7L324 104.6L330 104.1L337 104L345 104.6L353 106.2L370 112.6L377 114.2L382 114.7L389 114.9L406 114.3L427 112.5L441 111L480 106.4L501 104.2L528 100.6L559 95.8L599 91.6L687 84.4L728 82.3L787 78.8L815 76.5L830 74.8L847 72.2L855 70.6L871 65L874 62L875 58.6L870 54.8L855 49.5L826 43.7L817 42.6L787 39.7L765 36.9L745 34.9L735 33.5L732 32.7L730 30.9L736 29.3L746 28.4L763 28.3L776 28.9L784 29.7L811 33L838 35L866 37.5L876 38.6L889 41L912 47.4L971 58.3L1025 65.2L1101 72.7L1121 74.2L1202 78.2L1282 79.8L1311 79.7L1332 78.3L1349 76.4L1360 74.3L1369 70.8L1370 -2.9L-1323 -2.9ZM-432 14.1L-426 14.1L-421 14.6L-418 15.7L-416 17.3L-419 22.4L-430 30.1L-439 33.6L-472 42.1L-483 46.7L-489 47L-494 46.4L-498 45.3L-503 41.8L-505 38.3L-502 35.1L-493 31.2L-460 21.8L-445 16.2L-439 14.9L-433 14.1ZM143 20.9L152 20.9L155 21.2L160 22.1L164 24.2L162 24.5L162 25.8L160 26.4L154 27.6L140 27.6L135 27L132 27L127 26.2L126 26.2L119 24.8L119 24L132 21.7L133 21.7L137 21.2L142 21ZM957 70.3L953 70.4L946 71.1L945 71.9L945 72.9L970 79.3L992 83.9L1041 91.3L1063 93.7L1088 95.6L1112 96.9L1252 101.1L1282 101.5L1305 101.5L1330 100.1L1356 96.4L1369 91.1L1354 87.1L1342 85.9L1323 84.7L1311 84.4L1299 84.4L1247 85.4L1206 85.5L1173 85L1107 82.9L1068 79.9L1043 76.6L1028 75.1L971 70.6L958 70.2ZM-596 135.8L-574 136.6L-548 138.7L-518 142.4L-512 144L-511 144.8L-512 145.6L-517 146.2L-524 146.5L-549 147L-560 147.5L-574 149.1L-581 150.7L-596 155.1L-609 160.5L-616 164.5L-621 170.7L-622 178.4L-624 179.2L-629 179.5L-634 178.9L-637 177.8L-643 174.1L-646 169.1L-647 165.1L-645 161.1L-636 152.6L-622 144.8L-617 138.7L-613 137.4L-609 136.5L-603 136L-597 135.8ZM356 141.4L348 141.8L337 142.7L303 146L293 147.2L283 149.4L277 152L278 156.5L280 158.3L287 161.1L295 162.8L303 164.1L311 164.9L324 165.5L345 165.6L353 165.3L359 164.8L371 163.4L391 160.3L399 158.4L402 157.1L403 155L402 151.2L398 148.3L389 144.3L384 142.9L377 141.8L368 141.2L356 141.4ZM-427 200.7L-421 200.6L-411 201L-401 202.3L-399 203.1L-400 204.5L-404 205.3L-411 205.8L-417 206L-426 205.7L-432 205L-436 204.4L-438 203.4L-438 202.3L-433 201L-428 200.7ZM41 203.4L37 204.5L33 207.1L32 209L33 211.4L37 212.1L37 211.9L42 210.6L46 206.3L45 204.7L41 203.3ZM18 225.2L14 226.2L2 230.8L-14 238.3L-30 245.2L-33 247.3L-37 251.1L-40 252.7L-59 258L-70 263L-81 267L-89 270.2L-117 278.8L-147 286.2L-167 290.1L-194 293.9L-208 297.1L-213 298.7L-214 299.8L-208 299.8L-159 299.8L-155 297.4L-141 293.9L-121 287.8L-110 283.6L-90 277.5L-73 271.3L-60 267.8L-51 264.4L-42 260.4L-14 251.1L-7 247.6L3 243.1L20 230.3L22 227.1L20 225.5L18 225.1Z';
  // Левый красный бык, координаты от центра солнца
  const SMALL = [[-248,60],[-262,64],[-240,40],[-218,18],[-212,-6],[-180,-26],[-140,-44],[-95,-58],[-70,-46],[-48,-18],[-34,20],[-26,48],[-16,60],[-40,60],[-54,48],[-66,60],[-78,48],[-94,44],[-88,62],[-104,70],[-130,64],[-122,42],[-146,28],[-178,26],[-206,42],[-222,58]];
  RB.BULL_SMALL = SMALL; // тот же бык вырублен в ключе банки
  const FONT = '"Jost","Futura","Century Gothic",sans-serif';
  const CX = 640, PX = 0.4076, PY = 2.0016, Y = f => f * PY - 64.5, X = t => CX + t * PX; // t: миллирадианы, f: тысячные высоты банки
  function text(g, s, x, y, cap, o = {}) {
    g.save(); g.font = `${o.italic ? 'italic ' : ''}${o.w || 400} 100px ${o.font || FONT}`; if ('letterSpacing' in g) g.letterSpacing = (o.ls || 0) + 'px';
    const h = g.measureText('H').actualBoundingBoxAscent || 70, k = cap / h; let kx = k * (o.sx || 1);
    if (o.fit) kx = Math.min(o.fit / g.measureText(s).width, k * (o.max || 1.15));
    g.translate(x, y); if (o.rot) g.rotate(o.rot); g.scale(kx, k); g.textAlign = o.align || 'left'; g.lineJoin = 'round';
    if (o.stroke) { // только внешний контур: внутренние линии букв вырезаем
      const T = g.getTransform(), c = document.createElement('canvas'); c.width = g.canvas.width; c.height = g.canvas.height; const q = c.getContext('2d'); q.setTransform(T); q.font = g.font; q.textAlign = g.textAlign; q.lineJoin = 'round'; if ('letterSpacing' in q) q.letterSpacing = g.letterSpacing;
      q.strokeStyle = o.stroke; q.lineWidth = (o.lw || 5) * 2 / k; q.strokeText(s, 0, 0); q.globalCompositeOperation = 'destination-out'; q.fillText(s, 0, 0); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, 0, 0);
    } else { g.fillStyle = o.fill; g.fillText(s, 0, 0); }
    g.restore();
  }
  function edition(g, c) {
    const S = 60, silver = c.silver || '#c4c7cd';
    g.fillStyle = c.base; g.fillRect(0, 0, 1280, 1891);
    g.save(); g.beginPath(); g.rect(X(-1090), -80, 2000, 900); g.clip(); g.translate(CX, -64.5); g.scale(PX, PY); g.fillStyle = silver;
    g.fill(new Path2D(BULL), 'evenodd'); g.fill(new Path2D('M1240 -5L1262 60Q1420 74 1570 20L1570 -5Z')); g.restore();
    g.strokeStyle = c.ink; g.globalAlpha = 0.85; g.lineWidth = 3.5; g.beginPath(); g.moveTo(X(8), Y(205)); g.quadraticCurveTo(X(-10), Y(285), X(-330), Y(346)); g.stroke(); g.globalAlpha = 1;
    const x0 = X(-1000) + S;
    text(g, 'THE', x0, Y(354), 46, { w: 700, fill: c.ink });
    text(g, c.name, x0, Y(457), 170, { w: 700, stroke: c.ink, lw: 5.5, fit: 850 });
    text(g, 'EDITION', x0, Y(509), 68, { w: 400, fill: c.ink });
    text(g, 'Red Bull', X(-660) + S - 20, Y(948), 158, { w: 800, fill: c.ink, rot: -Math.PI / 2, fit: 770 });
    const dx = X(-330) + S, dy = Y(707), lines = c.flavor.split('|');
    g.fillStyle = g.strokeStyle = c.accent; g.beginPath(); g.arc(dx, dy, 14, 0, 7); g.fill(); g.lineWidth = 5; g.beginPath(); g.moveTo(dx, dy); g.lineTo(1280, dy); g.stroke();
    lines.forEach((l, i) => text(g, l, dx + 34, dy - 20 - (lines.length - 1 - i) * 74, 48, { w: 500, italic: true, font: '"Bitter","Hiragino Sans",serif', fill: c.accent, ls: 2 }));
    const bx = X(-470) + S;
    text(g, 'ENERGY DRINK', bx, Y(845), 42, { fill: c.ink, ls: 5 });
    text(g, 'Vitalizes body and mind.', bx, Y(888), 31, { fill: c.ink, ls: 3 });
    text(g, '250 mL (8.4 FL OZ)', bx, Y(928), 31, { fill: c.ink, ls: 2 });
  }
  function original(g) {
    const blue = '#17268a', sil = '#c6c9cf', red = '#d5113a';
    const poly = (c, p) => { g.fillStyle = c; g.beginPath(); p.forEach(([t, f]) => g.lineTo(X(t), Y(f))); g.fill(); };
    g.fillStyle = blue; g.fillRect(0, 0, 1280, 1891);
    poly(sil, [[500, 0], [1700, 0], [1700, 508], [120, 508]]); poly(sil, [[120, 508], [-1700, 508], [-1700, 1000], [-690, 1000], [-190, 508]]);
    text(g, 'Red Bull', CX, Y(449), 196, { w: 800, fill: red, fit: 960, align: 'center', max: 1.3 });
    const sy = Y(514); g.fillStyle = '#ffca1a'; g.beginPath(); g.arc(CX, sy, 92, 0, 7); g.fill();
    for (const s of [1, -1]) {
      g.save(); g.translate(CX, sy); g.scale(s * 0.9, 0.9); g.lineJoin = g.lineCap = 'round';
      const n = SMALL.length, at = i => SMALL[(i + n) % n];
      const body = () => { g.beginPath(); g.moveTo((at(0)[0] + at(-1)[0]) / 2, (at(0)[1] + at(-1)[1]) / 2); for (let i = 0; i < n; i++) g.quadraticCurveTo(...at(i), (at(i)[0] + at(i + 1)[0]) / 2, (at(i)[1] + at(i + 1)[1]) / 2); g.closePath(); };
      const tail = () => { g.beginPath(); g.moveTo(-210, 0); g.bezierCurveTo(-245, -14, -206, -42, -226, -62); g.bezierCurveTo(-232, -72, -240, -72, -244, -78); };
      g.strokeStyle = '#ffd95a'; g.lineWidth = 13; body(); g.stroke(); tail(); g.lineWidth = 17; g.stroke();
      g.fillStyle = red; body(); g.fill(); tail(); g.strokeStyle = red; g.lineWidth = 9; g.stroke();
      g.strokeStyle = '#7d0a20'; g.lineWidth = 4; for (const q of [[-172, 10, -140, -8, -110, 14], [-104, -28, -84, -4, -92, 30], [-70, -20, -56, 6, -52, 34]]) { g.beginPath(); g.moveTo(q[0], q[1]); g.quadraticCurveTo(q[2], q[3], q[4], q[5]); g.stroke(); }
      g.restore();
    }
    text(g, 'ENERGY DRINK', CX, Y(605), 62, { fill: red, fit: 900, align: 'center', ls: 26, max: 1.6 });
    const y0 = Y(864), y1 = Y(913), mx = X(-600);
    g.fillStyle = blue; g.fillRect(0, y0, mx, y1 - y0); g.fillStyle = '#d9dce2'; g.fillRect(mx, y0, 1280, y1 - y0); g.strokeStyle = '#eceef2'; g.lineWidth = 5; g.strokeRect(-10, y0, 1300, y1 - y0);
    text(g, 'Vitalizes body and mind.', mx + 26, y1 - 32, 36, { w: 500, fill: '#26328a', ls: 2, fit: 740 });
    text(g, 'With Taurine.', mx - 20, y1 - 32, 34, { w: 500, fill: '#eceef2', align: 'right' });
  }
  RB.drawLabel = function (f, W) {
    const c = document.createElement('canvas'), k = W / 1280; // рисунок на банке повторяется дважды, поэтому хватает одной половины
    c.width = W; c.height = Math.round(1891 * k); const g = c.getContext('2d'); g.scale(k, k);
    {
      g.save(); g.beginPath(); g.rect(0, 0, 1280, 1891); g.clip(); f.can.original ? original(g) : edition(g, f.can);
      g.fillStyle = '#c2c5cb'; g.fillRect(0, Y(966), 1280, 200); g.fillRect(0, 0, 1280, Y(37)); g.restore();
    }
    return c;
  };
})();
;
/* ==================== fruits ==================== */
// Фрукты: настоящие 3D-сканы и объёмные срезы, у которых на торце фото мякоти. Модели лежат готовыми в папке fruits.
// Все покрыты плёнкой сока и каплями. Авторы сканов указаны внизу страницы.
// Данные хранятся в обычных скриптах: только так браузер прочтёт их у сайта, открытого двойным щелчком.
RB.packs = {}; RB.pack = (name, d) => { RB.packs[name] = d; };
RB.fetchPack = (src, name) => new Promise((ok, no) => {
  const s = document.createElement('script'); s.src = src; s.onerror = () => { s.remove(); no(new Error('Нет файла ' + src)); };
  s.onload = () => { const d = RB.packs[name]; delete RB.packs[name]; s.remove(); d ? ok(d) : no(new Error('Повреждён файл ' + src)); }; document.head.append(s);
});
RB.makeFruits = function (THREE, { lite, dropTex }) {
  // rough: шероховатость, coat: плёнка сока, sat/gain: насыщенность и яркость, drops: капли
  const LOOK = { pineapple: { rough: 0.55, coat: 0.45, sat: 1.3, gain: 2, drops: 0.7 }, dragon: { rough: 0.45, coat: 0.6, sat: 1.12, gain: 1.45 }, grapes: { rough: 0.3, coat: 0.8, tint: [1.5, 0.75, 1.9], gain: 1.7, sat: 1 }, coconut: { rough: 0.85, coat: 0.05, drops: 0, gain: 1.35 }, coconutCut: { rough: 0.6, coat: 0.3, gain: 1.25, drops: 0.4 },
    kiwi: { rough: 0.8, coat: 0.05, drops: 0, gain: 1.3 }, blueberry: { rough: 0.5, coat: 0.3, gain: 1.9, sat: 1.15, drops: 0.6 }, strawberry: { rough: 0.32, coat: 1, sat: 1.1 }, fig: { rough: 0.45, coat: 0.5, sat: 1.2, gain: 1.2 }, peach: { rough: 0.6, coat: 0.35, sat: 1.25 }, apricot: { sat: 1.15, rough: 0.5, coat: 0.45 }, nectarine: { rough: 0.35, coat: 0.75, sat: 1.1 } };
  function wet(m, o = {}) {
    const u = { uDrop: { value: dropTex }, uWet: { value: o.drops ?? 1 }, uSat: { value: o.sat ?? 1.08 }, uGain: { value: new THREE.Vector3(...(o.tint || [1, 1, 1])).multiplyScalar(o.gain ?? 1.08) } };
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOp,vOn;').replace('#include <begin_vertex>', '#include <begin_vertex>\n{ mat3 q=mat3(modelMatrix); vec3 sc=vec3(length(q[0]),length(q[1]),length(q[2])); vOp=position*sc; vOn=normal; }');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vOp,vOn; uniform sampler2D uDrop; uniform float uWet,uSat; uniform vec3 uGain; float dewH=0.; vec2 dewD=vec2(0.);`)
        .replace('#include <color_fragment>', `#include <color_fragment>
        { vec3 a=abs(vOn); vec2 q=(a.z>a.x&&a.z>a.y?vOp.xy:a.y>a.x?vOp.xz:vOp.zy)*.62; vec2 dx=dFdx(q),dy=dFdy(q); if(dot(dx,dx)+dot(dy,dy)<.002){
          dewH=texture2D(uDrop,q).r; dewD=vec2(texture2D(uDrop,q+dx).r-dewH,texture2D(uDrop,q+dy).r-dewH)*uWet; dewH*=uWet; }
          diffuseColor.rgb*=uGain; float l=dot(diffuseColor.rgb,vec3(.3,.59,.11)); diffuseColor.rgb=max(mix(vec3(l),diffuseColor.rgb,uSat),0.);
          float dd=smoothstep(.12,.3,dewH); diffuseColor.rgb*=1.-dd*.18+.5*dd*clamp(-dewD.y*4.,-.3,.6); }`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.06,smoothstep(.12,.3,dewH));')
        .replace('#include <clearcoat_normal_fragment_maps>', `#include <clearcoat_normal_fragment_maps>
        { vec3 sx=normalize(dFdx(-vViewPosition)), sy=normalize(dFdy(-vViewPosition)); vec3 g=(sx*dewD.x+sy*dewD.y)*7.; float gl=length(g); g*=min(1.,1.1/max(gl,1e-4)); normal=normalize(normal-g*.8); clearcoatNormal=normalize(clearcoatNormal-g); }`);
    };
    return m;
  }

  /* ---------- Готовые модели из папки fruits ---------- */
  const bytes = t => { const s = atob(t), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u.buffer; };
  const texture = async (d, color) => {
    const im = new Image(); im.src = d.src; await im.decode(); let src = im; const k = lite ? Math.min(1, 1024 / Math.max(im.width, im.height)) : 1; // телефону хватает текстур 1K
    if (k < 1) { src = document.createElement('canvas'); src.width = im.width * k; src.height = im.height * k; src.getContext('2d').drawImage(im, 0, 0, src.width, src.height); }
    const t = new THREE.Texture(src); t.flipY = !!d.flip; [t.wrapS, t.wrapT] = d.wrap; if (color) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t;
  };
  async function build(name) {
    const d = await RB.fetchPack(name + '.js', name), look = LOOK[name] || {}, out = new THREE.Group(), isColor = new Set(d.meshes.map(m => m.map)), done = new Map();
    const tex = await Promise.all(d.imgs.map((x, i) => texture(x, isColor.has(i))));
    for (const m of d.meshes) {
      const g = new THREE.BufferGeometry(), P = new Int16Array(bytes(m.p)), pos = new Float32Array(P.length); for (let i = 0; i < P.length; i++) pos[i] = P[i] / 32767 * m.k;
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Int16Array(bytes(m.nr)), 3, true)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(bytes(m.uv)), 2));
      g.setIndex(new THREE.BufferAttribute(m.big ? new Uint32Array(bytes(m.i)) : new Uint16Array(bytes(m.i)), 1)); const t = tex[m.map] || null;
      if (m.c) { // срез: мякоть с фотографии и кожура
        out.userData.face = true; const C = new Uint8Array(bytes(m.c)), col = new Float32Array(C.length); for (let i = 0; i < C.length; i++) col[i] = (C[i] / 255) ** 2;
        g.setAttribute('color', new THREE.BufferAttribute(col, 3)); m.groups.forEach(x => g.addGroup(...x));
        const flesh = wet(new THREE.MeshPhysicalMaterial({ map: t, bumpMap: t, bumpScale: 1.1, emissiveMap: t, emissive: '#fff', emissiveIntensity: 0.2, roughness: 0.42, specularIntensity: 0.4, clearcoat: 0.2, clearcoatRoughness: 0.12, envMapIntensity: 0.62 }), { sat: 1.2, gain: 1.02, drops: 0.55 });
        const peel = wet(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.12, envMapIntensity: 0.9 }), { sat: 1.15 });
        out.add(new THREE.Mesh(g, [flesh, peel])); continue;
      }
      const key = [m.map, m.nm, m.color, m.side, m.at].join();
      if (!done.has(key)) {
        const M = wet(new THREE.MeshPhysicalMaterial({ map: t, color: m.color || '#fff', normalMap: tex[m.nm] || null, roughness: look.rough ?? 0.4, metalness: 0, clearcoat: look.coat ?? 0.7, clearcoatRoughness: 0.08, envMapIntensity: 0.9, side: m.side, alphaTest: m.at }), look);
        if (m.ns) M.normalScale.fromArray(m.ns); done.set(key, M);
      }
      out.add(new THREE.Mesh(g, done.get(key)));
    }
    out.userData.face = !!out.userData.face; out.userData.name = name; return out;
  }
  const cache = {};
  return name => cache[name] || (cache[name] = build(name).catch(e => { delete cache[name]; throw e; }));
};

// Объёмный шум запечён в 3D-текстуру: одна выборка вместо восьми вычислений на каждый шаг луча
RB.noise3 = function (THREE) {
  if (RB.noiseU) return RB.noiseU;
  const S = 64, d = new Uint8Array(S * S * S), fr = v => v - Math.floor(v), h = v => fr(v * 0.3183099 + 0.1) * 17;
  for (let z = 0, i = 0; z < S; z++) for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const a = h(x), b = h(y), c = h(z); d[i++] = fr(a * b * c * (a + b + c)) * 255; }
  const t = new THREE.Data3DTexture(d, S, S, S); t.format = THREE.RedFormat; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true;
  return (RB.noiseU = { value: t });
};
RB.NOISE = 'uniform highp sampler3D uN3; float n3(vec3 x){ vec3 i=floor(x),f=x-i; f=f*f*(3.-2.*f); return texture(uN3,(i+f+.5)/64.).r; }';

// Лёд: преломление сцены плюс всё, что бывает внутри настоящего кубика: мутная сердцевина, пузырьки, трещины, грани с изнанки.
RB.makeIce = function (THREE, { lite, envU }) {
  const geos = [0, 1, 2].map(v => {
    const g = new THREE.BoxGeometry(1, 1, 1, 26, 26, 26), p = g.attributes.position, n = g.attributes.normal, a = new THREE.Vector3(), q = new THREE.Vector3(), I = 0.345, R = 0.075;
    const nz = (x, y, z) => Math.sin(x * 5.1 + v * 2) * Math.sin(y * 4.3 + v) * Math.sin(z * 4.7 + 1) * 0.6 + Math.sin(x * 11 + y * 7 + v) * Math.sin(z * 9 - y * 6) * 0.3;
    for (let i = 0; i < p.count; i++) { a.fromBufferAttribute(p, i).multiplyScalar(0.84); q.copy(a).clampScalar(-I, I); a.sub(q); if (a.lengthSq() < 1e-9) a.fromBufferAttribute(n, i); a.normalize(); q.addScaledVector(a, R + nz(q.x, q.y, q.z) * 0.03); const k = 1 + q.y * (0.12 - v * 0.09); p.setXYZ(i, q.x * k * (1 + v * 0.08), q.y * (0.94 - v * 0.07), q.z * k); }
    // общие нормали на рёбрах коробки
    g.computeVertexNormals(); const map = new Map(); for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(x => x.toFixed(3)).join(); const e = map.get(k); if (e) { e.v.add(new THREE.Vector3().fromBufferAttribute(n, i)); e.i.push(i); } else map.set(k, { v: new THREE.Vector3().fromBufferAttribute(n, i), i: [i] }); }
    map.forEach(e => { e.v.normalize(); e.i.forEach(i => n.setXYZ(i, e.v.x, e.v.y, e.v.z)); }); return g;
  });
  const m = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.04, transmission: 1, thickness: 0.55, ior: 1.31, envMapIntensity: 1.1 });
  m.onBeforeCompile = s => {
    s.uniforms.uEnv = envU; s.uniforms.uN3 = RB.noise3(THREE); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO,vNO,vCO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position; vNO=normal; vCO=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vO,vNO,vCO; uniform sampler2D uEnv;
      float h3(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
      ${RB.NOISE}
      vec3 envAt(vec3 d){ return min(texture2D(uEnv,vec2(atan(d.z,d.x)*.1591549+.5,asin(clamp(d.y,-1.,1.))*.3183099+.5)).rgb,vec3(6.)); }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=.025+.2*smoothstep(.55,.85,n3(vO*7.+3.));')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec3 q=vO*8.; vec3 w=vec3(n3(q),n3(q+17.),n3(q+31.))-.5; vec3 w2=vec3(n3(q*4.),n3(q*4.+9.),n3(q*4.+21.))-.5; normal=normalize(normal+w*.34+w2*.09); }`)
      .replace('#include <transmission_fragment>', `#include <transmission_fragment>
        { vec3 rd=refract(normalize(vO-vCO),normalize(vNO),.763); vec3 b=vec3(.41); vec3 tt=(sign(rd)*b-vO)/(rd+vec3(1e-5)); tt=max(tt,0.); float L=min(tt.x,min(tt.y,tt.z));
          float cloud=0.,crack=0.,bub=0.; float j=h3(vec3(gl_FragCoord.xy,1.)); const int NS=${lite ? 8 : 12};
          for(int i=0;i<NS;i++){ vec3 p=vO+rd*L*(float(i)+j)/float(NS);
            float r=length(p*vec3(1.05,.85,1.05)+(vec3(n3(p*4.),n3(p*4.+5.),n3(p*4.+9.))-.5)*.28);
            float f=n3(p*vec3(9.,26.,9.)); cloud+=smoothstep(.25,.02,r)*smoothstep(.4,.85,f*.7+n3(p*30.)*.4)*L*1.5;
            bub+=smoothstep(.83,.9,n3(p*vec3(30.,16.,30.)))*smoothstep(.36,.12,r)*L*2.5;
            float w=(n3(p*5.)-.5)*.16;
            float c1=abs(dot(p,vec3(.62,.35,.7))-.07+w), c2=abs(dot(p,vec3(-.55,.75,.36))+.1-w), c3=abs(dot(p,vec3(.2,-.5,.84))+.17+w);
            float st=L/float(NS); crack+=(smoothstep(st*.8+.004,0.,c1)*smoothstep(.42,.6,n3(p*3.+2.))+smoothstep(st*.8+.004,0.,c2)*smoothstep(.48,.62,n3(p*3.+8.))+.7*smoothstep(st*.8+.004,0.,c3)*smoothstep(.5,.66,n3(p*3.+15.)))*(.35+.65*n3(p*24.)); }
          vec3 ep=vO+rd*L, an=abs(ep)/b; float edge=max(min(an.x,an.y),min(max(an.x,an.y),an.z)); vec3 N2=tt.x<=L+1e-4?vec3(sign(rd.x),0.,0.):tt.y<=L+1e-4?vec3(0.,sign(rd.y),0.):vec3(0.,0.,sign(rd.z));
          vec3 back=envAt(reflect(rd,N2)); vec3 lit=vec3(.93,.97,1.)*(.62+.5*clamp(normal.y*.6+.5,0.,1.));
          float cl=1.-exp(-cloud); totalDiffuse*=vec3(.94,.985,1.)*(1.-.42*smoothstep(.86,1.,edge)); totalDiffuse+=back*vec3(.1,.115,.125);
          totalDiffuse=mix(totalDiffuse,lit,cl*.7); totalDiffuse+=lit*(min(crack,1.3)*.42+min(bub,1.)*.45); totalDiffuse+=vec3(.75,.9,1.)*.08*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.); }`);
  };
  return i => { const o = new THREE.Mesh(geos[i % 3], m); o.scale.setScalar(1); return o; };
};
;
/* ==================== lid ==================== */
// Крышка банки по фотографиям настоящей: штампованная панель с валиками и насечкой, прокатанный ключ с быком, заклёпка.
// При открытии хвост ключа поднимается, носик продавливает язычок внутрь, в отверстии видно напиток.
RB.makeLid = function (THREE, { lite }) {
  const g = new THREE.Group(), PI = Math.PI, V3 = (...a) => new THREE.Vector3(...a), S = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, G = (d, w) => Math.exp(-d * d / (w * w));
  const R0 = 0.36, Y0 = 1.2, OX = 0.187, TX = 0.088;
  const edge = t => { const c = Math.cos(t), s = Math.sin(t); return Math.pow(Math.pow(Math.abs(c / (c > 0 ? 0.132 : 0.125)), 2.3) + Math.pow(Math.abs(s / 0.112), 2.3), -1 / 2.3); };
  const sdO = (x, z) => Math.hypot(x - OX, z) - edge(Math.atan2(z, x - OX));
  const cap = (x, z) => { const t = Math.min(0.19, Math.max(-0.2, x)); return Math.hypot(x - t, z) - 0.146; };
  const box = (x, z, x0, x1, w) => { const dx = Math.max(x0 - x, x - x1), dz = Math.abs(z) - w; return Math.hypot(Math.max(dx, 0), Math.max(dz, 0)) + Math.min(Math.max(dx, dz), 0); };
  function h(x, z) {
    const o = sdO(x, z), c = cap(x, z), r = Math.hypot(x, z); let y = -0.013 * (1 - S(-0.012, 0.012, c)) + 0.004 * G(c - 0.02, 0.01);
    y += 0.008 * G(o - 0.017, 0.008) - 0.005 * G(o - 0.002, 0.0035);                         // валик и насечка вокруг отверстия
    if (o < 0) y += 0.006 * (S(-0.05, -0.036, o) - S(-0.03, -0.018, o)) - 0.003 * S(-0.036, -0.05, o); // рельеф язычка
    y += 0.007 * (G(Math.abs(z) - 0.122, 0.007) * S(-0.17, -0.12, x) * S(0.03, -0.02, x));      // рёбра по бокам ключа
    y -= 0.016 * (1 - S(0.02, 0.085, Math.hypot((x + 0.255) * 1.1, z)));                        // ямка под палец
    y += 0.005 * G(r - 0.345, 0.006); return y;
  }
  const ao = (x, z) => { const r = Math.hypot(x, z), o = sdO(x, z); return (1 - 0.62 * (1 - S(-0.035, 0.04, box(x + 0.006, z - 0.012, -0.26, TX, 0.1)))) * (1 - 0.45 * S(0.335, 0.36, r)) * (1 - 0.35 * G(o - 0.002, 0.005)) * (1 - 0.18 * G(cap(x, z), 0.012)); };
  // матовый прокат: тонкие продольные риски
  const N = lite ? 512 : 1024, cv = document.createElement('canvas'); cv.width = cv.height = N; { const q = cv.getContext('2d'); q.fillStyle = 'rgb(128,150,128)'; q.fillRect(0, 0, N, N); for (let i = 0; i < N * 5; i++) { const v = 105 + Math.random() * 90 | 0; q.fillStyle = `rgba(${v},${v},${v},${0.1 + Math.random() * 0.22})`; q.fillRect(Math.random() * N * 1.4 - N * 0.4, Math.random() * N, N * (0.1 + Math.random() * 0.7), 0.6 + Math.random() * 1.1); }
    for (let i = 0; i < 26; i++) { q.strokeStyle = `rgba(210,210,210,${0.08 + Math.random() * 0.14})`; q.lineWidth = 0.7; q.beginPath(); const x = Math.random() * N, y = Math.random() * N, a = Math.random() * 7; q.moveTo(x, y); q.lineTo(x + Math.cos(a) * 60, y + Math.sin(a) * 60); q.stroke(); } }
  const tx = new THREE.CanvasTexture(cv); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.anisotropy = 8;
  const metal = (o = {}) => new THREE.MeshPhysicalMaterial({ color: '#cfd2d6', metalness: 1, roughness: 0.42, roughnessMap: tx, bumpMap: tx, bumpScale: 0.35, envMapIntensity: 1.05, vertexColors: true, side: THREE.DoubleSide, ...o });
  const panelM = metal({ metalness: 0.7, color: '#d6d8db', roughness: 0.46 }), tabM = metal({ color: '#e6e8ea', metalness: 0.82, roughness: 0.27, bumpScale: 0.12, vertexColors: false }), cutM = metal({ color: '#f0f1f3', roughness: 0.2, bumpScale: 0, vertexColors: false });
  const grid = (rows, cols, at) => { const P = [], C = [], U = [], NN = [], I = []; for (let i = 0; i <= rows; i++) for (let j = 0; j <= cols; j++) { const [x, z] = at(i / rows, j / cols * PI * 2), e = 0.0012, y = h(x, z), n = V3(-(h(x + e, z) - h(x - e, z)) / (2 * e), 1, -(h(x, z + e) - h(x, z - e)) / (2 * e)).normalize(), a = ao(x, z); P.push(x, Y0 + y, z); NN.push(n.x, n.y, n.z); C.push(a, a, a); U.push(x * 1.3 + 0.5, z * 1.3 + 0.5); if (i < rows && j < cols) { const k = i * (cols + 1) + j, l = k + cols + 1; I.push(k, k + 1, l, k + 1, l + 1, l); } }
    const b = new THREE.BufferGeometry(); for (const [k, v, s] of [['position', P, 3], ['normal', NN, 3], ['color', C, 3], ['uv', U, 2]]) b.setAttribute(k, new THREE.Float32BufferAttribute(v, s)); b.setIndex(I); return b; };
  const Q = lite ? 144 : 224;
  const out = t => { const c = Math.cos(t), b = OX * c; return -b + Math.sqrt(b * b - OX * OX + R0 * R0); };
  g.add(new THREE.Mesh(grid(lite ? 60 : 96, Q, (s, t) => { const r = edge(t) + (out(t) - edge(t)) * Math.pow(s, 1.35); return [OX + Math.cos(t) * r, Math.sin(t) * r]; }), panelM));
  const ring = (fn, r, m, sq = 1) => { const c = new THREE.CatmullRomCurve3(fn, true, 'centripetal'), x = new THREE.Mesh(new THREE.TubeGeometry(c, Math.max(96, fn.length * 3), r, 10, true), m); if (sq !== 1) x.geometry.translate(0, 0, 0); return x; };
  const around = (k, y) => Array.from({ length: 60 }, (_, i) => { const t = i / 60 * PI * 2, r = edge(t) * k; return V3(OX + Math.cos(t) * r, y, Math.sin(t) * r); });
  g.add(ring(around(1.0, Y0 - 0.0175), 0.0035, cutM));
  // язычок
  const hx = OX - 0.12, hy = Y0 - 0.014, flap = new THREE.Group(); flap.position.set(hx, hy, 0); const fl = new THREE.Mesh(grid(26, Q, (s, t) => { const r = edge(t) * 0.985 * Math.max(s, 0.001); return [OX + Math.cos(t) * r, Math.sin(t) * r]; }), panelM); fl.position.set(-hx, -hy, 0); flap.add(fl); g.add(flap);
  // внутри банки
  const inside = new THREE.Group(); inside.visible = false; g.add(inside);
  inside.add(new THREE.Mesh(new THREE.LatheGeometry([[0.358, 1.183], [0.43, 1.12], [0.49, 1.0], [0.5, 0.8]].map(p => new THREE.Vector2(...p)), 64), new THREE.MeshStandardMaterial({ color: '#5a5d63', metalness: 0.9, roughness: 0.5, side: THREE.DoubleSide, envMapIntensity: 0.35 })));
  const juiceM = new THREE.MeshPhysicalMaterial({ roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 0.7 }), pool = new THREE.Mesh(new THREE.CircleGeometry(0.47, 48).rotateX(-PI / 2), juiceM); pool.position.y = 1.075; inside.add(pool);

  // ключ
  const tab = new THREE.Group(), half = [[TX, 0], [0.084, 0.042], [0.066, 0.078], [0.02, 0.091], [-0.05, 0.087], [-0.12, 0.092], [-0.195, 0.105], [-0.24, 0.088], [-0.26, 0.046]], line = [...half, [-0.264, 0], ...half.slice(1).reverse().map(([x, z]) => [x, -z])];
  const bend = b => { const p = b.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setY(i, p.getY(i) + 0.28 * Math.max(0, -x - 0.05) ** 2 + 0.6 * Math.max(0, x - 0.05) ** 2); } b.computeVertexNormals(); return b; };
  const outline = new THREE.CatmullRomCurve3(line.map(([x, z]) => V3(x, 0, z)), true, 'centripetal'), rim = new THREE.TubeGeometry(outline, 160, 0.0115, 14, true); tab.add(new THREE.Mesh(bend(rim), tabM));
  const sh = new THREE.Shape(outline.getPoints(120).map(p => new THREE.Vector2(p.x, p.z))), win = [[-0.052, -0.046], [0.03, -0.046], [0.044, -0.03], [0.044, 0.03], [0.03, 0.046], [-0.052, 0.046], [-0.062, 0.034], [-0.062, -0.034]], bull = RB.BULL_SMALL.map(([x, y]) => [-0.166 + (y - 4) * 0.00047, (x + 137) * 0.00047]);
  const hole = (pts, tight) => { const c = new THREE.CatmullRomCurve3(pts.map(([x, z]) => V3(x, 0, z)), true, 'catmullrom', tight), q = new THREE.Path(c.getPoints(80).map(p => new THREE.Vector2(p.x, p.z))); sh.holes.push(q); return c; };
  const wc = hole(win, 0.3); hole(bull, 0.4);
  tab.add(new THREE.Mesh(bend(new THREE.ExtrudeGeometry(sh, { depth: 0.004, bevelSize: 0.0015, bevelThickness: 0.0015, bevelSegments: 2, curveSegments: 40 }).rotateX(PI / 2)), tabM));
  tab.add(new THREE.Mesh(bend(new THREE.TubeGeometry(wc, 90, 0.0055, 10, true)), tabM));
  const ov = Array.from({ length: 40 }, (_, i) => V3(-0.168 + Math.cos(i / 40 * 2 * PI) * 0.06, 0.001, Math.sin(i / 40 * 2 * PI) * 0.074)); tab.add(new THREE.Mesh(bend(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ov, true), 90, 0.0065, 10, true)), tabM));
  const pivot = new THREE.Group(); pivot.position.set(0.04, Y0 + 0.008, 0); tab.position.set(-0.04, 0, 0); pivot.add(tab); g.add(pivot);
  // площадка и заклёпка остаются на крышке
  const tongue = new THREE.Shape(); { const a = 0.036, x0 = -0.045, x1 = 0.05, r = 0.014; tongue.moveTo(x0 + r, -a); tongue.lineTo(x1, -a); tongue.lineTo(x1, a); tongue.lineTo(x0 + r, a); tongue.quadraticCurveTo(x0, a, x0, a - r); tongue.lineTo(x0, -a + r); tongue.quadraticCurveTo(x0, -a, x0 + r, -a); }
  const tg = new THREE.Mesh(new THREE.ExtrudeGeometry(tongue, { depth: 0.003, bevelSize: 0.0015, bevelThickness: 0.0015, bevelSegments: 2 }).rotateX(PI / 2), tabM); tg.position.y = Y0 + 0.003; g.add(tg);
  const rv = new THREE.Mesh(new THREE.LatheGeometry([[0, 0.012], [0.01, 0.0125], [0.0215, 0.012], [0.026, 0.009], [0.027, 0.004], [0.03, 0.0015], [0.035, 0]].map(p => new THREE.Vector2(...p)), 40), cutM); rv.position.y = Y0 + 0.004; g.add(rv);

  // капли напитка на крышке после открытия
  const nb = 34, wetM = new THREE.MeshPhysicalMaterial({ transparent: true, opacity: 0.62, roughness: 0.03, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.3, depthWrite: false }), beads = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 20, 10, 0, PI * 2, 0, PI / 2), wetM, nb), spots = []; beads.frustumCulled = false; g.add(beads);
  for (let i = 0, k = 0; i < nb && k < 4000; k++) { const a = Math.random() * PI * 2, r = 0.33 * Math.sqrt(Math.random()), x = Math.cos(a) * r, z = Math.sin(a) * r, s = 0.004 + 0.02 * Math.random() ** 2.4; if (sdO(x, z) < s + 0.012 || box(x, z, -0.27, 0.1, 0.105) < s || spots.some(p => Math.hypot(p[0] - x, p[1] - z) < p[2] + s)) continue; spots.push([x, z, s, 0.7 + Math.random() * 0.6]); i++; }
  const M = new THREE.Matrix4(); let was = -1;
  const mouth = new THREE.Object3D(); mouth.position.set(OX + 0.01, Y0 + 0.005, 0); const spout = new THREE.Object3D(); spout.position.set(0.455, 1.288, 0); g.add(mouth, spout);
  const api = { group: g, mouth, spout,
    // lift: ключ 0…1, open: язычок 0…1, wet: мокрая крышка 0…1
    set(lift, open, wet, juice) {
      pivot.rotation.z = -1.08 * lift; pivot.position.y = Y0 + 0.008 + 0.012 * lift; flap.rotation.z = -1.32 * open; inside.visible = open > 0.001; juiceM.color.copy(juice).multiplyScalar(0.42); wetM.color.copy(juice).multiplyScalar(0.8);
      beads.visible = wet > 0.01; if (wet !== was) { was = wet; spots.forEach(([x, z, s, e], i) => { const k = Math.max(0.0001, s * Math.min(1, wet * 1.5)); M.makeScale(k, k * 0.45, k * e).setPosition(x, Y0 + h(x, z), z); beads.setMatrixAt(i, M); }); beads.instanceMatrix.needsUpdate = true; }
    } };
  api.set(0, 0, 0, new THREE.Color('#fff')); return api;
};
;
/* ==================== glass ==================== */
// Стакан с напитком. Каждый луч честно проходит стекло, напиток и лёд: преломляется на границах, теряет цвет в толще
// и только потом видит фон. Струя из банки, уровень, пена и пузырьки живут в том же объёме.
RB.makeGlass = function (THREE, { envU, lite }) {
  const g = new THREE.Object3D(); g.visible = false; const H = 1.5, BASE = 0.13, V4 = () => new THREE.Vector4(), ri = y => 0.325 + 0.06 * y;
  const U = { uN3: RB.noise3(THREE), tBg: { value: null }, tDepth: { value: null }, uEnv: envU, uRes: { value: new THREE.Vector2(1, 1) }, uW2L: { value: new THREE.Matrix4() }, uL2W: { value: new THREE.Matrix4() }, uVP: { value: new THREE.Matrix4() }, uCam: { value: new THREE.Vector3() }, uK: { value: 1 },
    uL: { value: 0 }, uT: { value: 0 }, uFizz: { value: 0 }, uA: { value: 1 }, uJ: { value: new THREE.Color() }, uTurb: { value: 0.1 }, uAmb: { value: new THREE.Color() },
    uM: { value: new THREE.Vector3() }, uV: { value: new THREE.Vector3() }, uG: { value: 2.6 }, uAge: { value: -1 }, uStop: { value: 3 }, uIp: { value: [V4(), V4(), V4()] }, uIr: { value: [0, 1, 2].map(() => new THREE.Matrix3()) } };
  const mat = new THREE.ShaderMaterial({ uniforms: U, side: THREE.BackSide, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec3 vP; void main(){ vP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }',
    fragmentShader: `varying vec3 vP; uniform sampler2D tBg,tDepth,uEnv; uniform vec2 uRes; uniform mat4 uW2L,uL2W,uVP; uniform vec3 uCam,uJ,uAmb,uM,uV; uniform float uK,uL,uT,uFizz,uA,uTurb,uG,uAge,uStop; uniform vec4 uIp[3]; uniform mat3 uIr[3];
      #define H 1.5
      #define B ${BASE}
      float h1(float n){ return fract(sin(n*91.345)*47453.545); } float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      ${RB.NOISE}
      float ri(float y){ return .325+.06*y; }
      float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
      float sect(vec2 d,float r){ d+=r; return length(max(d,0.))+min(max(d.x,d.y),0.)-r; }
      float tAt(float y){ float dy=max(uM.y-y,0.), b=max(-uV.y,0.); return (-b+sqrt(b*b+4.*uG*dy))/(2.*uG); }
      float stream(vec3 p){ if(uAge<0.||uAge>uStop+1.4) return 9.; if(p.y>uM.y+.05) return length(p-uM);
        float t=tAt(p.y), vy=max(-uV.y,0.)+2.*uG*t, sp=length(vec2(uV.x,vy)); vec2 q=p.xz-uM.xz-uV.xz*t;
        float tail=smoothstep(uAge-uStop-.02,uAge-uStop+.3,t), r=clamp(.066*sqrt(1.15/(sp+.45)),.024,.066)*mix(.35,1.,tail);
        float an=t*4.5+.25*sin(uT*2.3), e=.42*sin(t*17.-uT*.9)*exp(-t*1.6)+.12*sin(t*31.-uT*13.); float c=cos(an),s=sin(an); q=mat2(c,-s,s,c)*q; q/=vec2(1.+e,1.-e*.7);
        float d=(length(q)-r-.0022*sin(t*70.-uT*30.)*smoothstep(.05,.4,t))*.72; return max(d,max(t-uAge,uAge-uStop-t)*sp*.7); }
      vec2 hit(){ return uM.xz+uV.xz*tAt(uL); }
      float surf(vec2 q){ float r=length(q), d=length(q-hit()); float w=uFizz*(.011*sin(d*42.-uT*19.)*exp(-d*4.)+.008*sin(q.x*23.+uT*11.)*sin(q.y*19.-uT*9.)+.022*exp(-pow((d-.075)*22.,2.))); return uL+w+.0012*sin(q.x*9.+uT*1.7)+.011*exp(-(ri(uL)-r)*42.); }
      float ice(vec3 p){ float d=9.; for(int i=0;i<3;i++){ float s=uIp[i].w; if(s<.001) continue; vec3 q=p-uIp[i].xyz; float o=length(q)-s*1.75; if(o>.05){ d=min(d,o); continue; } q=uIr[i]*q; vec3 a=abs(q)-s*.78; float b=length(max(a,0.))+min(max(a.x,max(a.y,a.z)),0.)-s*.22; b+=s*.035*sin(q.x*11./s*.35+float(i))*sin(q.y*9./s*.35)*sin(q.z*10./s*.35+1.); d=min(d,b*.92); } return d; }
      vec3 map(vec3 p){ float r=length(p.xz), R=ri(p.y); float o=sect(vec2((r-R-.021)*.998,abs(p.y-H*.5)-H*.5),p.y>.75?.0098:.03), c=sect(vec2((r-R)*.998,B+.012*exp(-r*r*40.)-p.y),.045);
        float gl=max(o,-c), l=max(c-.004,p.y-surf(p.xz)); if(uL<B+.012) l=9.; l=smin(l,stream(p),.022); return vec3(gl,l,ice(p)); }
      int med(vec3 m){ return m.x<0.?1:m.z<0.?3:m.y<0.?2:0; }
      vec3 nor(vec3 p,int k){ const vec2 e=vec2(1.,-1.)*.0011; vec3 a=map(p+e.xyy),b=map(p+e.yyx),c=map(p+e.yxy),d=map(p+e.xxx); vec4 v=k==1?vec4(a.x,b.x,c.x,d.x):k==3?vec4(a.z,b.z,c.z,d.z):vec4(a.y,b.y,c.y,d.y); return normalize(e.xyy*v.x+e.yyx*v.y+e.yxy*v.z+e.xxx*v.w+1e-7); }
      vec3 env(vec3 d){ d=normalize(mat3(uL2W)*d); vec3 c=min(texture2D(uEnv,vec2(atan(d.z,d.x)*.1591549+.5,asin(clamp(d.y,-1.,1.))*.3183099+.5)).rgb,vec3(5.));
        float az=atan(d.x,d.z); c+=2.6*smoothstep(.2,.15,abs(az+.95))*smoothstep(.75,.6,abs(d.y-.05))+1.1*smoothstep(.09,.06,abs(az-1.25))*smoothstep(.7,.55,abs(d.y)); return c; }
      vec3 back(vec3 p,vec3 rd){ vec3 w=(uL2W*vec4(p,1.)).xyz, d=normalize(mat3(uL2W)*rd); vec3 e=env(rd)*.42+uAmb*.5; if(d.z>-.08) return e; vec3 q=w+d*((-1.4-w.z)/d.z); vec4 c=uVP*vec4(q,1.); vec2 u=c.xy/c.w*.5+.5; vec2 o=abs(u-.5); float k=smoothstep(.62,.48,max(o.x,o.y))*smoothstep(-.12,-.42,d.z);
        return mix(e,texture2D(tBg,clamp(u,.004,.996)).rgb,k); }
      // пузырьки, прилипшие к стенке и бегущие вверх: смещение нормали и блик
      vec3 bub(vec3 p){ vec2 a=vec2(atan(p.x,p.z)*.36,p.y); vec3 o=vec3(0.); for(int k=0;k<2;k++){ float s=k==0?.03:.05; vec2 q=a/s; if(k==1) q.y-=uT*(3.+3.*uFizz); vec2 id=floor(q),f=fract(q)-.5; float r=h2(id+float(k)*17.), R=(k==0?.1:.085)*(.5+h2(id+3.)); vec2 c=(vec2(h2(id+5.),h2(id+9.))-.5)*.7, d=f-c; float l=length(d), on=step(1.-(k==0?.2:.1)-.12*uFizz,r); if(on>0.&&l<R) o=vec3(d/R,smoothstep(R*.42,R*.2,length(d-vec2(-.35,.4)*R))+.25*smoothstep(R*.7,R,l)); } return o; }
      float cells(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.; for(int y=-1;y<2;y++) for(int x=-1;x<2;x++){ vec2 g=vec2(float(x),float(y)); vec2 o=g+.5+.42*sin(6.28*vec2(h2(i+g),h2(i+g+7.))+uT*.6)-f; float d=dot(o,o); if(d<a){ b=a; a=d; } else if(d<b) b=d; } return sqrt(b)-sqrt(a); }
      void main(){ vec2 uv=gl_FragCoord.xy/uRes; vec3 wd=normalize(vP-uCam), ro=(uW2L*vec4(uCam,1.)).xyz, rd=normalize(mat3(uW2L)*wd);
        // вход в рабочий объём
        vec3 bmn=vec3(min(-.46,uM.x-.12),-.03,-.46), bmx=vec3(.46,max(H+.03,uM.y+.09),.46); if(uAge<0.){ bmn.x=-.46; bmx.y=max(H+.03,uIp[2].y+.3); } vec3 iv=1./rd, t0=(bmn-ro)*iv, t1=(bmx-ro)*iv, mn=min(t0,t1), mx=max(t0,t1); float tn=max(mn.x,max(mn.y,mn.z)), tf=min(mx.x,min(mx.y,mx.z)); if(tf<tn) discard;
        vec3 p=ro+rd*(tn+.001), thr=vec3(1.), col=vec3(0.), sig=-log(clamp(uJ,.012,.985)); float cov=1., trav=0.; int cur=0, hits=0; bool got=false; float wet=0.; vec2 hc=hit();
        for(int i=0;i<${lite ? 80 : 100};i++){
          vec3 m=map(p); int k=med(m);
          if(k!=cur){
            int s=(k==1||cur==1)?1:(k==3||cur==3)?3:2; vec3 n=nor(p,s); if(dot(n,rd)>0.) n=-n; float nv=-dot(n,rd);
            if(!got){ got=true; vec4 c=uVP*vec4((uL2W*vec4(p,1.)).xyz,1.); if(c.z/c.w*.5+.5>texture2D(tDepth,uv).x) discard; cov=smoothstep(0.,s==2?.3:.13,nv); }
            bool wall=(cur==1&&k==2)||(cur==2&&k==1);
            if(wall&&p.y>B+.03){ vec3 b=bub(p); if(b.z>0.||dot(b.xy,b.xy)>0.){ vec3 tx=normalize(vec3(p.z,0.,-p.x)); n=normalize(n+(tx*b.x+vec3(0.,1.,0.)*b.y)*.55); col+=thr*b.z*(.35+uJ*.4); } }
            if((k==2||cur==2)&&uL>B+.02){ float dep=surf(p.xz)-p.y, r=length(p.xz)/ri(uL); bool topS=!wall&&s==2&&abs(dep)<.012&&r<1.02;
              float fh=(.012+.075*uFizz)*(.75+.5*n3(vec3(p.xz*16.,uT*.5))), a=0.; if(wall) a=smoothstep(fh,fh*.6,dep)*step(-.02,dep)*.9; else if(topS) a=max(smoothstep(.8,.97,r)*.75,uFizz*smoothstep(.2,.5,n3(vec3(p.xz*13.,uT*.7))+uFizz*.35));
              if(a>.01){ vec2 q=wall?vec2(atan(p.x,p.z)*.36,p.y):p.xz; float c=cells(q*62.), c2=cells(q*120.+9.); vec3 fc=mix(uJ,vec3(1.),.68)*(.66+.2*smoothstep(0.,.35,c)+.14*smoothstep(0.,.3,c2)); a*=mix(.55,1.,smoothstep(.5,.05,c)); col+=thr*fc*a; thr*=1.-a; } }
            float a=cur==0?1.:cur==1?1.5:cur==2?1.34:1.31, b=k==0?1.:k==1?1.5:k==2?1.34:1.31, r0=(a-b)/(a+b); r0*=r0; float f=r0+(1.-r0)*pow(1.-nv,5.);
            vec3 rr=refract(rd,n,a/b); if(dot(rr,rr)<.01){ rd=reflect(rd,n); p+=n*.0028; } else { col+=thr*f*env(reflect(rd,n))*(hits==0?1.:.65); thr*=1.-f; rd=rr; p-=n*.0028; cur=k; }
            if(++hits>${lite ? 9 : 11}||max(thr.r,max(thr.g,thr.b))<.02) break; continue; }
          float d=cur==1?-m.x:cur==3?min(-m.z,m.x):cur==2?min(-m.y,min(m.x,m.z)):min(m.x,min(m.y,m.z)); d=max(d*.93,.0011); 
          if(cur==2){ wet+=d; float pl=uFizz*exp(-dot(p.xz-hc,p.xz-hc)*22.)*exp(-(uL-p.y)*2.1)*(.35+1.3*n3(p*vec3(26.,20.,26.)+vec3(0.,uT*3.,uT)))*step(p.y,uL), tb=uTurb*uTurb*9.+uTurb*.35+pl*9.; d=min(d,.09); float e=exp(-tb*d); vec3 lit=mix(uJ,vec3(1.),pl*.4)*(.42+.5*smoothstep(-.4,.4,-p.x*.8+p.z*.5)+.16*p.y); col+=thr*(1.-e)*lit; thr*=e*exp(-sig*d*(p.y>uL+.015?6.:1.35)); }
          else if(cur==3){ d=min(d,.035); float c=0.; for(int j=0;j<3;j++){ float s=uIp[j].w; if(s>.001){ vec3 q=uIr[j]*(p-uIp[j].xyz)/s; float l=length(q); c+=smoothstep(1.,.15,l)*(.25+1.5*smoothstep(.5,.8,n3(q*4.+float(j)*9.)))+2.*smoothstep(.06,.0,abs(q.x*.6+q.y*.5-q.z*.3+.25*n3(q*3.)-.12))*smoothstep(1.,.3,l); } } float e=exp(-c*d*4.2); col+=thr*(1.-e)*vec3(.82,.88,.93); thr*=e; }
          else if(cur==1) thr*=exp(-d*vec3(.5,.16,.3));
          p+=rd*d; trav+=d; if(cur==0&&(any(lessThan(p,bmn))||any(greaterThan(p,bmx)))) break; }
        if(!got) discard; vec3 bk=back(p,rd); bk=mix(bk,vec3(max(bk.r,max(bk.g,bk.b))*.65+.22+.75*smoothstep(-.55,.5,rd.y*.8-rd.x)),.74*(1.-exp(-wet*5.))); col+=thr*bk;   // напиток подсвечен студийным светом сзади
        vec3 bg=texture2D(tBg,uv).rgb; gl_FragColor=vec4(mix(bg,col,cov*uA),1.); }` });
  const proxy = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mat); proxy.frustumCulled = false; const scene = new THREE.Scene(); scene.add(proxy);
  const E = new THREE.Euler(), M4 = new THREE.Matrix4(), smooth = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
  return { group: g, scene, U, H, BASE,
    // level 0…1, dropIn: лёд падает в стакан
    set(level, T, fizz, dropIn) {
      const y = BASE + 0.01 + 1.1 * level, has = level > 0.004; U.uL.value = has ? y : 0; U.uT.value = T; U.uFizz.value = fizz;
      const rest = [0.155, 0.16, 0.42], s = [0.135, 0.128, 0.122];
      for (let i = 0; i < 3; i++) { const q = Math.min(1, Math.max(0, dropIn * 1.6 - i * 0.2)), a = i * 2.1 + 0.6, f = has ? smooth((level - i * 0.03) / 0.12) : 0, yy = Math.max(BASE + rest[i], y - 0.045 - (i === 2 ? -0.03 : i * 0.045)), rr = i === 2 ? 0.05 : 0.165;
        U.uIp.value[i].set(Math.cos(a) * rr, yy + (1 - q) * (1 - q) * 1.9 + Math.sin(T * 1.5 + i * 2) * 0.008 * f + Math.sin(T * 13 + i) * 0.006 * fizz, Math.sin(a) * rr * 0.9, q > 0 && !(lite && i === 2) ? s[i] : 0);
        E.set(0.25 + i * 1.3 + Math.sin(T * 0.7 + i) * 0.05 * f, i * 1.9 + T * 0.07 * f, 0.2 + i * 0.8 + (1 - q) * 3); U.uIr.value[i].setFromMatrix4(M4.makeRotationFromEuler(E)).transpose(); }
      return y;
    },
    // струя: точка носика и скорость в координатах стакана
    sync(camera) {
      g.updateMatrixWorld(true); U.uL2W.value.copy(g.matrixWorld); U.uW2L.value.copy(g.matrixWorld).invert(); U.uVP.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); U.uCam.value.copy(camera.position); U.uK.value = g.scale.x;
      const on = U.uAge.value >= 0, x0 = on ? Math.min(-0.47, U.uM.value.x - 0.13) : -0.47, y1 = on ? Math.max(H + 0.04, U.uM.value.y + 0.1) : Math.max(H + 0.04, U.uIp.value[2].y + 0.31); const w = 0.47 - x0, h = y1 + 0.04;
      proxy.matrixAutoUpdate = false; proxy.matrix.makeScale(w, h, 0.94).setPosition((0.47 + x0) / 2, h / 2 - 0.04, 0).premultiply(g.matrixWorld);
    } };
};
;
/* ==================== spray ==================== */
// Брызги: каждая капля отдельная линза, вытянутая по скорости, как на снимке с короткой выдержкой. Плюс лёгкая газовая дымка.
RB.makeSpray = function (THREE, { envU, lite, depth }) {
  const N = lite ? 300 : 620, g = new THREE.InstancedBufferGeometry(), R = Math.random, A = new Float32Array(N * 4), Q = new Float32Array(N * 4); for (let i = 0; i < N * 4; i++) { A[i] = R(); Q[i] = R(); }
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('aA', new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute('aQ', new THREE.InstancedBufferAttribute(Q, 4)); g.instanceCount = N;
  const U = { tBg: { value: null }, tDepth: { value: depth }, uEnv: envU, uRes: { value: new THREE.Vector2(1, 1) }, uO: { value: new THREE.Vector3() }, uUp: { value: new THREE.Vector3(0, 1, 0) }, uJ: { value: new THREE.Color() }, uTau: { value: 0 }, uPow: { value: 1 }, uSc: { value: 1 }, uMode: { value: 1 }, uTurb: { value: 0 }, uA: { value: 1 }, uT: { value: 0 } };
  const m = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: `attribute vec4 aA,aQ; uniform vec3 uO,uUp; uniform float uTau,uPow,uSc,uMode,uT; varying vec2 vQ; varying vec4 vK; varying vec2 vD; varying float vZ,vR;
      float hs(float n){ return fract(sin(n*91.345)*47453.545); }
      void main(){ vec3 p=uO, v=vec3(0.); float r=0., mist=0., al=1.; vec3 sx=normalize(cross(uUp,vec3(.1,.2,1.))), sz=cross(sx,uUp);
        if(uMode<1.5){ mist=step(aQ.w,.36); float b=(mist>.5?.3:.42)*pow(aA.x,1.7), age=uTau-b, jet=floor(aA.w*13.), an=mix(jet*.4833+hs(jet)*.4+(aA.z-.5)*.3,aA.w*6.283,step(.62,aQ.y));
          float tl=mist>.5?.1+.75*aA.y:.05+.5*mix(hs(jet+3.),aA.y,.45)+.5*pow(aA.y,9.); vec3 d=normalize(uUp+(sx*cos(an)+sz*sin(an))*tl);
          float k=mist>.5?4.2:.55, sp=(mist>.5?3.+3.*aA.z:(1.7+3.1*pow(aA.z,1.3))*(1.-.5*aA.x)*uPow)*uSc, e=exp(-k*max(age,0.)); p+=(sx*(aQ.z-.5)+sz*(aQ.y-.5))*.2*uSc+d*sp*(1.-e)/k; float gr=mist>.5?.12:3.5; p.y-=gr*age*age; v=d*sp*e-vec3(0.,2.*gr*age,0.);
          r=mist>.5?.012+.05*age*(.5+aQ.x):(.0022+.016*pow(aQ.x,9.)+.006*aQ.x*aQ.x)*uSc*(1.-smoothstep(1.3,2.,age)); al=mist>.5?(1.-smoothstep(.15,.75,age))*.085:1.; r*=smoothstep(0.,.07,age); }
        else { float per=.42+.2*aA.y, c=uTau/per+aA.x*7.+aA.z, age=fract(c)*per, id=floor(c)*3.7+aA.w*50.; float an=hs(id)*6.283; v=vec3(cos(an)*(.1+.32*hs(id+1.)),.55+1.15*hs(id+2.),sin(an)*(.1+.32*hs(id+1.)))*uSc; p+=v*age; p.y-=3.1*age*age*uSc; v.y-=6.2*age*uSc; r=(.0028+.0085*pow(hs(id+3.),4.))*uSc*step(aQ.w,.07)*step(uO.y,p.y+.01)*step(age,uTau); }
        vec4 mv=viewMatrix*vec4(p,1.); vec2 w=(viewMatrix*vec4(v,0.)).xy; float s=length(w); vec2 dr=s>.001?w/s:vec2(0.,1.); float L=mist>.5?r:r+s*.0085, W=mist>.5?r:r*mix(1.,.82,clamp(s*.2,0.,1.)); vQ=position.xy*1.12; vD=dr; vR=r; vZ=mv.z; vK=vec4(mist,al,aQ.y*6.283,W/max(L,1e-5));
        mv.xy+=(dr*vQ.y*L+vec2(dr.y,-dr.x)*vQ.x*W); gl_Position=r<.0006?vec4(9.,9.,9.,1.):projectionMatrix*mv; }`,
    fragmentShader: `varying vec2 vQ,vD; varying vec4 vK; varying float vZ,vR; uniform sampler2D tBg,tDepth,uEnv; uniform vec2 uRes; uniform vec3 uJ; uniform float uTurb,uA,uT;
      float vz(float d){ return ${(0.1 * 60).toFixed(4)}/(${(60 - 0.1).toFixed(4)}*d-60.); }
      void main(){ vec2 uv=gl_FragCoord.xy/uRes; if(vz(texture2D(tDepth,uv).x)>vZ+.004) discard; float an=atan(vQ.y,vQ.x), w=1.+.07*sin(an*2.+vK.z)+.05*sin(an*3.+vK.z*2.3+uT*9.); vec2 q=vQ*w; float r2=dot(q,q);
        if(vK.x>.5){ if(r2>1.) discard; float a=(1.-r2)*(1.-r2)*vK.y*uA; gl_FragColor=vec4(mix(vec3(.95),uJ,.25),a); }
        else { float l=sqrt(r2), fw=fwidth(l), a=1.-smoothstep(1.-fw*1.4,1.,l); if(a<=0.) discard; float z=sqrt(max(1.-r2,0.)); vec2 nn=vec2(vD.y,-vD.x)*q.x+vD*q.y; vec3 n=vec3(nn,z);
          vec2 asp=vec2(uRes.y/uRes.x,1.); vec3 bg=texture2D(tBg,clamp(uv-nn*asp*(.02+vR*2.4),.003,.997)).rgb; bg=mix(bg,vec3(max(bg.r,max(bg.g,bg.b))*.45+.3+1.25*smoothstep(-.35,.75,dot(nn,vec2(.45,-.8)))),.72); float th=.3+clamp(vR*34.,0.,1.3)*z; vec3 sg=-log(clamp(uJ,.012,.985)); vec3 c=bg*exp(-sg*(th*1.3+.1)); c=mix(c,uJ*(.35+.5*clamp(n.y*.5+.5,0.,1.)),uTurb*.7);
          c*=mix(.4,1.08,smoothstep(.0,.62,z)); c+=mix(uJ,vec3(1.),.35)*.55*pow(clamp(dot(n,normalize(vec3(.35,-.8,.3))),0.,1.),4.);
          vec3 rf=reflect(vec3(0.,0.,-1.),n); float f=.03+.97*pow(1.-z,5.); c+=min(texture2D(uEnv,vec2(atan(rf.z,rf.x)*.1591549+.5,asin(clamp(rf.y,-1.,1.))*.3183099+.5)).rgb,vec3(3.))*f*.6; c+=1.5*smoothstep(.94,.985,dot(rf,normalize(vec3(-.5,.72,.5))));
          gl_FragColor=vec4(c,a*uA*mix(.6,1.,smoothstep(.12,.6,vK.w))); }
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; const scene = new THREE.Scene(); scene.add(mesh); return { scene, U };
};
;
/* ==================== fluid ==================== */
// Сок. Тысячи частиц складываются в общее поле, из него получается цельная поверхность:
// капли сливаются в струи, преломляют сцену, поглощают свет и отражают студию. Здесь же глубина резкости и вывод кадра.
RB.makeFluid = function (THREE, renderer, { lite, envU, CAM }) {
  const H = THREE.HalfFloatType, rtOpt = { type: H, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
  const rtScene = new THREE.WebGLRenderTarget(4, 4, { type: H, samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
  const rtDof = new THREE.WebGLRenderTarget(4, 4, rtOpt), rtField = new THREE.WebGLRenderTarget(4, 4, rtOpt), rtBlur = new THREE.WebGLRenderTarget(4, 4, rtOpt), rtGlass = new THREE.WebGLRenderTarget(4, 4, rtOpt);
  // банка в полной чёткости: рисуется только её прямоугольник, потом ложится на кадр с учётом того, что её закрывает
  const rtCan = new THREE.WebGLRenderTarget(4, 4, { type: H, samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) }), nat = new THREE.Vector2(1, 1), P3 = new THREE.Vector3();
  const cpM = { t: { value: null } };
  const cam2 = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false; const s2 = new THREE.Scene(); s2.add(quad);
  const near = 0.1, far = 60, ZF = `float vz(float d){ return ${(near * far).toFixed(4)}/((${(far - near).toFixed(4)})*d-${far.toFixed(4)}); }`;
  const full = (uniforms, fragmentShader) => new THREE.ShaderMaterial({ uniforms, fragmentShader, vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }', depthTest: false, depthWrite: false });

  /* частицы */
  const k = lite ? 0.55 : 1, NC = Math.round(4200 * k), ST = lite ? 26 : 40, PER = lite ? 40 : 64, NF = lite ? 60 : 130, N = NC + ST * PER + NF, S = new Float32Array(N * 4), K = new Float32Array(N * 4), R = Math.random;
  let i = 0; const put = (a, b, c, d) => { S.set([R(), R(), R(), R()], i * 4); K.set([a, b, c, d], i * 4); i++; };
  for (let n = 0; n < NC; n++) put(0, R(), n % 2, R() < 0.2 ? 1 : 0);
  for (let s = 0; s < ST; s++) { const a = s / ST * 6.283 + R() * 0.3, e = R(); for (let n = 0; n < PER; n++) put(1, n / PER, a, e); }
  for (let n = 0; n < NF; n++) put(2, n, n * 2.39996 + R(), n % 4 === 0 ? 1 : 0);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute('aS', new THREE.BufferAttribute(S, 4)); g.setAttribute('aK', new THREE.BufferAttribute(K, 4));
  const U = { uT: { value: 0 }, uTau: { value: -1 }, uExit: { value: 0 }, uDir: { value: 1 }, uSet: { value: 0 }, uO: { value: new THREE.Vector3() }, uB: { value: new THREE.Vector2() }, uPx: { value: 1 }, uRes: { value: new THREE.Vector2() }, uSw: { value: 1 }, uSc: { value: 1 }, uMode: { value: 0 }, uUp: { value: new THREE.Vector3(0, 1, 0) }, uPow: { value: 1 }, tDepth: { value: rtScene.depthTexture } };
  const pm = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor,
    vertexShader: `attribute vec4 aS,aK; uniform float uT,uTau,uExit,uDir,uPx,uSw,uSc; uniform vec3 uO,uUp; uniform vec2 uB; uniform float uMode,uPow; varying float vZ,vR;
      float hs(float n){ return fract(sin(n*91.345)*47453.545); }
      void main(){ vec3 p=uO; float r=0.; vec4 s=aS;
        if(uMode>.5){   // выброс из открытой банки: короткий пенный толчок и несколько тонких живых струй
          vec3 sx=normalize(cross(uUp,vec3(.1,.2,1.))), sz=cross(sx,uUp);
          if(aK.x<.5){ if(aK.y<.1){ float q=aK.y/.1, b=.34*pow(q,1.4), age=uTau-b, an=s.x*6.283, sp=sqrt(s.y); vec3 rd=sx*cos(an)+sz*sin(an), v=(uUp*(1.4+2.*s.z)*(1.-.5*q)+rd*sp*(.2+.35*s.w))*uPow*uSc;
            p+=rd*sp*.07*uSc+v*age; p.y-=3.5*age*age; r=(.006+.01*s.z*s.w)*uSc*step(0.,age)*(1.-smoothstep(.12,.42,age)); } }
          else if(aK.x<1.5&&hs(aK.z*7.3)<.42){ float u=aK.y, sd=aK.z*7.3, b=.16*hs(sd+9.)+u*(.05+.15*hs(sd+1.)), age=uTau-b, an=aK.z+1.1*sin(u*2.6+sd), tl=.08+.62*hs(sd+5.)+.16*sin(u*4.+sd*2.); vec3 d=normalize(uUp+(sx*cos(an)+sz*sin(an))*tl);
            p+=d*(2.2+2.5*hs(sd+7.))*(1.-.55*u)*uPow*uSc*age; p.y-=3.5*age*age; float brk=mix(1.,smoothstep(-.1,.7,sin(u*(13.+15.*hs(sd+3.))+sd+age*3.)),smoothstep(.07,.3,age));
            p+=(s.xyz-.5)*.05*age; r=(.0045+.0105*pow(hs(sd+4.),1.5))*(.7+.6*s.z)*mix(1.2,.6,u)*brk*uSc*smoothstep(0.,.03,age)*(1.-smoothstep(.45,.95,age)); } }
        else if(aK.x<.5){ float t=aK.y, tb=uTau+.18, hd=tb/.62, tl=(tb-.5)/1.1-.05, age=max(hd-t,0.)*.62;
          float w=smoothstep(tl,tl+.25,t)*(1.-smoothstep(hd-.1,hd,t))*smoothstep(0.,.05,t)*(1.-smoothstep(.94,1.,t));
          float a=t*10.37+aK.z*3.1416-uT*1.4*uDir, rr=.76+.32*t+.05*sin(t*17.+aK.z*2.); vec3 rad=vec3(cos(a),0.,sin(a));
          float puls=.62+.38*sin(t*31.-uT*6.+aK.z*4.)+.3*sin(t*67.+uT*4.);
          vec2 o=vec2(s.x-.5,s.y-.5)*vec2(.05,.17)*(.45+puls*.75);
          p+=(rad*(rr+o.x)+vec3(0.,-1.3+2.7*t+.1*sin(t*11.+aK.z)+o.y,0.))*uSc; r=(.062+.018*s.z)*sqrt(w)*(.6+.5*puls);
          if(aK.w>.5){ float v=.25+1.5*s.w*s.w; vec3 tg=vec3(-rad.z,0.,rad.x); p+=rad*age*v+tg*age*(s.x-.5)*1.2+vec3(0.,(s.y-.35)*age*1.3-1.6*age*age,0.); r=(.012+.045*s.z*s.z*s.z)*step(.001,w)*smoothstep(0.,.1,age); }
          r*=uSw*step(0.,uTau); }
        else if(aK.x<1.5){ float u=aK.y, sd=aK.z*7.3, e=(1.-exp(-1.5*uTau))/1.5; float el=aK.w*2.-1.;
          vec3 d=normalize(vec3(cos(aK.z),sin(aK.z)*.85+.25,el*.95)); float sp=(3.4+4.6*hs(sd))*(1.-.72*u); vec3 sid=normalize(cross(d,vec3(.3,.2,1.))), up=cross(d,sid);
          p+=vec3(0.,(hs(sd+1.)-.5)*1.5,0.)*uSc+d*sp*e*1.3; p.y-=(2.2+.8*hs(sd+2.))*uTau*uTau;
          p+=(sid*sin(u*9.+sd)+up*cos(u*7.+sd*2.))*.09*(.3+uTau)*u; p+=(sid*(s.x-.5)+up*(s.y-.5))*(.02+.07*uTau*u*s.z);
          float brk=mix(1.,smoothstep(-.15,.75,sin(u*(16.+16.*hs(sd+3.))+sd)),clamp(uTau*1.5-.3,0.,1.));
          r=(.03+.05*hs(sd+4.))*mix(1.35,.5,smoothstep(0.,.35,u))*brk*(.9+.2*s.z)*clamp(uTau*9.,0.,1.)*clamp((2.5-uTau)*1.6,0.,1.); if(s.w>.86) r*=.4; r*=step(0.,uTau)*(1.-uExit); }
        else { float q=1.-exp2(-7.*max(uTau,0.)), z=s.w*2.7-1.5, kz=(${CAM.toFixed(2)}-z)/${CAM.toFixed(2)}; vec2 rs=vec2(cos(aK.z)*(.32+.66*s.x),sin(aK.z)*(.3+.66*s.y))*uB*kz;
          vec3 to=vec3(rs+vec2(0.,sin(uT*.8+aK.z*3.)*.05),z); p=mix(uO+vec3(0.,(s.y-.5)*1.4,0.),to,q); p.xy+=(p.xy-uO.xy)*uExit*uExit*3.;
          r=(.012+(aK.w>.5?.075:.03)*pow(s.z,2.2))*clamp(uTau*6.,0.,1.)*(1.-uExit)*step(0.,uTau); }
        vec4 mv=viewMatrix*vec4(p,1.); vZ=mv.z; vR=r; gl_Position=projectionMatrix*mv; gl_PointSize=r<.0015?0.:max(2.*r*1.22*uPx/-mv.z,1.); if(r<.0015) gl_Position=vec4(9.,9.,9.,1.); }`,
    fragmentShader: `uniform sampler2D tDepth; uniform vec2 uRes; uniform float uSet; varying float vZ,vR; ${ZF}
      void main(){ vec2 q=gl_PointCoord*2.-1.; float r2=dot(q,q); if(r2>1.) discard; float w=(1.-r2)*(1.-r2);
        float sz=vz(texture2D(tDepth,gl_FragCoord.xy/uRes).x); w*=smoothstep(-.06,.0,vZ+vR*sqrt(1.-r2)-sz); if(w<=0.) discard; gl_FragColor=vec4(w,w*vR,w*uSet,w*-vZ); }` });
  const pts = new THREE.Points(g, pm); pts.frustumCulled = false; const s1 = new THREE.Scene(); s1.add(pts);

  /* постобработка */
  const dofU = { t: { value: rtScene.texture }, tDepth: U.tDepth, px: { value: new THREE.Vector2() }, amt: { value: 0.55 } };
  const dofM = full(dofU, `varying vec2 vUv; uniform sampler2D t,tDepth; uniform vec2 px; uniform float amt; ${ZF}
    float coc(float d){ if(d>.9999) return 0.; float z=-vz(d); return clamp(abs(1./z-1./${(CAM - 0.35).toFixed(3)})*70.-1.1,0.,3.2)*amt; }
    void main(){ float d0=texture2D(tDepth,vUv).x, c0=coc(d0); vec4 s=texture2D(t,vUv); float w=1.; const float RM=3.2;
      for(int i=0;i<${lite ? 10 : 14};i++){ float f=float(i)+.5, r=sqrt(f/${lite ? '10.' : '14.'})*RM, a=f*2.39996; vec2 o=vec2(cos(a),sin(a))*r; vec2 q=vUv+o*px; float d=texture2D(tDepth,q).x, c=coc(d); if(d>d0+.0004) c=min(c,c0*1.0); if(d>.9999) c=c0;
        float k=smoothstep(r-.5,r+.5,c); s+=texture2D(t,q)*k; w+=k; } gl_FragColor=vec4(s.rgb/w,0.); }`);
  const blU = { t: { value: null }, d: { value: new THREE.Vector2() } };
  const blM = full(blU, 'varying vec2 vUv; uniform sampler2D t; uniform vec2 d; void main(){ gl_FragColor=texture2D(t,vUv)*.375+(texture2D(t,vUv+d)+texture2D(t,vUv-d))*.25+(texture2D(t,vUv+d*2.)+texture2D(t,vUv-d*2.))*.0625; }');
  const J = { jA: { value: new THREE.Color() }, jB: { value: new THREE.Color() }, tuA: { value: 0 }, tuB: { value: 0 } };
  const canU = { tc: { value: rtCan.texture }, td: { value: rtCan.depthTexture }, tDepth: U.tDepth, on: { value: 0 }, nat: { value: nat }, org: { value: new THREE.Vector2() }, sz: { value: new THREE.Vector2(1, 1) }, lim: { value: new THREE.Vector2(1, 1) }, lo: { value: new THREE.Vector2() } };
  const CAN = `uniform sampler2D tc,td,tDepth; uniform float on; uniform vec2 nat,org,sz,lim,lo; ${ZF}
    vec3 sharp(vec4 s){ vec2 q=(vUv*nat-org)/sz; if(on<.5||q.x<=0.||q.y<=0.||q.x>=lim.x||q.y>=lim.y) return s.rgb; vec4 c=texture2D(tc,q); if(c.a<.002) return s.rgb;
      vec2 e=1.5/vec2(textureSize(tc,0)); float d=min(texture2D(td,q).x,min(min(texture2D(td,q+vec2(e.x,0.)).x,texture2D(td,q-vec2(e.x,0.)).x),min(texture2D(td,q+vec2(0.,e.y)).x,texture2D(td,q-vec2(0.,e.y)).x)));
      float z=vz(d)+.15, v=0.; for(int i=0;i<6;i++){ float a=float(i)*2.4; v+=step(vz(texture2D(tDepth,vUv+vec2(cos(a),sin(a))*sqrt((float(i)+.5)/6.)*1.6*lo).x),z); } // мягкий край у фруктов перед банкой
      return mix(s.rgb,s.rgb*(1.-c.a)+min(c.rgb,vec3(8.)),v/6.*(1.-s.a)); }`;
  const outU = { t: { value: rtDof.texture }, f: { value: rtField.texture }, px: { value: new THREE.Vector2() }, wpp: { value: 1 }, asp: { value: 1 }, uT: U.uT, uEnv: envU, ...J, ...canU };
  const outM = full(outU, `varying vec2 vUv; uniform sampler2D t,f,uEnv; uniform vec2 px; uniform float wpp,asp,uT,tuA,tuB; uniform vec3 jA,jB;
    #include <common>
    ${CAN}
    float hgt(vec2 q){ vec4 a=texture2D(f,q); return a.x<.002?0.:a.y/a.x*pow(a.x,.25); }
    vec3 env(vec3 d){ return min(texture2D(uEnv,vec2(atan(d.z,d.x)*.1591549+.5,asin(clamp(d.y,-1.,1.))*.3183099+.5)).rgb,vec3(30.)); }
    void main(){ vec3 col=sharp(texture2D(t,vUv)); vec4 a=texture2D(f,vUv);
      if(a.x>.004){ float h=hgt(vUv)*1.5, k=2.; vec2 e=px*k; float dep=a.w/a.x, st=2.*k*wpp*dep/${CAM.toFixed(2)};
        vec2 gr=1.5*vec2(hgt(vUv+vec2(e.x,0.))-hgt(vUv-vec2(e.x,0.)),hgt(vUv+vec2(0.,e.y))-hgt(vUv-vec2(0.,e.y)))/st; float gl=length(gr); gr*=min(1.,5./max(gl,1e-4)); vec3 n=normalize(vec3(-gr,1.));
        float al=smoothstep(.004,.05,a.x), mixS=clamp(a.z/a.x,0.,1.); vec3 ju=mix(jA,jB,mixS); float tu=mix(tuA,tuB,mixS), th=h*2.;
        vec2 ru=vUv-n.xy*(.012+h*.42)*vec2(1./asp,1.); vec3 bgc=texture2D(t,clamp(ru,.002,.998)).rgb;
        { float gl2=smoothstep(-.35,.75,dot(n.xy,vec2(.45,-.8))); bgc=mix(bgc,vec3(max(bgc.r,max(bgc.g,bgc.b))*.4+.34+1.15*gl2),.8*(1.-exp(-th*90.))); }   // свет входит слева сверху и собирается у противоположного края
        vec3 sig=-log(clamp(ju,.012,.97)); vec3 body=bgc*exp(-sig*(th*9.+.55));
        vec3 L=normalize(vec3(-.5,.75,.55)); float dif=clamp(dot(n,L)*.6+.4,0.,1.); vec3 sc=ju*(.2+.85*pow(dif,1.4)); body=mix(body,sc,tu*(1.-exp(-th*16.)));
        float back=pow(clamp(dot(n,normalize(vec3(.45,-.75,.35))),0.,1.),2.5); body+=mix(ju,vec3(1.),.25)*back*.42*exp(-sig*th*2.);
        float nz=clamp(n.z,0.,1.), fr=.025+.975*pow(1.-nz,5.); body*=mix(.5,1.06,smoothstep(.08,.55,nz));
        vec3 rf=reflect(vec3(0.,0.,-1.),n); body=body*(1.-fr*.8)+min(env(rf),vec3(3.))*fr*.75; body+=vec3(1.)*(smoothstep(.978,.995,dot(rf,L))*1.5+pow(max(dot(rf,normalize(vec3(.8,.35,.45))),0.),400.)*.8);
        col=mix(col,body,al); }
      vec2 c=(vUv-.5)*vec2(1.,.9); col*=1.-.42*smoothstep(.25,.95,dot(c,c)*2.4);
      gl_FragColor=vec4(max(col,0.),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy+fract(uT)*91.,vec2(12.9898,78.233)))*43758.5453)-.5)*.012; }`);
  const copyM = full(cpM, 'varying vec2 vUv; uniform sampler2D t; void main(){ gl_FragColor=texture2D(t,vUv); }');
  function sharpCan(renderer, scene, camera, can, M) {
    let x0 = 1, x1 = -1, y0 = 1, y1 = -1; canU.on.value = 0; if (!can || !can.visible) return;
    for (let i = 0; i < 8; i++) { P3.set(i & 1 ? 0.56 : -0.56, i & 2 ? 1.5 : -1.34, i & 4 ? 0.56 : -0.56).applyMatrix4(can.matrixWorld).project(camera); x0 = Math.min(x0, P3.x); x1 = Math.max(x1, P3.x); y0 = Math.min(y0, P3.y); y1 = Math.max(y1, P3.y); }
    const px = (v, n) => Math.min(n, Math.max(0, Math.round((v * 0.5 + 0.5) * n))), X = px(x0, nat.x), Y = px(y0, nat.y), w = px(x1, nat.x) - X, h = px(y1, nat.y) - Y; if (w < 4 || h < 4) return;
    const k = Math.min(1, rtCan.width / w, rtCan.height / h), vw = Math.round(w * k), vh = Math.round(h * k); // лежащая банка шире буфера: рисуем чуть мельче
    const asp = camera.aspect, rx = M.uRes.value.x, ry = M.uRes.value.y; rtCan.viewport.set(0, 0, vw, vh); camera.setViewOffset(nat.x, nat.y, X, nat.y - Y - h, w, h); camera.layers.set(1); M.uRes.value.set(nat.x * k, nat.y * k); M.uFo.value.set(X * k, Y * k);
    renderer.setRenderTarget(rtCan); renderer.clear(); renderer.render(scene, camera);
    M.uRes.value.set(rx, ry); M.uFo.value.set(0, 0); camera.layers.set(0); camera.clearViewOffset(); camera.aspect = asp; camera.updateProjectionMatrix();
    canU.on.value = 1; canU.org.value.set(X, Y); canU.sz.value.set(rtCan.width / k, rtCan.height / k); canU.lim.value.set(vw / rtCan.width, vh / rtCan.height);
  }
  const FS = lite ? 0.55 : 0.7; let dirty = true;
  const pass = (m, rt) => { quad.material = m; renderer.setRenderTarget(rt); renderer.render(s2, cam2); };
  return {
    U, J, rtScene,
    resize(w, h, nw, nh, css, halfH) { nat.set(nw, nh); rtCan.setSize(Math.round(Math.min(nw, nh * 0.7)), Math.round(nh * 0.92)); canU.lo.value.set(1 / w, 1 / h); rtScene.setSize(w, h); rtDof.setSize(w, h); rtGlass.setSize(w, h); const a = Math.round(w * FS), b = Math.round(h * FS); dirty = true; rtField.setSize(a, b); rtBlur.setSize(a, b); U.uRes.value.set(a, b); U.uPx.value = b / 2 / Math.tan(Math.PI / 12); dofU.px.value.set(1 / css.w, 1 / css.h).multiplyScalar(Math.max(1.4, css.h / 330)); outU.px.value.set(1 / a, 1 / b); outU.wpp.value = 2 * halfH / b; outU.asp.value = w / h; },
    // sets: [{tau, exit, swirl}, {…}]
    render(scene, camera, sets, glass, spray, can, M) {
      const cs = can ? can.scale.x : 1; if (can) can.scale.setScalar(cs * 0.993); // чуть меньше, чтобы мягкий край не выглядывал из-под чёткого
      renderer.setRenderTarget(rtScene); renderer.clear(); renderer.render(scene, camera); if (can) { can.scale.setScalar(cs); can.updateMatrixWorld(true); } sharpCan(renderer, scene, camera, can, M); pass(dofM, rtDof);
      const ac = renderer.autoClear; let back = rtDof.texture;
      if (glass) { cpM.t.value = back; pass(copyM, rtGlass); const G = glass.U; G.tBg.value = back; G.tDepth.value = rtScene.depthTexture; G.uRes.value.set(rtScene.width, rtScene.height); glass.sync(camera); renderer.autoClear = false; renderer.setRenderTarget(rtGlass); renderer.render(glass.scene, camera); renderer.autoClear = ac; back = rtGlass.texture; }
      outU.t.value = back;
      const live = sets.some(s => s.tau >= 0 && s.exit < 1);
      if (live || dirty) { renderer.setRenderTarget(rtField); renderer.setClearColor(0, 0); renderer.clear(); } renderer.autoClear = false;
      sets.forEach(s => { if (s.tau < 0 || s.exit >= 1) return; const n = s.color; U.uMode.value = s.mode || 0; if (s.set) s.set(U); U.uTau.value = s.tau; U.uExit.value = s.exit; U.uSw.value = s.swirl; U.uSet.value = n; pm.uniformsNeedUpdate = true; renderer.render(s1, camera); });
      renderer.autoClear = ac;
      if (live || dirty) for (const q of [1, 1.8]) { const m = q * rtField.height / 1000; blU.t.value = rtField.texture; blU.d.value.set(m / rtField.width, 0); pass(blM, rtBlur); blU.t.value = rtBlur.texture; blU.d.value.set(0, m / rtField.height); pass(blM, rtField); }
      dirty = live; pass(outM, null);
      if (spray) { const P = spray.U; P.tBg.value = back; P.uRes.value.copy(nat); renderer.autoClear = false; renderer.render(spray.scene, camera); renderer.autoClear = ac; }
    },
  };
};
;
/* ==================== main ==================== */
(async function () {
  const $ = s => document.querySelector(s), F = RB.flavors, N = F.length;
  const stage = $('#stage'), track = $('.track'), canvas = $('#gl'), hero = $('#hero'), copy = $('.copy');
  const panel = $('#insidePanel'), facts = [...document.querySelectorAll('#facts li')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t;
  const smooth = x => { x = clamp(x); return x * x * (3 - 2 * x); };
  const inOut = x => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const outBack = x => 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2);
  const outExpo = x => 1 - Math.pow(2, -10 * clamp(x));

  /* ---------- Загрузка ---------- */
  let renderer; const THREE = window.THREE;
  if (!THREE) return; // three.js не загрузился, об этом уже написано на экране
  try {
    await Promise.all([
      ...[['700 80px Jost', 'WINTER'], ['800 80px Jost', 'Red Bull'], ['400 80px Jost', 'EDITION'], ['500 80px Jost', 'mind'], ['italic 500 80px Bitter', 'Kiwi']].map(a => document.fonts.load(...a).catch(() => {})),
      document.fonts.load('700 80px Jost', 'АРБУЗ').catch(() => {})]);
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    console.error(e);
    $('#loader p').textContent = 'Не удалось запустить 3D. Попробуйте открыть сайт в Chrome, Safari или Edge.';
    return;
  }
  const lite = matchMedia('(pointer: coarse)').matches || innerWidth < 760;
  const V = (...a) => new THREE.Vector3(...a);
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.98;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60), CAM = 6.9;
  camera.position.z = CAM;

  /* ---------- Студийный свет ---------- */
  const grey = new THREE.DataTexture(new Uint8Array([120, 125, 135, 255]), 1, 1); grey.needsUpdate = true;
  const envU = { value: grey };
  {
    const env = new THREE.Scene(), add = (c, k, w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
    env.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.42, 0.44, 0.5), side: THREE.BackSide })));
    add('#fff', 9, 3, 12, -9, 1, 4); add('#fff', 6, 1.6, 12, 9, 0, 3); add('#fff', 5, 12, 5, 0, 11, 1);
    add('#fff', 2.2, 5, 5, 3, 3, 12); add('#fff', 3, 3, 10, 7, 0, -9); add('#000', 1, 2.5, 14, -5, 0, 10); add('#fff', 0.7, 14, 6, 0, -11, 0);
    const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(env, 0.02).texture; scene.environmentIntensity = 0.8;
    // Настоящая фотостудия (HDRI, Poly Haven, CC0): отражения на металле, льду и соке
    try { const s = atob(await RB.fetchPack('studio.js', 'studio')), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
      const d = new THREE.RGBELoader().parse(u.buffer), t = new THREE.DataTexture(d.data, d.width, d.height, THREE.RGBAFormat, d.type); t.colorSpace = THREE.LinearSRGBColorSpace; t.minFilter = t.magFilter = THREE.LinearFilter; t.flipY = true; t.needsUpdate = true; t.mapping = THREE.EquirectangularReflectionMapping; scene.environment = pm.fromEquirectangular(t).texture; envU.value = t; } catch (e) { console.warn('Студийный свет не загрузился, использую запасной', e); }
    pm.dispose();
  }
  const key = new THREE.DirectionalLight('#fff', 1.5); key.position.set(-3, 4, 5); scene.add(key);
  const glow = new THREE.HemisphereLight('#fff', '#fff', 0.35); scene.add(glow);

  /* ---------- Волна: одна и та же для фона и этикетки ---------- */
  const U = { uP: { value: 1 }, uT: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) }, uFo: { value: new THREE.Vector2() } };
  const WAVE = `uniform float uP,uT; uniform vec2 uRes;
    float waveD(vec2 q){ float a=.075*sin(3.1416*clamp(uP,0.,1.)); float x=q.x*uRes.x/uRes.y;
      return mix(-.16,1.16,uP)+a*(sin(x*5.+uT*4.)+.55*sin(x*11.-uT*5.5)+.3*sin(x*23.+uT*7.))-q.y; }`;
  const col = () => ({ value: new THREE.Color() });
  const bgU = { ...U, bA: col(), lA: col(), dA: col(), wA: col(), bB: col(), lB: col(), dB: col(), wB: col(), jB: col(),
    tA: { value: null }, tB: { value: null }, uWord: { value: 1 }, uShift: { value: new THREE.Vector2() }, uCan: { value: new THREE.Vector4(0, 0, 0.2, 0.5) }, uGl: { value: new THREE.Vector4() }, uGh: { value: 0.5 }, uGj: col() };
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: bgU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position=vec4(position.xy,1.,1.); }',
    fragmentShader: `${WAVE}
      uniform vec3 bA,lA,dA,wA,bB,lB,dB,wB,jB; uniform sampler2D tA,tB; uniform float uWord; uniform vec2 uShift; uniform vec4 uCan,uGl; uniform float uGh; uniform vec3 uGj;
      vec3 side(vec2 q, vec3 b, vec3 l, vec3 d, vec3 w, sampler2D t, float rip){
        float asp=uRes.x/uRes.y; vec2 c=(q-uCan.xy*.5-.5)*vec2(asp,1.);
        float r=length(c-vec2(0.,.08));
        vec3 k=mix(l,b,smoothstep(.0,.62,r)); k=mix(k,d,smoothstep(.45,1.15,r+(.5-q.y)*.25));
        vec2 s=q+uShift+vec2(rip,rip*.6);
        float m=texture2D(t,s).a*step(0.,s.x)*step(s.x,1.)*step(0.,s.y)*step(s.y,1.);
        vec2 o=s+vec2(-.007,.013); float sh=(texture2D(t,o,3.).a+texture2D(t,o+vec2(-.006,.012),5.).a)*.5; k*=1.-.42*sh*uWord*step(0.,s.x)*step(s.x,1.);   // тень от букв на стене
        float up=texture2D(t,s+vec2(.0009,-.0016)).a, dn=texture2D(t,s-vec2(.0009,-.0016)).a; vec3 face=vec3(.97)*(1.02-.2*smoothstep(.15,.95,r))*mix(vec3(1.),l,.07); face*=1.+.05*(dn-up);
        return mix(k,face,m*uWord); }
      void main(){
        vec2 q=gl_FragCoord.xy/uRes; float d=waveD(q);
        float near=exp(-abs(d)*16.)*step(.001,uP)*step(uP,.999);
        float rip=near*.022*sin(q.y*70.+uT*9.);
        float m=smoothstep(-.0015,.0015,d);
        vec3 k=mix(side(q,bA,lA,dA,wA,tA,rip),side(q,bB,lB,dB,wB,tB,rip),m);
        float hb=.045+.012*sin(q.x*17.+uT*5.)+.008*sin(q.x*41.-uT*7.), bx=clamp(d/hb,0.,1.), on=step(0.,d)*step(d,hb)*step(uP,.999);
        float nn=1.-2.*bx, lt=pow(clamp(1.-abs(nn-.45),0.,1.),9.); vec3 liq=jB*(.3+.75*clamp(.5+nn*.6,0.,1.))+lt*.75+jB*.5*pow(bx,4.);   // гребень волны сока
        k=mix(k,liq,on);
        vec2 p=(q*2.-1.-uCan.xy)*vec2(uRes.x/uRes.y,1.)-vec2(.17,-.1);   // мягкая тень банки
        vec2 b=abs(p)-uCan.zw+.1; float sd=length(max(b,0.))+min(max(b.x,b.y),0.)-.1;
        k*=1.-.34*(1.-smoothstep(-.22,.3,sd))*uWord;
        if(uGl.w>0.){ vec2 g=(q*2.-1.-uGl.xy)*vec2(uRes.x/uRes.y,1.)-vec2(.13,-.07); vec2 e=abs(g)-vec2(uGl.z,uGh)+.08; float s=length(max(e,0.))+min(max(e.x,e.y),0.)-.08, a=(1.-smoothstep(-.18,.2,s))*uGl.w; k*=1.-.26*a; k+=uGj*.1*a*smoothstep(-.9,.3,-g.y/uGh); }   // тень стакана с цветным отсветом напитка
        k+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.006;
        gl_FragColor=vec4(k,1.);
        #include <colorspace_fragment>
      }` }));
  bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg);

  /* ---------- Банка ---------- */
  const can = new THREE.Group(), spin = new THREE.Group(); can.add(spin); scene.add(can);
  const cap = RB.makeLid(THREE, { lite }), lid = cap.group, mouth = cap.mouth; spin.add(lid);
  const lathe = (pts, m) => { const x = new THREE.Mesh(new THREE.LatheGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p, 0)), false, 'centripetal').getPoints(pts.length * 5).map(p => new THREE.Vector2(Math.max(0, p.x), p.y)), lite ? 128 : 200), m); spin.add(x); return x; };
  const alu = new THREE.MeshPhysicalMaterial({ color: '#dfe3ea', metalness: 1, roughness: 0.17, envMapIntensity: 1.15, side: THREE.DoubleSide });
  const labelU = { mA: { value: null }, mB: { value: null } };
  const labelMat = new THREE.MeshPhysicalMaterial({ metalness: 0.5, roughness: 0.32, clearcoat: 0.55, clearcoatRoughness: 0.07, envMapIntensity: 1.05 });
  labelMat.defines = { USE_UV: '' };
  let dropTex;
  { // конденсат: точные наклоны поверхности каждой капли (r, g), маска (b) и тень под каплей (a)
    const R = Math.random, w = lite ? 1024 : 1536, h = Math.round(w * 2.462 / 1.665), D = new Uint8Array(w * h * 4), k = w / 1.665, spots = [];
    for (let i = 0; i < D.length; i += 4) D[i] = D[i + 1] = 128;
    const drop = (x, y, r, sy) => {
      const a = R() * 6.3, b = R() * 6.3, e = 0.05 + R() * 0.07, X = Math.ceil(r * k * 1.7), Y = Math.ceil(r * sy * k * 1.8), cx = Math.round(x * k), cy = Math.round(y * k);
      const f = (u, v) => { const t = Math.atan2(v, u), q = Math.hypot(u, v) / (1 + e * Math.sin(2 * t + a) + e * 0.6 * Math.sin(3 * t + b)); return q; };
      for (let j = -Y; j <= Y; j++) { const py = cy + j; if (py < 0 || py >= h) continue; for (let i = -X; i <= X; i++) {
        const p = (py * w + ((cx + i) % w + w) % w) * 4, u = i / k / r, v = j / k / r / sy, q = f(u, v), px = 1 / (k * r);
        const m = Math.min(1, Math.max(0, (1 - q) / px / 1.5 + 0.5)), sh = Math.max(0, 1 - f(u - 0.12, v + 0.22) / 1.3); D[p + 3] = Math.max(D[p + 3], Math.min(255, sh * 520));
        if (m <= 0 || m * 255 < D[p + 2]) continue; const s = Math.min(1.5, 0.95 * q / Math.sqrt(Math.max(0.06, 1.06 - q * q))), l = Math.max(q, 1e-4);
        D[p] = 128 - u / l * s * 80 * m; D[p + 1] = 128 - v / l * s * 80 * m; D[p + 2] = m * 255; } }
    };
    const put = (n, r0, r1, pw) => { for (let i = 0, t = 0; i < n && t < 6000; t++) { const r = r0 + (r1 - r0) * R() ** pw, x = R() * 1.665, y = R() * 2.462; if (spots.some(s => Math.hypot(Math.min(Math.abs(s[0] - x), 1.665 - Math.abs(s[0] - x)), s[1] - y) < (s[2] + r) * 1.25)) continue; spots.push([x, y, r]); drop(x, y, r, 1 + r * 9 * R()); i++; } };
    for (let i = 0; i < 3; i++) { const x = (i + 0.2 + R() * 0.6) * 0.555, y = 1.1 + R() * 0.9, L = 0.16 + R() * 0.22; for (let t = L; t > 0.03; t -= 0.03 + R() * 0.05) { const r = 0.0035 + R() * 0.003; drop(x + (R() - 0.5) * 0.006, y + t, r, 1.5); spots.push([x, y + t, r]); } drop(x, y, 0.017, 1.35); spots.push([x, y, 0.02]); } // сбежавшие капли
    put(34, 0.012, 0.021, 1.5); put(120, 0.006, 0.011, 1.3); put(190, 0.003, 0.0055, 1);
    const t = new THREE.DataTexture(D, w, h, THREE.RGBAFormat); t.wrapS = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; labelU.tDrop = { value: t };
    // те же капли, но крупнее и реже: для фруктов
    const f = document.createElement('canvas'); f.width = f.height = 1024; const q = f.getContext('2d'); q.fillRect(0, 0, 1024, 1024); q.globalCompositeOperation = 'lighten';
    const dot = (x, y, r, v) => { const w = q.createRadialGradient(x, y, 0, x, y, r); for (let i = 0; i <= 8; i++) { const h = Math.round(v * Math.sqrt(1 - i * i / 64)); w.addColorStop(i / 8, `rgb(${h},${h},${h})`); } q.fillStyle = w; q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); };
    for (let i = 0; i < 260; i++) dot(R() * 1024, R() * 1024, 3 + R() * 5, 110); for (let i = 0; i < 52; i++) dot(20 + R() * 984, 20 + R() * 984, 8 + R() * 12, 215);
    dropTex = new THREE.CanvasTexture(f); dropTex.wrapS = dropTex.wrapT = THREE.RepeatWrapping; dropTex.anisotropy = 4;
  }
  labelMat.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, labelU);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vTn,vBn;')
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvTn=normalMatrix*normalize(vec3(position.z,0.,-position.x)); vBn=normalMatrix*vec3(0.,1.,0.);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${WAVE}\nuniform sampler2D mA,mB,tDrop; uniform vec2 uFo; varying vec3 vTn,vBn;`)
      .replace('#include <map_fragment>', `vec2 u2=vec2(vUv.x*2.,vUv.y); vec4 dw=texture2D(tDrop,u2); float dew=dw.b; vec2 slo=(dw.rg-.50196)*3.19;
        vec2 vUl=u2+slo*vec2(.6,.406)*.007; float wd=waveD((gl_FragCoord.xy+uFo)/uRes);
        diffuseColor.rgb=mix(texture2D(mA,vUl).rgb,texture2D(mB,vUl).rgb,smoothstep(-.0015,.0015,wd)); vec3 ink=diffuseColor.rgb;
        diffuseColor.rgb*=(1.-.5*dw.a*(1.-dew))*clamp(1.+.6*dot(slo,vec2(-.55,.8)),.45,1.9);`)   // тень под каплей, внутри неё свет собирается у нижнего края
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(roughness,.06,dew);')
      .replace('#include <metalnessmap_fragment>', `float mxc=max(ink.r,max(ink.g,ink.b)), mnc=min(ink.r,min(ink.g,ink.b));
        float gray=1.-smoothstep(.02,.1,mxc-mnc), silver=gray*smoothstep(.12,.3,mxc)*(1.-smoothstep(.72,.85,mxc)), white=gray*smoothstep(.8,.9,mxc);
        float metalnessFactor=mix(mix(metalness,.04,white),.96,silver)*(1.-.4*dew); roughnessFactor=mix(roughnessFactor,.25,silver*(1.-dew));`)
      .replace('#include <normal_fragment_maps>', `vec3 nCan=normal; normal=normalize(normal-slo.x*normalize(vTn)-slo.y*normalize(vBn));`)
      .replace('#include <clearcoat_normal_fragment_begin>', 'vec3 clearcoatNormal=normal;')
      .replace('#include <emissivemap_fragment>', `{ // студийные софтбоксы: широкий мягкий блеск металлика под краской и чёткая полоса на лаке
        vec3 Vw=normalize(vViewPosition), r1=reflect(-Vw,nCan), r2=reflect(-Vw,normal); float a1=atan(r1.x,r1.z), a2=atan(r2.x,r2.z), nv=max(dot(nCan,Vw),0.);
        vec3 tint=mix(ink,vec3(1.),.08+.42*silver);
        float sheen=.55*exp(-pow((a1+1.02)/.42,2.))+.26*exp(-pow((a1-1.2)/.34,2.))+.3*exp(-pow((a1-.05)/.85,2.));
        float box=smoothstep(.2,.13,abs(a2+1.08))*smoothstep(.95,.7,abs(r2.y))*.3+smoothstep(.09,.04,abs(a2-1.42))*smoothstep(.9,.6,abs(r2.y))*.2;
        float rim=smoothstep(2.1,2.75,abs(a1))*.35;
        totalEmissiveRadiance+=tint*(sheen+rim*.6)*(1.-.6*white)+vec3(1.)*(box*(1.-.5*white)+dew*1.6*smoothstep(.93,.985,dot(r2,normalize(vec3(-.5,.62,.6)))));
        diffuseColor.rgb*=mix(.5,1.,smoothstep(.0,.55,nv)); }`);
  };
  {
    const pts = [[0.468, -1.262], [0.49, -1.235], [0.512, -1.2], [0.525, -1.16], [0.53, -1.11], [0.53, -0.5], [0.53, 0.2], [0.53, 1.0], [0.527, 1.045], [0.515, 1.09], [0.495, 1.135], [0.47, 1.18], [0.455, 1.2]];
    const body = lathe(pts, labelMat), p = body.geometry.attributes.position, uv = body.geometry.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setY(i, (p.getY(i) + 1.262) / 2.462);
    lathe([[0.455, 1.2], [0.452, 1.215], [0.462, 1.235], [0.472, 1.255], [0.468, 1.275], [0.455, 1.284], [0.44, 1.278], [0.432, 1.25], [0.425, 1.19], [0.41, 1.165], [0.392, 1.168], [0.38, 1.195], [0.36, 1.2]], alu);
    lathe([[0.468, -1.262], [0.445, -1.3], [0.425, -1.318], [0.405, -1.322], [0.39, -1.31], [0.37, -1.26], [0.3, -1.21], [0.16, -1.175], [0, -1.165]], alu);
    lid.rotation.y = Math.PI / 2 - 0.35;
  }
  const labels = (await Promise.all(F.map(f => RB.drawLabel(f, lite ? 1024 : 1536)))).map(c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 16; return t; });
  can.traverse(o => o.layers.enable(1)); key.layers.enable(1); glow.layers.enable(1); // слой 1: банка отдельно, в полной чёткости экрана

  /* ---------- Фрукты вокруг банки ---------- */
  // x, y в долях экрана на своей глубине, z — глубина, s — размер
  const SLOTS = [[-0.53, 0.14, -0.7, 1.05], [0.62, 0.5, -0.5, 1.25], [0.9, -0.02, 1.0, 0.95], [-1.0, 0.02, 1.0, 0.85], [0.33, -0.66, 0.9, 0.72],
    [-0.06, -1.0, 0.7, 0.62], [0.4, 0.05, -1.5, 0.85], [-0.36, 0.86, 0.3, 0.6], [-0.28, -0.36, -1.5, 0.7], [0.3, 0.92, 0.6, 0.55]];
  const SLOTS_P = [[-0.72, 0.42, -0.5, 0.75], [0.8, 0.55, -0.3, 0.85], [0.95, 0.02, 0.8, 0.6], [-0.95, -0.02, 0.9, 0.6], [0.84, -0.3, 0.5, 0.45], [-0.5, 0.05, -1.8, 0.55], [0.5, 0.85, -1, 0.55], [-0.55, 0.84, -0.6, 0.5]];
  const make = RB.makeFruits(THREE, { lite, dropTex }), ice = RB.makeIce(THREE, { lite, envU });
  const sets = F.map(f => {
    const g = new THREE.Group(); g.visible = false; scene.add(g);
    g.userData.items = [];
    // фото подгружаются по очереди; если какое-то недоступно, его место займёт другой фрукт этого вкуса
    g.userData.load = () => g.userData.p || (g.userData.p = (async () => {
      const got = f.fruits[0] === 'ice' ? null : (await Promise.allSettled([...new Set(f.fruits)].map(async n => [n, await make(n)]))).filter(r => r.status === 'fulfilled').map(r => r.value);
      if (got && !got.length) { console.warn('Нет фото для вкуса', f.name); g.userData.p = null; return; } // следующий показ попробует снова
      const by = got && new Map(got);
      g.userData.items = SLOTS.map((_, i) => { const n = f.fruits[i % f.fruits.length], src = by && (by.get(n) || got[i % got.length][1]), o = src ? src.clone() : ice(i), face = src ? src.userData.face : false;
        o.userData = { face, name: src ? src.userData.name : 'ice', ice: !src, ph: i * 1.7, r0: [Math.sin(i * 5.1) * 0.3, Math.sin(i * 3.3) * (src ? 0.4 : 2), Math.sin(i * 7.7) * (src ? 0.75 : 1.4)] }; g.add(o); return o; });
    })());
    return g;
  });

  const glass = RB.makeGlass(THREE, { envU, lite }); scene.add(glass.group);

  /* ---------- Сок ---------- */
  const fluid = RB.makeFluid(THREE, renderer, { lite, envU, CAM });

  const spray = RB.makeSpray(THREE, { envU, lite, depth: fluid.rtScene.depthTexture });

  /* ---------- Состояние ---------- */
  const st = { a: 0, b: 0, p: 1, dir: 1, want: 0, fast: 1, tauA: 9, tauB: -1, fTau: 0, burst: true, kick: 9, turn: 0, drag: 0, dragV: 0, h: 0, f: 0, hT: 0, fT: 0, mx: 0, my: 0, sx: 0, sy: 0, ins: -1, rot: 4,
    to: -1, tp: -1, open: false, pour: false, ow: 0, pw: 0, lid: 0, spray: 9, pow: 1, shakes: 0 }; // to/tp: секунды с открытия и с начала налива
  let W = 1, H = 1, portrait = false, halfH = 1, words = [];
  const vis = { x: 0, y: 0 };
  function bounds(z) { const y = halfH * (CAM - z) / CAM; vis.y = y; vis.x = y * W / H; return vis; }
  const paint = (k, i) => { const f = F[i]; bgU['b' + k].value.set(f.bg); bgU['l' + k].value.set(f.light); bgU['d' + k].value.set(f.dark); bgU['w' + k].value.set(f.wordColor); bgU['t' + k].value = words[i]; labelU['m' + k].value = labels[i]; };
  function applyPair() {
    paint('A', st.a); paint('B', st.b); bgU.jB.value.set(F[st.b].juice);
fluid.J.jA.value.set(F[st.a].juice); fluid.J.jB.value.set(F[st.b].juice); fluid.J.tuA.value = F[st.a].turb; fluid.J.tuB.value = F[st.b].turb;
    sets.forEach((s, i) => { if (i !== st.a && i !== st.b) s.visible = false; });
  }
  let mixDir = 1; // куда уезжает состав при листании
  function setText(i) {
    const f = F[i], root = document.documentElement.style; copy.classList.add('swap');
    const mix = $('#mix'), ar = f.arginine; mix.style.setProperty('--to', mixDir); mix.classList.add('swap');
    clearTimeout(setText.t); setText.t = setTimeout(() => {
      $('#mixEdition').textContent = f.edition; $('#mixName').textContent = f.name; $('#mixList').textContent = f.mix; $('#mixCount').textContent = `${i + 1} из ${N}`;
      const li = $('#facts').children; li[1].firstChild.textContent = `${ar || 1000} мг`; li[1].lastChild.textContent = ar ? 'аргинина' : 'таурина'; li[3].firstChild.textContent = `${f.kcal} ккал`;
      mix.style.setProperty('--to', -mixDir); mix.classList.remove('swap');
    }, 220);
    setTimeout(() => { $('#edition').textContent = f.edition; $('#name').textContent = f.name; $('#line').textContent = f.line; copy.classList.remove('swap'); }, 220);
    root.setProperty('--ink', '#fff'); root.setProperty('--bg', f.bg); root.setProperty('--dark', f.dark); $('meta[name=theme-color]').content = f.bg;
    [...$('#picker').children].forEach((c, j) => c.setAttribute('aria-pressed', j === i));
    const c = $('#picker').children[i], pk = $('#picker'); if (c && pk.scrollWidth > pk.clientWidth) pk.scrollTo({ left: c.offsetLeft - pk.clientWidth / 2 + 31, behavior: 'smooth' });
  }
  function start(i) {
    sets[i].userData.load();
    st.dir = st.ins >= 0 ? -mixDir : i > st.b ? 1 : -1; st.rot = st.h > 0.5 ? 2 : 4; st.a = st.b; st.b = i; st.p = 0; st.fast = st.h > 0.5 ? 2.5 : 1; st.tauA = st.tauB; st.tauB = -1; st.burst = false; closeCan(); applyPair();
  }
  /* ---------- Открыть и налить ---------- */
  function buttons() { $('#open span').textContent = st.open ? 'Новая банка' : 'Открыть'; $('#pour span').textContent = st.pour && st.tp > 5 ? 'Налить ещё' : 'Налить'; $('#pour').disabled = st.pour && st.tp < 5; }
  function closeCan() { st.open = st.pour = false; st.shakes = 0; buttons(); }
  function openCan() { st.open = true; st.to = 0; st.to = st.p < 1 ? (st.p - 1) * 1.4 : 0; st.sprayed = false; st.pow = 1 + Math.min(st.shakes, 5) * 0.09; buttons(); }
  function pour() { if (st.pour && st.tp < 5) return; const again = st.pour; if (!st.open) { openCan(); st.tp = st.to - 1.7; } else st.tp = again ? -0.7 : 0; st.pour = true; st.again = again; buttons(); }
  function want(i) { if (i === st.want) return; st.want = i; setText(i); if (st.p >= 1) start(i); else st.fast = st.h > 0.5 ? 5 : 2.6; }

  /* ---------- Размеры и слово на фоне ---------- */
  // Чёткость: не больше PIX точек в кадре, поэтому большой экран не тормозит; q снижает её на слабой видеокарте
  const PIX = lite ? 1.1e6 : 2.2e6; let q = 1;
  function sharp() {
    const dpr = devicePixelRatio || 1, full = Math.min(dpr, 2, Math.sqrt((lite ? 2.6e6 : 6e6) / (W * H))) * Math.max(q, 0.75), low = Math.min(full, (lite ? 1.4 : 1.5) * q, Math.sqrt(PIX / (W * H)) * q); // банка и вывод в full, остальная сцена в low
    renderer.setPixelRatio(full); renderer.setSize(W, H, false); const N2 = renderer.getDrawingBufferSize(new THREE.Vector2()); U.uRes.value.set(Math.round(W * low), Math.round(H * low));
    fluid.resize(U.uRes.value.x, U.uRes.value.y, N2.x, N2.y, { w: W, h: H }, Math.tan(Math.PI / 12) * CAM);
  }
  function resize() {
    if (!stage.clientWidth || !stage.clientHeight) return; // страница скрыта
    W = stage.clientWidth; H = stage.clientHeight; portrait = W / H < 1;
    sharp();
    camera.aspect = W / H; camera.updateProjectionMatrix(); halfH = Math.tan(Math.PI / 12) * CAM;
    const cw = Math.min(2048, Math.round(W * 1.5)), ch = Math.round(cw * H / W);
    words.forEach(t => t.dispose());
    words = F.map(f => {
      const c = document.createElement('canvas'); c.width = cw; c.height = ch; const g = c.getContext('2d');
      g.font = '700 200px Jost, Futura, sans-serif'; if ('letterSpacing' in g) g.letterSpacing = '-4px'; const m = g.measureText(f.word), w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight, h = m.actualBoundingBoxAscent;
      const kx = cw * (portrait ? 0.93 : 0.92) / w, ky = Math.min(kx * (portrait ? 1.25 : 1.12), ch * (portrait ? 0.2 : 0.4) / h);
      g.translate(cw / 2, ch * (portrait ? 0.2 : 0.42) + h * ky / 2); g.scale(Math.min(kx, ky), ky); g.fillStyle = '#fff'; g.fillText(f.word, m.actualBoundingBoxLeft - w / 2, 0);
      const t = new THREE.CanvasTexture(c); return t;
    });
    track.style.height = H * (1 + (N - 1) * STEP + 0.95 + 3 * 0.75 + 0.5) + 'px';
    applyPair(); onScroll();
  }

  /* ---------- Прокрутка управляет вкусом ---------- */
  const STEP = 0.62, F0 = (N - 1) * STEP + 0.95;
  const topOf = el => el.getBoundingClientRect().top + scrollY;
  function onScroll() {
    const y = (scrollY - topOf(track)) / H;
    // в «Что внутри» вкус выбирают стрелками; при прокрутке назад остаёмся на нём же
    const inside = y > (N - 1) * STEP + 0.3, k = st.ins;
    if (!inside && k >= 0) { st.ins = -1; if (k < N - 1 && y > (N - 2) * STEP) return goTo(k); }
    want(inside && st.ins >= 0 ? st.ins : clamp(Math.round(y / STEP), 0, N - 1));
    st.hT = smooth((y - (N - 1) * STEP - 0.2) / 0.65); st.fT = clamp((y - F0) / 0.75, 0, 3);
    const near = lineupEl.getBoundingClientRect().top < 60;
    $('.top').classList.toggle('solid', near);
  }
  const lineupEl = $('#lineup');
  const goTo = i => { st.ins = -1; scrollTo({ top: topOf(track) + clamp(i, 0, N - 1) * STEP * H, behavior: 'instant' }); };
  const stepIn = d => { mixDir = -d; st.ins = (st.want + d + N) % N; want(st.ins); };
  const step = d => goTo((st.want + d + N) % N);
  addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Кадр ---------- */
  const POSES = [[0.95, 0.5, 0.3], [0.12, 2.6, -0.32], [-0.18, 4.9, 0.42], [0.2, 6.283, -0.14]];
  function placeFruits(set, tau, exit, T) {
    set.visible = tau >= 0 && exit < 1; if (!set.visible) return;
    const L = portrait ? SLOTS_P : SLOTS, O = can.position, kick = Math.exp(-st.kick * 3.2) * Math.sin(Math.min(st.kick, 3) * 8) * 0.22;
    set.userData.items.forEach((o, i) => {
      const s = L[i]; o.visible = !!s; if (!s) return;
      const u = o.userData, q = calm ? 1 : clamp((tau - i * 0.025) / 1.0), e = q <= 0 ? 0 : outBack(q), b = bounds(s[2]), push = set.userData.push || 0, out = 1 + exit * exit * 2.2 + kick + push * (Math.abs(s[0]) < 0.5 ? 0.5 : portrait ? 0.5 : 0.12), par = (s[2] + 2.2) * 0.05;
      o.position.set(lerp(O.x, s[0] * b.x * out, e) - st.sx * par, lerp(O.y, s[1] * b.y * out, e) + (calm ? 0 : Math.sin(T * 0.7 + u.ph) * 0.06) + st.sy * par, lerp(0, s[2], clamp(e, 0, 1)));
      o.scale.setScalar(Math.max(0.0001, s[3] * (calm ? clamp(tau * 3) : clamp(e, 0, 1.2)) * (1 - exit * 0.7)));
      const w = (1 - q) * (1 - q) * 6 + exit * 2, sw = calm ? 0 : T * 0.35 + u.ph;
      if (u.ice) o.rotation.set(u.r0[0] + Math.sin(sw) * 0.25 + w, u.r0[1] + sw * 0.6, u.r0[2] + Math.sin(sw * 0.7) * 0.3 + w * 0.6);
      else o.rotation.set(u.r0[0] * 0.8 + Math.sin(sw) * 0.2 + Math.sin(w) * 0.5, u.r0[1] * 0.7 + Math.sin(sw * 1.1) * 0.25 + Math.sin(w * 0.8) * 0.35, u.r0[2] + Math.sin(sw * 0.7) * 0.35 + w * (i % 2 ? 1 : -1));
    });
  }
  const TMP = V(), MOUTH = V(), UPV = V(), JU = new THREE.Color();
  function frame(dt, T) {
    U.uT.value = T;
    st.h += (st.hT - st.h) * (1 - Math.exp(-dt * 9)); if (Math.abs(st.hT - st.h) < 0.001) st.h = st.hT; st.f += (st.fT - st.f) * (1 - Math.exp(-dt * 6));
    st.sx += (st.mx - st.sx) * (1 - Math.exp(-dt * 4)); st.sy += (st.my - st.sy) * (1 - Math.exp(-dt * 4));
    if (st.p < 1) { st.p = Math.min(1, st.p + dt * st.fast / (calm ? 0.5 : 1.35)); if (st.p >= 1) { st.turn = 0; if (st.want !== st.b) start(st.want); } }
    const p = st.p;
    if (!st.burst && p > 0.3) { st.burst = true; st.tauB = st.fTau = 0; }
    st.tauA += dt; if (st.tauB >= 0) { st.tauB += dt; st.fTau += dt; } st.kick += dt;
    U.uP.value = p >= 1 ? 1 : inOut(clamp((p - 0.04) / 0.86));
    if (!dragging) { st.dragV *= Math.exp(-dt * 3); st.drag += st.dragV * dt; st.drag *= Math.exp(-dt * 1.6); }

    // банка
    const h = st.h, i0 = Math.min(2, Math.floor(st.f)), fr = smooth(st.f - i0), P = k => lerp(POSES[i0][k], POSES[i0 + 1][k], fr);
    const e = inOut(p), hop = calm ? 0 : Math.sin(Math.PI * p), shake = Math.exp(-st.kick * 4) * Math.sin(st.kick * 46);
    const b0 = bounds(0), base = portrait ? 0.6 : 0.94;
    can.scale.setScalar(lerp(base, portrait ? 0.54 : 1.02, h) * (1 - hop * 0.07));
    can.position.set(lerp(0, portrait ? 0 : -b0.x * 0.46, h), lerp(portrait ? b0.y * 0.23 : -b0.y * 0.01, portrait ? b0.y * 0.36 : 0, h) + hop * 0.12 + (calm ? 0 : Math.sin(T * 0.9) * 0.025), hop * 0.3);
    can.rotation.set(lerp(0.09 - st.sy * 0.08, P(0), h), 0, lerp(-0.1 * (portrait ? 0.7 : 1) + hop * 0.3 * st.dir, P(2), h) + shake * 0.1);
    // открытая банка наклоняется к зрителю, затем льёт в стакан
    const go = (v, t, a, b) => v + clamp(t - v, -dt * b, dt * a);
    if (st.open) st.to += dt; if (st.pour) { const was = st.tp; st.tp += dt; if (was < 5 && st.tp >= 5) buttons(); }
    st.ow = go(st.ow, st.open && st.to >= 0 ? 1 : 0, 2.4, 2.2); st.pw = go(st.pw, st.pour && st.tp > 0 ? 1 : 0, 1.05, 2); st.lid = go(st.lid, st.open && st.to > 0.8 ? 1 : 0, 5.5, 3);
    if (st.open && !st.sprayed && st.to > 0.84) { st.sprayed = true; st.spray = 0; } st.spray += dt;
    const ow = smooth(st.ow) * (1 - h), pw = smooth(st.pw) * (1 - h), tp = st.tp, late = smooth((st.to - 3.2) / 1.1), K = portrait ? 0.6 : 1, OX = portrait ? 0.1 : 0, OY = portrait ? 0.72 : 0.06;
    can.rotation.x += ow * (0.66 - 0.26 * late) * (1 - pw * 0.55); can.position.y -= ow * 0.16 * (1 - pw); can.scale.multiplyScalar(1 - ow * 0.07 * (1 - pw));
    const sv = smooth((tp - 5.35) / 1.1), tilt = 0.8 * smooth((tp - 0.35) / 0.8) + 1.12 * smooth((tp - 1.0) / 0.55) + 0.1 * smooth((tp - 2) / 2.6) - 2.02 * smooth((tp - 4.75) / 1.0), tw = Math.sin(T * 9) * 0.006;
    if (pw > 0) { can.position.lerp(TMP.set((lerp(-0.3, -0.56, sv)) * K + OX, lerp(portrait ? 0.66 : 0.86, -0.36, sv) * K + OY, 0.1), pw); can.scale.setScalar(lerp(can.scale.x, 0.8 * K, pw)); can.rotation.z = lerp(can.rotation.z, -tilt + tw, pw); }
    const lift = st.open ? smooth((st.to - 0.42) / 0.42) * lerp(1, 0.1, smooth((st.to - 1.25) / 0.5)) : 0.1 * st.lid; JU.set(F[st.b].juice);
    st.lift = st.open ? lift : go(st.lift || 0, 0, 1, 1); st.wet = st.open ? clamp((st.spray - 0.25) / 0.5) * (st.sprayed ? 1 : 0) : go(st.wet || 0, 0, 1, 3); cap.set(st.lift, st.lid, st.wet, JU);
    const sway = calm ? 0 : Math.sin(T * 0.55) * 0.16;
    spin.rotation.y = -Math.PI / 2 + (calm ? 0 : e * Math.PI * st.rot * st.dir) + st.drag + lerp((sway + st.sx * 0.22) * (1 - ow * 0.7) * (1 - pw), P(1), h);
    lid.rotation.y = lerp(Math.PI / 2 - lerp(0.35, 0.85, ow), Math.PI / 2, pw); // отверстие смотрит вправо, туда же польётся сок
    bgU.uWord.value = 1 - h; bgU.uShift.value.set(st.sx * 0.008, -st.sy * 0.006);
    bgU.uCan.value.set(can.position.x / b0.x, can.position.y / b0.y, 0.53 * can.scale.x / b0.y, 1.28 * can.scale.x / b0.y);
    glow.color.copy(bgU.lA.value).lerp(bgU.lB.value, p); glow.groundColor.copy(bgU.bA.value).lerp(bgU.bB.value, p);

    // фрукты, капли, лента
    const exA = p >= 1 ? 1 : clamp(p / 0.42);
    if (st.a !== st.b) placeFruits(sets[st.a], 9, Math.max(exA, h), T);
    placeFruits(sets[st.b], st.fTau > 0 && st.burst ? st.fTau : -1, h, T);
    { const F0 = fluid.U, b1 = bounds(0); F0.uT.value = calm ? 0 : T; F0.uDir.value = st.dir; F0.uO.value.copy(can.position); F0.uB.value.set(b1.x, b1.y); F0.uSc.value = can.scale.x / 0.94; }

    // стакан
    const extra = [];
    let drops = null; const SU = spray.U; SU.uJ.value.copy(JU); SU.uTurb.value = F[st.b].turb; SU.uT.value = T;
    can.updateMatrixWorld(true); mouth.getWorldPosition(MOUTH); UPV.set(0, 1, 0).transformDirection(can.matrixWorld).multiplyScalar(0.55).add(TMP.set(0.04, 0.6, 0)).normalize();
    if (st.open && st.spray < 2.6 && h < 0.9) { const pw2 = st.pow * (portrait ? 0.9 : 1);
      extra.push({ mode: 1, color: 1, tau: st.spray, exit: h, swirl: 1, set: u => { u.uO.value.copy(MOUTH); u.uUp.value.copy(UPV); u.uPow.value = pw2; u.uSc.value = K; } });
      drops = spray; SU.uMode.value = 1; SU.uTau.value = st.spray; SU.uO.value.copy(MOUTH); SU.uUp.value.copy(UPV); SU.uPow.value = pw2; SU.uSc.value = K; SU.uA.value = 1 - h; }
    const gl = pw > 0.01 || (st.pour && tp < 0 && st.again && h < 0.5); glass.group.visible = gl; bgU.uGl.value.w = 0;
    if (gl) {
      const inn = smooth(pw * 1.2), swap = st.again && tp < 0.45 ? smooth((tp + 0.7) / 0.35) * (1 - smooth(tp / 0.45)) : 0; if (st.again && tp > -0.2) st.level = 0;
      const gx = 0.62 * K + OX, gy = (portrait ? -1.6 : -1.4) * K + OY; glass.group.position.set(gx + (1 - inn) * 1.6 + swap * 2.6 * (portrait ? 0.6 : 1), gy - (1 - inn) * 1.2, 0.1); glass.group.scale.setScalar(K); glass.group.rotation.z = -(1 - inn) * 0.5 - swap * 0.3;
      if (tp >= 0 && tp < 4.9) { cap.spout.getWorldPosition(MOUTH); if (tp < 1.7 || !st.lipP) st.lipP = MOUTH.clone(); } // пока льём, струя держится за край банки
      const LP = tp < 4.75 ? MOUTH : st.lipP || MOUTH; if (tp >= 1.7 && tp < 4.75) st.lipP.copy(MOUTH);
      const y0 = gy + (glass.BASE + 0.01 + 1.1 * (st.level || 0)) * K, G2 = 2.6, fall = Math.max(0.12, (-0.25 + Math.sqrt(0.0625 + 4 * G2 * Math.max(0.01, LP.y - y0))) / (2 * G2)), t0 = 1.5, stop = 3.2;
      if (tp >= 0) st.level = 0.86 * (0.5 * smooth(clamp((tp - t0 - fall) / stop)) + 0.5 * clamp((tp - t0 - fall) / stop));
      const run = clamp((tp - t0 - fall) * 5) * (1 - smooth((tp - t0 - stop - fall) / 1.6)); glass.set(st.level || 0, T, run, tp >= 0 || !st.again ? (tp + 0.1) / 1.2 : 2);
      const G = glass.U; if (st.pour) { G.uJ.value.copy(JU); G.uTurb.value = F[st.b].turb; } G.uA.value = clamp(pw * 2.5); G.uAmb.value.set(F[st.b].bg); G.uAge.value = tp > t0 && tp < t0 + stop + 1.2 && pw > 0.9 ? tp - t0 : -1; G.uStop.value = stop;
      G.uM.value.set((LP.x - gx) / K, (LP.y - gy) / K, (LP.z - 0.1) / K); G.uV.value.set((gx - 0.03 * K - LP.x) / fall / K, -0.25 / K, (0.1 - LP.z) / fall / K); G.uG.value = G2 / K;
      if (run > 0.1 && !drops) { drops = spray; SU.uMode.value = 2; SU.uTau.value = tp - t0 - fall; SU.uO.value.set(gx - 0.03 * K, y0, 0.1); SU.uSc.value = K; SU.uA.value = run * (1 - h); }
      bgU.uGl.value.set(glass.group.position.x / b0.x, (gy + 0.75 * K) / b0.y, 0.4 * K / b0.y, inn * (1 - swap)); bgU.uGh.value = 0.75 * K / b0.y; bgU.uGj.value.copy(JU).multiplyScalar(st.level || 0);
    }
    const calmF = Math.max(pw, 0); sets[st.b].userData.push = calmF;
    hero.style.opacity = clamp(1 - h * 2.2); hero.style.visibility = h > 0.45 ? 'hidden' : 'visible';
    panel.style.opacity = clamp(h * 2 - 1); panel.style.visibility = h > 0.5 ? 'visible' : 'hidden';
    const on = Math.round(st.f); if (on !== frame.on) { frame.on = on; facts.forEach((l, i) => l.classList.toggle('on', i === on)); }
    fluid.render(scene, camera, [{ color: 0, set: u => { u.uO.value.copy(can.position); u.uSc.value = can.scale.x / 0.94; }, tau: calm || st.a === st.b ? -1 : st.tauA, exit: Math.max(exA, h), swirl: 0 }, { color: 1, tau: st.tauB, exit: Math.max(h, pw * 0.999), swirl: calm ? 0 : 1, set: u => { u.uO.value.copy(can.position); u.uSc.value = can.scale.x / 0.94; } }, ...extra], gl && glass, drops, can, U);
  }

  /* ---------- Миниатюры и прогрев ---------- */
  const thumbs = [], cards = [];
  {
    U.uFo.value.set(0, 0); renderer.setPixelRatio(1.5); renderer.setSize(250, 520, false); renderer.getDrawingBufferSize(U.uRes.value); camera.aspect = 250 / 520; camera.position.z = 5.9; camera.updateProjectionMatrix();
    bg.visible = false; spin.rotation.y = -Math.PI / 2; can.rotation.set(0.1, 0, 0);
    for (let i = 0; i < N; i++) { labelU.mA.value = labelU.mB.value = labels[i]; renderer.render(scene, camera); thumbs.push(canvas.toDataURL('image/png')); await new Promise(r => setTimeout(r)); }
    camera.position.z = CAM; bg.visible = true;
  }
  F.forEach((f, i) => {
    const b = document.createElement('button'); b.className = 'chip'; b.style.setProperty('--c', f.bg); b.title = f.name; b.setAttribute('aria-label', f.name); b.innerHTML = `<img src="${thumbs[i]}" alt="" draggable="false">`; b.onclick = () => goTo(i); $('#picker').append(b);
    const s = document.createElement('button'); s.className = 'card'; s.style.setProperty('--c', f.bg); s.style.setProperty('--l', f.light); s.style.setProperty('--d', f.dark); s.innerHTML = '<img alt=""><b></b><small></small>'; s.children[1].textContent = f.name; s.children[2].textContent = f.edition.replace('Red Bull Energy Drink', 'Energy Drink'); s.setAttribute('aria-label', `Показать вкус: ${f.name}`); s.onclick = () => goTo(i); $('#cards').append(s); const im = s.firstChild; cards.push(im);
    im.onload = () => s.classList.add('ready'); im.onerror = () => { im.onerror = null; im.dataset.no = 1; }; im.src = `${f.id}.webp`; // нет готового снимка: сайт снимет его сам
  });
  history.scrollRestoration = 'manual';
  resize(); setText(st.want); st.a = st.b = st.want; applyPair();
  // заранее отправляем фрукты в видеопамять, чтобы первая прокрутка не дёргалась
  const warm = s => { if (s === sets[st.b] || s === sets[st.a]) return; s.visible = true; placeFruits(s, 9, 0, 0); renderer.setRenderTarget(fluid.rtScene); renderer.render(scene, camera); renderer.setRenderTarget(null); s.visible = false; };
  // Предметный снимок для раздела «Вся линейка»: банка на столе, рядом её фрукты, под всеми мягкие тени
  async function shot(i) {
    const w = 720, h = 1000, f = F[i], pr = renderer.getPixelRatio(), c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    const keep = { x: can.position.clone(), r: can.rotation.clone(), s: can.scale.x, y: spin.rotation.y, a: labelU.mA.value, b: labelU.mB.value, p: U.uP.value }, vis = scene.children.map(o => o.visible), room = new THREE.Group(), GY = -1.12;
    scene.children.forEach(o => { if (!o.isLight) o.visible = o === can; }); scene.add(room);
    can.scale.setScalar(0.9); can.position.set(0, GY + 1.322 * 0.9, 0); can.rotation.set(0, 0, 0); spin.rotation.y = -Math.PI / 2 - 0.12; labelU.mA.value = labelU.mB.value = labels[i]; U.uP.value = 1; cap.set(0, 0, 0, JU);
    const src = [], seen = new Set(); sets[i].userData.items.forEach(o => { const n = o.userData.name + (o.userData.ice ? src.length : ''); if (!seen.has(n)) { seen.add(n); src.push(o); } }); for (let k = 0; src.length && src.length < 3; k++) src.push(src[k]);
    const spots = [[-0.76, 0.3, 0.8, 0.5], [0.76, 0.36, 0.74, -0.5], [0.34, 0.98, 0.48, 0.2]], feet = [[0, 0, 0.46]], box = new THREE.Box3(), size = V();
    src.slice(0, 3).forEach((o, k) => { const q = o.clone(), s = spots[k]; q.visible = true; q.position.set(0, 0, 0); q.scale.setScalar(s[2]); q.rotation.set(o.userData.face ? 0.06 : 0.12, s[3] - (o.userData.name === 'fig' ? 0.9 : 0), o.userData.name === 'grapes' ? s[3] * 2.4 : s[3] * 0.35); room.add(q); q.updateMatrixWorld(true); box.setFromObject(q, true).getSize(size); q.position.set(s[0] * 1.0, GY - box.min.y, s[1]); feet.push([s[0] + (box.min.x + box.max.x) / 2, s[1], Math.min(size.x, size.z * 1.6) * 0.42]); });
    camera.aspect = w / h; camera.position.set(0, 0.55, 6.9); camera.lookAt(0, -0.27, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    const at = (x, z) => { const v = V(x, GY, z).project(camera); return [(v.x + 1) / 2 * w, (1 - v.y) / 2 * h]; };
    // стена, стол и тени: контактная под предметом и длинная вправо от света
    const fill = (q, a, b, e) => { [[0, a], [0.55, b], [1, e]].forEach(([t, k]) => q.addColorStop(t, k)); g.fillStyle = q; }, line = at(0, -1.5)[1];
    fill(g.createRadialGradient(w * 0.36, h * 0.3, 0, w * 0.45, h * 0.4, h * 0.75), f.light, f.bg, f.dark); g.fillRect(0, 0, w, h);
    const table = document.createElement('canvas'); table.width = w; table.height = h; const tg = table.getContext('2d'), lg = tg.createLinearGradient(0, line, 0, h); lg.addColorStop(0, f.light); lg.addColorStop(0.35, f.bg); lg.addColorStop(1, f.dark); tg.fillStyle = lg; tg.fillRect(0, 0, w, h); tg.globalCompositeOperation = 'destination-in'; const mg = tg.createLinearGradient(0, line - 26, 0, line + 46); mg.addColorStop(0, 'rgba(0,0,0,0)'); mg.addColorStop(1, '#000'); tg.fillStyle = mg; tg.fillRect(0, 0, w, h); g.drawImage(table, 0, 0);
    const blot = (x, y, rx, ry, a) => { g.save(); g.translate(x, y); g.scale(1, ry / rx); const q = g.createRadialGradient(0, 0, 0, 0, 0, rx); q.addColorStop(0, `rgba(0,0,0,${a})`); q.addColorStop(0.45, `rgba(0,0,0,${a * 0.62})`); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(-rx, -rx, rx * 2, rx * 2); g.restore(); };
    feet.forEach(([x, z, r], k) => { const [px, py] = at(x, z), rp = Math.abs(at(x + r, z)[0] - px); blot(px + rp * 0.7, py - rp * 0.04, rp * (k ? 2 : 2.8), rp * 0.6, 0.5); blot(px, py, rp * 1.4, rp * 0.32, 0.85); });
    const back = new THREE.CanvasTexture(c); back.colorSpace = THREE.SRGBColorSpace; const bg0 = scene.background; scene.background = back;
    renderer.setRenderTarget(null); renderer.setPixelRatio(2); renderer.setSize(w, h, false); renderer.clear(); renderer.render(scene, camera); g.imageSmoothingQuality = 'high'; g.drawImage(canvas, 0, 0, w, h); scene.background = bg0; back.dispose();
    scene.remove(room); scene.children.forEach((o, k) => (o.visible = vis[k])); can.position.copy(keep.x); can.rotation.copy(keep.r); can.scale.setScalar(keep.s); spin.rotation.y = keep.y; labelU.mA.value = keep.a; labelU.mB.value = keep.b; U.uP.value = keep.p;
    camera.aspect = W / H; camera.position.set(0, 0, CAM); camera.rotation.set(0, 0, 0); camera.updateProjectionMatrix(); renderer.setPixelRatio(pr); renderer.setSize(W, H, false); if (RB.frame) frame(0, U.uT.value);
    const blob = await new Promise(r => c.toBlob(r, 'image/webp', 0.92)); cards[i].src = URL.createObjectURL(blob); 
  }
  await sets[st.want].userData.load();
  (async () => { // сначала соседние вкусы; тяжёлую подготовку делаем между всплесками, а не во время них
    const busy = () => st.p < 1 || st.tauB >= 0 && st.tauB < 1.6 || st.open && st.spray < 1.8 || st.pour && st.tp < 6.5, s0 = st.want;
    for (let i = 0; i < N; i++) { const k = (s0 + (i % 2 ? (i + 1) / 2 : -i / 2) + N) % N; for (let t = 0; busy() && t < 30; t++) await new Promise(r => setTimeout(r, 100)); await sets[k].userData.load(); warm(sets[k]); await new Promise(r => setTimeout(r, 60)); }
    for (let i = 0; i < N; i++) if (cards[i].dataset.no) await shot(i);
    RB.ready = true;
  })();

  /* ---------- Управление ---------- */
  $('#prev').onclick = () => step(-1); $('#next').onclick = () => step(1); $('#mixPrev').onclick = () => stepIn(-1); $('#mixNext').onclick = () => stepIn(1);
  const pop = () => { st.kick = 0; st.shakes++; if (st.p >= 1 && !(st.pour && st.tp < 5.4)) st.tauB = 0; };
  $('#open').onclick = () => { if (st.open) { closeCan(); st.dragV = 14; } else openCan(); }; $('#pour').onclick = pour; buttons();
  $('#shake').onclick = pop;
  addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d || !seen) return; if (st.hT > 0.5) stepIn(d); else step(d); });
  document.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const t = a.dataset.go;
    if (t === 'flavors') goTo(0); else if (t === 'inside') { st.ins = st.want; scrollTo({ top: topOf(track) + F0 * H, behavior: 'instant' }); } else lineupEl.scrollIntoView({ behavior: 'instant' }); }));
  let dragging = false, x0 = 0, lx = 0;
  stage.addEventListener('pointerdown', e => { if (e.target.closest('button,.picker')) return; dragging = true; x0 = lx = e.clientX; stage.classList.add('drag'); });
  addEventListener('pointermove', e => { st.mx = e.clientX / innerWidth * 2 - 1; st.my = e.clientY / innerHeight * 2 - 1; if (!dragging) return; const d = e.clientX - lx; lx = e.clientX; st.drag += d * 0.011; st.dragV = d * 0.45; });
  const end = e => { if (!dragging) return; dragging = false; stage.classList.remove('drag'); const d = e.clientX - x0;
    if (e.type === 'pointerup' && st.hT > 0.5 && Math.abs(d) > 60) stepIn(d < 0 ? 1 : -1);
    if (e.type === 'pointerup' && st.hT < 0.1) { if (Math.abs(d) > 90) step(d < 0 ? 1 : -1); else if (Math.abs(d) < 5 && Math.abs(e.clientX - W / 2) < H * 0.2) pop(); } };
  addEventListener('pointerup', end); addEventListener('pointercancel', end);
  let rt; new ResizeObserver(() => { if (stage.clientWidth === W && stage.clientHeight === H) return; clearTimeout(rt); rt = setTimeout(resize, 120); }).observe(stage);

  /* ---------- Цикл ---------- */
  let seen = true, last = performance.now(), slow = 0, ema = 0.016, was = 0, same = 0; new IntersectionObserver(([e]) => (seen = e.isIntersecting)).observe(stage);
  // стакан, брызги и этикетки готовим до показа, иначе первое нажатие дёргает кадр
  labels.concat(words).forEach(t => renderer.initTexture(t));
  st.open = true; st.pour = true; for (const [a, b] of [[1.1, 0.2], [4, 3]]) { st.ow = st.lid = 1; st.to = a; st.spray = b; st.tp = b; st.pw = a > 2 ? 1 : 0; st.sprayed = true; frame(0, 0); }
  Object.assign(st, { to: -1, tp: -1, ow: 0, pw: 0, lid: 0, lift: 0, wet: 0, level: 0, lipP: null, spray: 9, sprayed: false }); closeCan(); frame(0, 0);
  st.tauB = -1; st.fTau = 0; st.burst = false; st.p = 0.2; // первый всплеск при открытии
  $('#loader').classList.add('done');
  RB.state = st; RB.frame = frame; RB.info = renderer.info;
  renderer.setAnimationLoop(now => {
    const raw = (now - last) / 1000, dt = Math.min(raw, 0.05); last = now; if (!seen || RB.pause) return;
    frame(dt, now / 1000);
    if (raw > 0.2 || !RB.ready || !document.hasFocus()) return; // пока грузятся фрукты, рывки не от видеокарты
    ema += (raw - ema) * 0.06; slow = ema > 0.0195 ? slow + 1 : 0;
    if (slow < 20 || q < 0.6) return;
    if (was && ema > was * 0.95 && ++same > 1) { q = 1; same = -1e9; was = 0; slow = -1e9; sharp(); return; } // не помогает: частоту держит сам браузер, возвращаем чёткость
    was = ema; q *= 0.87; slow = -15; sharp();
  });
})();
;
