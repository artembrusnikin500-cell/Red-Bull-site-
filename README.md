# Red Bull: двенадцать вкусов

Красочный сайт с 3D-банкой Red Bull. Автор: Артем Брусникин.

> Неофициальный концепт. Название Red Bull, логотип и дизайн банок принадлежат Red Bull GmbH.

## Что умеет сайт

- Листает 12 вкусов: банка крутится, вокруг разлетаются капли сока и фрукты этого вкуса.
- **Открыть**: банка открывается, из неё вылетает сок.
- **Налить**: напиток льётся в стакан со льдом, у каждого вкуса свой цвет.
- **Взболтать**: новый всплеск.
- **Что внутри**: состав каждого из 12 вкусов.
- **Вся линейка**: карточки всех банок.

Вкусы переключаются стрелками на экране, стрелками на клавиатуре, прокруткой и перетаскиванием.

## Вкусы

| Вкус | Банка |
|---|---|
| Оригинал | Red Bull Energy Drink |
| Арбуз | The Red Edition |
| Тропические фрукты | The Tropical Edition |
| Питайя | The Green Edition |
| Кокос и ягоды | The Coconut Edition |
| Клубника и абрикос | The Amber Edition |
| Черника | The Blue Edition |
| Персик и нектарин | The Peach Edition |
| Киви | The Summer Edition |
| Виноград Кёхо | The Purple Edition |
| Гранат | The Winter Edition |
| Инжир и яблоко | The Winter Edition |

## Как открыть

Распакуйте архив и дважды щёлкните `index.html`. Интернет и установка программ не нужны. Нужен современный браузер с поддержкой WebGL 2.

## Как опубликовать

Загрузите все файлы и папки на любой хостинг для статических сайтов так, чтобы `index.html` лежал в корне. Сборка и база данных не нужны.

Например, Netlify: откройте https://app.netlify.com/drop и перетащите туда папку сайта.

## Что где лежит

| Файл или папка | Что внутри |
|---|---|
| `index.html` | страница и тексты |
| `styles.css` | оформление |
| `js/flavors.js` | вкусы: названия, цвета, состав, фрукты |
| `js/label.js` | рисунок этикеток |
| `js/lid.js` | крышка и ключ банки |
| `js/glass.js` | стакан, лёд и напиток |
| `js/fluid.js`, `js/spray.js` | сок, капли и брызги |
| `js/fruits.js` | загрузка фруктов и лёд |
| `js/main.js` | сцена, анимации и управление |
| `fruits/` | 3D-модели фруктов |
| `img/` | картинки для раздела «Вся линейка» |
| `lib/` | three.js, шрифты и студийный свет |

Названия, описания, цвета и состав меняются в `js/flavors.js`.

## Авторы материалов

Список авторов есть и внизу страницы. Не удаляйте его: этого требуют лицензии.

3D-сканы фруктов со Sketchfab (через Objaverse), упрощены и перекрашены:

- [Ананас](https://sketchfab.com/3d-models/20a64a8d4de8469ebfaae417a6d4a187): robyp, CC BY 4.0
- [Питайя](https://sketchfab.com/3d-models/ba4903793bb14dd292014c6735755190): lkd267, CC BY 4.0
- [Виноград](https://sketchfab.com/3d-models/8d5e8221caeb46688ef445686076c677): Sander Mettes, CC BY 4.0
- [Персик](https://sketchfab.com/3d-models/71e75c9cb3fe460c9549016297e694ec): tessie675, CC BY 4.0
- [Нектарин](https://sketchfab.com/3d-models/0450b57c682d4454b3beb2f8724a73f5): cglib.team, CC BY 4.0
- [Абрикос](https://sketchfab.com/3d-models/154598525f904aae82c4ad29cf495a56): alexdelker, CC BY 4.0
- [Апельсин](https://sketchfab.com/3d-models/ac206c0833694797bdb0f4d5e930cb50): CR-Scan Lizard, CC BY 4.0
- [Клубника](https://sketchfab.com/3d-models/9b42ef1096da4103a12fb80cad01ac15): move.run.stop, CC BY 4.0
- [Черника](https://sketchfab.com/3d-models/62f6c6368c484dd6a85a2a162133d2e0): inciprocal, CC BY 4.0
- [Кокос](https://sketchfab.com/3d-models/49a8eaee73a943e08fb77049f8b0d16d): Meerschaum Digital, CC BY 4.0
- [Половинки кокоса](https://sketchfab.com/3d-models/d65e1b9bbff9463ba5ac2ba1cc48beef): patritevi, CC BY 4.0
- [Инжир](https://sketchfab.com/3d-models/1d4afb668a714188935966d3ee9b2e33): Digital Archive of Natural History (DiNArDa), CC BY 4.0

Яблоко, киви, гранат и студийный свет: Poly Haven, CC0.

3D-библиотека three.js, MIT. Шрифты Jost, Marck Script и Bitter, SIL Open Font License.

Фото мякоти на срезах, Wikimedia Commons: Fir0002 (апельсин, абрикос, маракуйя, персик; GFDL 1.2), Prathyush Thomas и Dr. Intobesa (арбуз; GFDL 1.2), T. Voekler (питайя; CC BY-SA 3.0), Luc Viatour (киви; CC BY-SA 2.5), файл «Punica granatum 2.jpg» (гранат; CC BY-SA 3.0).

Состав напитков: [Open Food Facts](https://world.openfoodfacts.org/) и этикетки. В разных странах он немного отличается.
