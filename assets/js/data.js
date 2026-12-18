/* TEX · Concepto web 2027
   Datos del showcase. Para añadir un producto, una campaña o un look,
   basta con añadir una entrada aquí: las páginas se construyen solas. */

window.TEX = {};

TEX.logo = 'M715.19 728.42C713.90 730.65 710.96 732.12 709.13 732.12L660.90 732.14C658.83 732.14 655.93 730.70 655.05 729.33C654.17 727.96 653.54 723.91 654.45 722.35L711.69 624.78L727.73 596.37L698.58 535.40L676.56 489.43C670.50 476.79 662.26 466.36 653.98 454.94C653.13 453.77 653.00 450.46 653.71 449.27C654.43 448.08 657.16 446.94 658.91 447.01L716.80 449.11C726.42 465.22 734.38 481.06 742.03 497.98L760.99 539.90C774.68 518.03 787.80 497.83 802.71 477.77L832.56 441.94L891.89 448.03C893.38 449.01 894.99 450.45 895.37 451.65C895.75 452.84 894.83 455.96 893.94 456.91L879.40 472.44C864.61 488.23 851.20 503.94 838.67 521.75C821.47 546.20 806.07 571.03 790.91 596.75C814.56 634.40 843.72 666.88 887.15 678.79C892.05 679.32 895.66 682.92 895.46 687.99L894.10 724.01C893.90 729.49 889.45 732.97 883.90 732.29C831.59 726.02 791.73 691.37 760.82 649.37ZM578.26 532.36C583.17 524.19 570.29 507.98 559.94 505.97L542.28 502.54C529.86 501.17 518.58 505.09 509.33 513.44C491.91 530.44 483.98 555.76 480.84 579.81C514.38 577.25 561.32 560.55 578.26 532.36M621.23 654.41L642.17 688.88C643.78 691.53 643.35 696.96 640.73 698.53L618.07 712.18C591.00 727.13 560.47 734.65 529.50 733.50C516.48 733.02 504.13 730.87 492.34 725.58C448.02 705.70 425.19 656.86 424.06 608.94C423.42 581.70 427.62 555.09 436.48 529.51C453.00 481.79 491.09 443.48 544.10 447.60C580.88 450.46 610.02 463.54 626.98 497.19C635.59 514.28 637.32 532.80 629.79 551.03C622.63 568.37 610.56 582.82 595.08 594.27C562.82 618.13 524.19 631.55 483.44 634.80C490.23 657.76 506.54 678.51 531.13 678.77C552.34 679.20 573.60 674.77 591.83 663.84L610.66 652.54C613.61 650.77 618.83 650.46 621.23 654.41ZM332.99 732.08C327.82 732.07 324.52 727.79 323.97 722.85C320.61 692.38 318.85 662.85 318.14 631.88C316.58 563.65 318.75 496.53 322.96 427.54C293.47 429.45 264.56 430.12 235.04 430.04C229.89 430.03 225.77 427.49 225.61 422.01L225.63 382.95C225.63 378.33 229.33 375.04 234.11 375.11C314.55 376.27 400.78 367.13 479.87 351.80C483.83 351.03 487.63 354.31 488.29 357.76L495.69 396.27C496.31 400.46 494.06 404.69 489.48 405.61C452.73 412.97 416.03 418.37 378.19 422.51C373.91 490.13 371.61 557.09 372.82 624.89C373.41 657.86 375.26 689.45 378.96 721.92C379.66 728.00 374.60 732.16 369.08 732.15Z';

/* Fotos con elementos generados por IA: llevan la etiqueta «IA» */
TEX.ai = ['look-navidad-36-1', 'look-navidad-40-1', 'look-navidad-55-1', 'nav-banner-v2', 'fiesta-banner', 'brillo-retrato', 'brillo-cuadrado', 'brillo-wide', 'coffee-calle'];

/* Imágenes panorámicas: anchos de -m y -l */
TEX.wide = { 'nav-banner-v2': [1280, 2560], 'fiesta-banner': [1280, 2560], 'brillo-wide': [1280, 2560], 'coffee-calle': [1280, 2560] };

/* looks: acceso a Looks desde las fotos grandes de cada categoría
   (group: filtro que se abre en Looks; vacío = todos) */
TEX.categories = {
  mujer:    { name: 'Mujer',    looks: { group: 'Mujer', line: 'Outfits completos para inspirarte' },    hero: ['look-mujer-24-1', 'look-mujer-21-1'], editorial: ['look-mujer-21-2', 'look-mujer-26-1', 'look-mujer-23-2'] },
  hombre:   { name: 'Hombre',   looks: { group: 'Hombre', line: 'Combinaciones listas para llevar' },   hero: ['look-hombre-01-1', 'look-hombre-02-2'], editorial: ['look-familia-30-2', 'p-3617703159910-3', 'p-3617703123270-2'] },
  infantil: { name: 'Infantil', looks: { group: '', line: 'Ideas para el cole y el fin de semana' }, hero: ['look-nino-05-2', 'look-nina-13-2'], editorial: ['look-nino-05-2', 'look-nina-01-2', 'look-nina-07-2'] },
  bebe:     { name: 'Bebé',     looks: { group: 'Bebé', line: 'Conjuntos para los más pequeños' },     hero: ['look-bebe-19-1', 'look-bebe-16-1'], editorial: ['look-bebe-04-1', 'look-bebe-18-1', 'look-bebe-03-1'] }
};

const KIDS = ['2A', '4A', '6A', '8A', '10A', '12A', '14A'];
const BABY = ['1-3M', '3-6M', '6-9M', '9-12M', '12-18M', '18-24M'];
const ADULT = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

/* top: true → etiqueta «Top ventas» (una por categoría) */
TEX.products = [
  { id: 'camisa-brillo', cat: 'mujer', type: 'Camisas', ref: '718115', name: 'Camisa de punto brillante', color: 'Azul marino', swatch: '#262c47', price: 19.99, sizes: ADULT, isNew: true,
    imgs: ['p-718115-1', 'look-mujer-20-2'],
    desc: 'Camisa amplia de punto con hilo metalizado, cuello clásico y botones dorados. Combina con el pantalón a juego.',
    comp: '78% poliéster, 18% viscosa, 4% fibra metalizada. Lavar a mano.' },
  { id: 'pantalon-brillo', cat: 'mujer', type: 'Pantalones', ref: '718129', name: 'Pantalón ancho de punto brillante', color: 'Azul marino', swatch: '#262c47', price: 17.99, sizes: ADULT, isNew: true,
    imgs: ['p-718129-1', 'look-mujer-20-2'],
    desc: 'Pantalón de pernera ancha y cintura elástica, en punto con hilo metalizado. A juego con la camisa.',
    comp: '78% poliéster, 18% viscosa, 4% fibra metalizada. Lavar a mano.' },
  { id: 'jersey-navidad-jacquard', cat: 'hombre', type: 'Punto', ref: 'N26-3601', name: 'Jersey jacquard navideño', color: 'Marino', swatch: '#1f2a44', price: 19.99, sizes: ADULT, isNew: true,
    imgs: ['look-navidad-36-2', 'look-navidad-36-1'],
    desc: 'Jersey de punto jacquard con abetos, renos y copos de nieve. A juego en tallas de mujer, infantil y bebé.',
    comp: '50% algodón, 50% acrílico. Lavar a máquina a 30 °C.' },
  { id: 'jersey-galleta', cat: 'hombre', type: 'Punto', ref: 'N26-4001', name: 'Jersey Galleta de jengibre', color: 'Marino', swatch: '#1f2a44', price: 19.99, sizes: ADULT, isNew: true,
    imgs: ['look-navidad-40-1'],
    desc: 'Jersey de punto con galleta de jengibre en intarsia y gorro de Papá Noel. Para toda la familia.',
    comp: '60% algodón, 40% acrílico. Lavar a máquina a 30 °C.' },
  { id: 'jersey-galleta-infantil', cat: 'infantil', type: 'Punto', ref: 'N26-4002', name: 'Jersey Galleta de jengibre infantil', color: 'Marino', swatch: '#1f2a44', price: 14.99, sizes: KIDS, isNew: true,
    imgs: ['look-navidad-40-2'],
    desc: 'La versión infantil del jersey Galleta de jengibre, en punto suave.',
    comp: '60% algodón, 40% acrílico. Lavar a máquina a 30 °C.' },
  { id: 'pijama-hello-duende', cat: 'hombre', type: 'Pijamas', ref: 'N26-5501', name: 'Pijama Hello Duende', color: 'Marino y rojo', swatch: '#1f2a44', price: 17.99, sizes: ADULT, isNew: true,
    imgs: ['look-navidad-55-2', 'look-navidad-55-1'],
    desc: 'Pijama de camiseta de manga larga con duende estampado y pantalón de rayas. A juego para toda la familia.',
    comp: '100% algodón. Lavar a máquina a 30 °C.' },

  { id: 'abrigo-acolchado', cat: 'mujer', type: 'Abrigos', ref: '3617703112182', name: 'Abrigo acolchado largo con capucha', color: 'Kaki', swatch: '#4b5139', price: 34.99, oldPrice: 49.99, sizes: ADULT, soldOut: ['XS'], isNew: false,
    imgs: ['p-3617703112182-1', 'p-3617703112182-2', 'p-3617703112182-3', 'p-3617703112182-4', 'p-3617703112182-5'],
    desc: 'Abrigo largo acolchado con pespunte en rombo, capucha fija y cierre de cremallera. Bolsillos laterales.',
    comp: 'Exterior 100% poliéster. Relleno 100% poliéster reciclado. Lavar a máquina a 30 °C.' },
  { id: 'jersey-punto-gris', top: true, cat: 'mujer', type: 'Punto', ref: '3617703232330', name: 'Jersey de punto grueso', color: 'Gris jaspeado', swatch: '#8c8d92', price: 17.99, sizes: ADULT, isNew: true,
    imgs: ['p-3617703232330-1', 'p-3617703232330-2', 'p-3617703232330-3', 'p-3617703232330-4', 'p-3617703232330-5'],
    desc: 'Jersey de cuello redondo en punto suave, con hombro caído y puños acanalados. Corte amplio.',
    comp: '45% acrílico, 35% poliéster, 20% lana. Lavar a mano.' },
  { id: 'abrigo-pano-marron', cat: 'mujer', type: 'Abrigos', ref: '3617703230664', name: 'Abrigo largo de paño con cinturón', color: 'Marrón café', swatch: '#3b2722', price: 49.99, sizes: ADULT, isNew: true,
    imgs: ['p-3617703230664-1', 'p-3617703230664-2', 'p-3617703230664-3', 'p-3617703230664-4', 'p-3617703230664-5'],
    desc: 'Abrigo largo de paño con solapa, cinturón a juego y bolsillos laterales. Corte recto y amplio, para llevar abierto o cerrado.',
    comp: '60% poliéster, 30% lana, 10% otras fibras. Limpieza en seco.' },
  { id: 'falda-ante-camel', cat: 'mujer', type: 'Faldas', ref: '3617703137192', name: 'Falda midi efecto ante', color: 'Camel', swatch: '#906656', price: 19.99, sizes: ADULT, isNew: true,
    imgs: ['p-3617703137192-1', 'p-3617703137192-2', 'p-3617703137192-3', 'p-3617703137192-4', 'p-3617703137192-5'],
    desc: 'Falda midi de vuelo en tejido efecto ante, con costuras de corte y cintura con cremallera invisible.',
    comp: '92% poliéster, 8% elastano. Lavar a máquina a 30 °C.' },
  { id: 'panuelo-punto-marron', cat: 'mujer', type: 'Complementos', ref: '3617703233252', name: 'Pañuelo triangular de punto', color: 'Marrón', swatch: '#664d48', price: 7.99, sizes: ['Talla única'], isNew: true,
    imgs: ['p-3617703233252-1', 'p-3617703233252-2', 'p-3617703233252-3'],
    desc: 'Pañuelo triangular en punto suave, para anudar al cuello como bandana o bufanda.',
    comp: '100% acrílico. Lavar a mano.' },
  { id: 'gorro-canale-crudo', cat: 'mujer', type: 'Complementos', ref: '718587', name: 'Gorro de punto canalé', color: 'Crudo', swatch: '#f1ece1', price: 5.99, sizes: ['Talla única'], isNew: true,
    imgs: ['p-718587-1', 'p-718587-2', 'p-718587-3'],
    desc: 'Gorro de punto canalé con vuelta ancha. Suave y calentito.',
    comp: '100% acrílico. Lavar a mano.' },
  { id: 'jersey-pico', cat: 'mujer', type: 'Punto', ref: '3617703050262', name: 'Jersey de cuello pico', color: 'Gris antracita', swatch: '#3b3d42', price: 15.99, sizes: ADULT, isNew: true,
    imgs: ['p-3617703050262-1', 'p-3617703050262-2', 'p-3617703050262-3', 'p-3617703050262-4', 'p-3617703050262-5'],
    desc: 'Jersey de punto fino con cuello de pico y puños acanalados. Un básico de corte regular.',
    comp: '50% viscosa, 28% poliéster, 22% poliamida. Lavar a mano.' },
  { id: 'vestido-vaquero', cat: 'mujer', type: 'Vestidos', ref: '3617703396445', name: 'Vestido camisero vaquero', color: 'Azul denim', swatch: '#3d5a8a', price: 24.99, sizes: ADULT, isNew: true,
    imgs: ['p-3617703396445-1', 'p-3617703396445-2', 'p-3617703396445-3', 'p-3617703396445-4', 'p-3617703396445-5'],
    desc: 'Vestido midi camisero en denim ligero, con bolsillos de solapa, botones a presión y cinturón a juego.',
    comp: '100% algodón. Lavar a máquina a 30 °C.' },
  { id: 'camiseta-canale', cat: 'mujer', type: 'Camisetas', ref: '3617703452578', name: 'Camiseta de canalé', color: 'Negro', swatch: '#1d1d1d', price: 7.99, sizes: ADULT, isNew: true,
    imgs: ['p-3617703452578-1', 'p-3617703452578-2', 'p-3617703452578-3', 'p-3617703452578-4', 'p-3617703452578-5'],
    desc: 'Camiseta de manga corta en punto de canalé elástico, cuello redondo y corte ajustado.',
    comp: '95% algodón, 5% elastano. Lavar a máquina a 30 °C.' },
  { id: 'cinturon-serraje', cat: 'mujer', type: 'Complementos', ref: '3617703239148', name: 'Cinturón de serraje con hebilla', color: 'Camel', swatch: '#a87a52', price: 9.99, sizes: ['S/M', 'L/XL'], isNew: true,
    imgs: ['p-3617703239148-2', 'p-3617703239148-1'],
    desc: 'Cinturón de serraje con hebilla redonda metálica en acabado plateado.',
    comp: 'Exterior 100% piel de serraje. No lavar.' },
  { id: 'sujetador-encaje', cat: 'mujer', type: 'Lencería', ref: '3617703191637', name: 'Sujetador con aros y encaje', color: 'Azul marino', swatch: '#304b7a', price: 12.99, sizes: ['85B', '90B', '95B', '85C', '90C', '95C'], isNew: false,
    imgs: ['p-3617703191637-1', 'p-3617703191637-5', 'p-3617703191637-2', 'p-3617703191637-3', 'p-3617703191637-4'],
    desc: 'Sujetador con aros, copa preformada y detalle de encaje. Tirantes regulables.',
    comp: '88% poliamida, 12% elastano. Lavar a mano.' },

  { id: 'jersey-cuello-vuelto', top: true, cat: 'hombre', type: 'Punto', ref: '3617703159910', name: 'Jersey de cuello vuelto', color: 'Marrón vigoré', swatch: '#6a5246', price: 19.99, sizes: ['S', 'M', 'L', 'XL', 'XXL'], isNew: true,
    imgs: ['p-3617703159910-1', 'p-3617703159910-2', 'p-3617703159910-3', 'p-3617703159910-4', 'p-3617703159910-5'],
    desc: 'Jersey de cuello vuelto en punto fino jaspeado. Corte regular.',
    comp: '50% algodón, 50% acrílico. Lavar a máquina a 30 °C.' },
  { id: 'chaqueta-acolchada-marino', cat: 'hombre', type: 'Abrigos', ref: '3617703123270', name: 'Chaqueta acolchada con capucha', color: 'Azul marino', swatch: '#1e2638', price: 39.99, oldPrice: 49.99, sizes: ADULT, isNew: true,
    imgs: ['p-3617703123270-1', 'p-3617703123270-2', 'p-3617703123270-3', 'p-3617703123270-4', 'p-3617703123270-5'],
    desc: 'Chaqueta acolchada de tacto mate con capucha fija, cierre de cremallera y bolsillos laterales.',
    comp: 'Exterior 100% poliéster. Relleno 100% poliéster reciclado. Lavar a máquina a 30 °C.' },
  { id: 'jersey-cuello-vuelto-burdeos', cat: 'hombre', type: 'Punto', ref: '3617703159736', name: 'Jersey de cuello vuelto', color: 'Burdeos', swatch: '#5e1a26', price: 19.99, sizes: ADULT, isNew: true,
    imgs: ['p-3617703159736-1', 'p-3617703159736-2', 'p-3617703159736-3', 'p-3617703159736-4', 'p-3617703159736-5'],
    desc: 'Jersey de cuello vuelto en punto fino. Corte regular.',
    comp: '50% algodón, 50% acrílico. Lavar a máquina a 30 °C.' },
  { id: 'sudadera-college', cat: 'hombre', type: 'Sudaderas', ref: '3617703161760', name: 'Sudadera college con parches', color: 'Azul marino', swatch: '#1b2233', price: 17.99, sizes: ADULT, isNew: true,
    imgs: ['p-3617703161760-1', 'p-3617703161760-2', 'p-3617703161760-3', 'p-3617703161760-4', 'p-3617703161760-5'],
    desc: 'Sudadera de cuello redondo con parches bordados de inspiración universitaria. Interior perchado.',
    comp: '60% algodón, 40% poliéster. Lavar a máquina a 30 °C.' },
  { id: 'camiseta-bananas', cat: 'hombre', type: 'Camisetas', ref: '3617702969732', name: 'Camiseta Bananas', color: 'Azul lavado', swatch: '#7ea3d4', price: 9.99, sizes: ADULT, isNew: true,
    imgs: ['p-3617702969732-2', 'p-3617702969732-1', 'p-3617702969732-3', 'p-3617702969732-4', 'p-3617702969732-5'],
    desc: 'Camiseta de algodón con efecto lavado, pequeño logo en el pecho y estampado grande en la espalda.',
    comp: '100% algodón. Lavar a máquina a 30 °C.' },
  { id: 'sudadera-capucha-negra', cat: 'hombre', type: 'Sudaderas', ref: '3617702908007', name: 'Sudadera con capucha', color: 'Negro', swatch: '#1d1d1d', price: 14.99, sizes: ADULT, isNew: true,
    imgs: ['p-3617702908007-1', 'p-3617702908007-2', 'p-3617702908007-3', 'p-3617702908007-4', 'p-3617702908007-5'],
    desc: 'Sudadera básica con capucha ajustable y bolsillo canguro. Interior perchado.',
    comp: '60% algodón, 40% poliéster. Lavar a máquina a 30 °C.' },
  { id: 'chaqueta-acolchada-negra', cat: 'hombre', type: 'Abrigos', ref: '3617703123331', name: 'Chaqueta acolchada con capucha', color: 'Negro', swatch: '#1d1d1d', price: 49.99, sizes: ADULT, isNew: true,
    imgs: ['p-3617703123331-1', 'p-3617703123331-2', 'p-3617703123331-3', 'p-3617703123331-4', 'p-3617703123331-5'],
    desc: 'Chaqueta acolchada de tacto mate con capucha fija, cierre de cremallera y bolsillos laterales.',
    comp: 'Exterior 100% poliéster. Relleno 100% poliéster reciclado. Lavar a máquina a 30 °C.' },
  { id: 'sudadera-estampada', cat: 'hombre', type: 'Sudaderas', ref: '3543117153650', name: 'Sudadera con capucha estampada', color: 'Kaki', swatch: '#55573c', price: 24.99, sizes: ADULT, isNew: true,
    imgs: ['p-3543117153650-1', 'p-3543117153650-2', 'p-3543117153650-3', 'p-3543117153650-4', 'p-3543117153650-5'],
    desc: 'Sudadera con capucha, estampado gráfico en el pecho y bolsillo canguro.',
    comp: '65% algodón, 35% poliéster. Lavar a máquina a 30 °C.' },
  { id: 'camiseta-tecnica', cat: 'hombre', type: 'Camisetas', ref: '3616475050623', name: 'Camiseta técnica', color: 'Gris acero', swatch: '#5d6673', price: 8.99, sizes: ADULT, isNew: true,
    imgs: ['p-3616475050623-1', 'p-3616475050623-2', 'p-3616475050623-3', 'p-3616475050623-4', 'p-3616475050623-5'],
    desc: 'Camiseta deportiva de secado rápido con detalles reflectantes en mangas y espalda.',
    comp: '100% poliéster. Lavar a máquina a 30 °C.' },

  { id: 'jersey-chenilla', top: true, cat: 'infantil', type: 'Punto', group: 'Niña', ref: '3617703088999', name: 'Jersey de chenilla', color: 'Lavanda', swatch: '#b7b8d8', price: 12.99, sizes: KIDS, isNew: true,
    imgs: ['p-3617703088999-1', 'p-3617703088999-2', 'p-3617703088999-3', 'p-3617703088999-4', 'p-3617703088999-5'],
    desc: 'Jersey de chenilla con tacto muy suave, cuello redondo y corte corto.',
    comp: '100% poliéster. Lavar a máquina a 30 °C.' },
  { id: 'blusa-volante', cat: 'infantil', type: 'Camisas', group: 'Niña', ref: '3617703339350', name: 'Blusa con cuello volante', color: 'Blanco roto', swatch: '#f1ede4', price: 11.99, sizes: KIDS, isNew: false,
    imgs: ['p-3617703339350-1', 'p-3617703339350-2', 'p-3617703339350-3', 'p-3617703339350-4', 'p-3617703339350-5'],
    desc: 'Blusa fluida con cuello volante, pliegues en el delantero y botones.',
    comp: '100% viscosa. Lavar a máquina a 30 °C.' },
  { id: 'pijama-snoopy', cat: 'infantil', type: 'Pijamas', group: 'Niña', ref: '3553561462390', name: 'Pijama largo Snoopy', color: 'Crudo', swatch: '#efece4', price: 14.99, oldPrice: 17.99, sizes: KIDS, isNew: false,
    imgs: ['p-3553561462390-1', 'p-3553561462390-2', 'p-3553561462390-3', 'p-3553561462390-4', 'p-3553561462390-5'],
    desc: 'Pijama de dos piezas: camiseta de manga larga estampada y pantalón de cuadros vichy.',
    comp: '100% algodón. Lavar a máquina a 40 °C.' },
  { id: 'guantes-esqui', cat: 'infantil', type: 'Complementos', group: 'Niña', ref: '3617703143131', name: 'Guantes de esquí impermeables', color: 'Lila', swatch: '#c9b5e6', price: 7.99, sizes: ['4-6A', '8-10A', '12-14A'], isNew: true,
    imgs: ['p-3617703143131-1', 'p-3617703143131-2', 'p-3617703143131-3'],
    desc: 'Guantes acolchados e impermeables, con puño ajustable y palma reforzada.',
    comp: '100% poliéster. Lavar a mano.' },
  { id: 'bufanda-cuadros', cat: 'infantil', type: 'Complementos', group: 'Niña', ref: '3617703090091', name: 'Bufanda de cuadros con flecos', color: 'Granate', swatch: '#8f2c3e', price: 6.99, sizes: ['Talla única'], isNew: false,
    imgs: ['p-3617703090091-1', 'p-3617703090091-2', 'p-3617703090091-3'],
    desc: 'Bufanda de cuadros con tacto peludo y flecos en los extremos.',
    comp: '100% acrílico. Lavar a mano.' },

  { id: 'set-vestido-flores', cat: 'bebe', type: 'Conjuntos', ref: 'B26-0201', name: 'Vestido de flores y chaqueta de punto', color: 'Crudo y mostaza', swatch: '#d9a441', price: 19.99, sizes: BABY, isNew: true,
    imgs: ['look-bebe-02-1', 'look-bebe-02-2'],
    desc: 'Conjunto de vestido estampado de flores y chaqueta de punto con botones.',
    comp: 'Vestido 100% algodón. Chaqueta 100% acrílico.' },
  { id: 'set-peto-cuadros', cat: 'bebe', type: 'Conjuntos', ref: 'B26-1502', name: 'Peto de pana y camisa de cuadros', color: 'Marrón', swatch: '#7a5a45', price: 17.99, sizes: BABY, isNew: false,
    imgs: ['look-bebe-15-1', 'look-bebe-15-2'],
    desc: 'Peto de pana con bolsillo delantero y camisa de cuadros de franela.',
    comp: '100% algodón.' },
  { id: 'chaqueta-acolchada-bebe', cat: 'bebe', type: 'Abrigos', ref: 'B26-1603', name: 'Chaqueta acolchada con capucha', color: 'Rosa', swatch: '#efc8d0', price: 19.99, sizes: BABY, isNew: true,
    imgs: ['look-bebe-16-2', 'look-bebe-16-1'],
    desc: 'Chaqueta acolchada ligera con capucha y cierre de cremallera.',
    comp: 'Exterior 100% poliéster. Relleno 100% poliéster.' },
  { id: 'set-tricot', top: true, cat: 'bebe', type: 'Conjuntos', ref: 'B26-1704', name: 'Conjunto de punto tricot', color: 'Crudo', swatch: '#efe8dc', price: 16.99, sizes: BABY.slice(0, 4), isNew: true,
    imgs: ['look-bebe-17-1', 'look-bebe-17-2'],
    desc: 'Pelele y chaqueta de punto tricot con cuello bordado. Incluye patucos.',
    comp: '100% algodón.' },
  { id: 'chaqueta-pelo-vichy', cat: 'bebe', type: 'Abrigos', ref: 'B26-1905', name: 'Chaqueta de pelo y vestido vichy', color: 'Rosa', swatch: '#e7a0b8', price: 21.99, sizes: BABY, isNew: false,
    imgs: ['look-bebe-19-1', 'look-bebe-19-2'],
    desc: 'Chaqueta de pelo con capucha y vestido de cuadros vichy.',
    comp: 'Chaqueta 100% poliéster. Vestido 100% algodón.' },
  { id: 'set-peto-jersey', cat: 'bebe', type: 'Conjuntos', ref: 'B26-2006', name: 'Peto de pana y jersey de rayas', color: 'Multicolor', swatch: '#9c3a32', price: 17.99, sizes: BABY, isNew: true,
    imgs: ['look-bebe-20-1', 'look-bebe-20-2'],
    desc: 'Peto de pana con tirantes y jersey de rayas en punto suave.',
    comp: 'Peto 100% algodón. Jersey 70% algodón, 30% poliéster.' }
];

TEX.campaigns = [
  { id: 'fiesta', name: 'Momentos que brillan', kicker: 'Mujer · Fiesta 26', line: 'Tejidos con brillo para las cenas, las fiestas y todo lo que merece celebrarse.',
    banner: 'fiesta-banner',
    hero: ['look-mujer-20-2', 'p-718115-1'],
    gallery: ['look-mujer-20-1'],
    products: ['camisa-brillo', 'pantalon-brillo'],
    looks: ['mujer-20'],
    /* Moodboard: parte de concepto (IA) bajo la cabecera, antes de la compra */
    mood: { label: 'Moodboard', title: 'Brillo dorado, azul noche',
      text: 'Hilo metalizado, luz cálida y sombras largas. Una idea de fiesta tranquila, para celebrar sin hacer ruido.',
      imgs: ['brillo-retrato', 'brillo-cuadrado', 'brillo-wide'] } },
  { id: 'navidad', name: 'Tienda de Navidad', kicker: 'Navidad 26 · Toda la familia', line: 'Jerséis, pijamas y todo lo que hace falta para celebrarla juntos.',
    banner: 'nav-banner-v2', bannerMobile: 'look-navidad-40-1',
    hero: ['look-navidad-40-1', 'look-navidad-55-1'],
    gallery: ['nav-duende', 'nav-mickey'],
    products: ['jersey-navidad-jacquard', 'jersey-galleta', 'jersey-galleta-infantil', 'pijama-hello-duende'],
    looks: ['navidad-36', 'navidad-40', 'navidad-55'] },
  { id: 'abrigo', name: 'Abrigo', kicker: 'Mujer · Otoño-Invierno 26', line: 'Capas que se quedan todo el invierno.',
    hero: ['look-mujer-20-1', 'look-mujer-21-1'],
    gallery: ['look-mujer-21-2', 'look-mujer-23-2', 'look-mujer-24-1', 'look-mujer-20-2'],
    products: ['abrigo-acolchado', 'jersey-punto-gris', 'cinturon-serraje', 'sujetador-encaje'] },
  /* Campaña de un solo look: cabecera (IA) y las prendas para comprarlo */
  { id: 'coffee-break', name: 'Coffee Break', kicker: 'Mujer · Otoño-Invierno 26', line: 'Un abrigo marrón, un café para llevar y el resto del día por delante.',
    banner: 'coffee-calle', bannerPos: '50% 30%',
    hero: ['coffee-calle', 'p-3617703230664-1'],
    gallery: [],
    products: ['abrigo-pano-marron', 'jersey-punto-gris', 'falda-ante-camel', 'panuelo-punto-marron', 'gorro-canale-crudo'] },
  { id: 'capas', name: 'Capas sobre capas', kicker: 'Infantil · Otoño-Invierno 26', line: 'Para el frío de verdad y el recreo.',
    hero: ['look-nina-13-2', 'look-nino-11-2'],
    gallery: ['look-nina-15-2', 'look-nino-07-1', 'look-nina-12-2', 'look-nino-08-2'],
    products: ['guantes-esqui', 'bufanda-cuadros', 'jersey-chenilla', 'blusa-volante'] },
  { id: 'cuadros', name: 'Cuadros en familia', kicker: 'Toda la familia', line: 'Una misma idea, en cada talla.',
    hero: ['look-familia-30-1', 'look-familia-30-2'],
    gallery: ['look-nino-07-2', 'look-bebe-15-1'],
    products: ['jersey-cuello-vuelto', 'set-peto-cuadros', 'pijama-snoopy', 'bufanda-cuadros'] },
  { id: 'primeros-frios', name: 'Primeros fríos', kicker: 'Bebé · Otoño-Invierno 26', line: 'Lo más suave, para los más pequeños.',
    hero: ['look-bebe-19-1', 'look-bebe-17-1'],
    gallery: ['look-bebe-03-1', 'look-bebe-18-1', 'look-bebe-04-1', 'look-bebe-02-2'],
    products: ['set-vestido-flores', 'chaqueta-acolchada-bebe', 'set-tricot', 'chaqueta-pelo-vichy', 'set-peto-cuadros', 'set-peto-jersey'] }
];
/* hidden: true → fuera de Campañas y de «Más campañas»; solo se ve con su URL directa */
TEX.campaigns = TEX.campaigns.filter(c => !c.hidden || new URLSearchParams(location.search).get('c') === c.id);

/* Looks: [id, grupo, categoría, prendas (opcional), temporada (opcional)] */
const NAV = ['jersey-navidad-jacquard', 'jersey-galleta', 'jersey-galleta-infantil', 'pijama-hello-duende'];
const REB = 'Rebajas OI 26';
TEX.looks = [
  ['navidad-36', 'Navidad', 'hombre', NAV, 'Navidad 26'], ['navidad-40', 'Navidad', 'hombre', NAV, 'Navidad 26'], ['navidad-55', 'Navidad', 'hombre', NAV, 'Navidad 26'],
  /* Rebajas OI 26: looks nuevos con prendas parecidas de la colección */
  ['mujer-25', 'Mujer', 'mujer', ['abrigo-acolchado', 'jersey-punto-gris', 'cinturon-serraje'], REB],
  ['hombre-01', 'Hombre', 'hombre', ['chaqueta-acolchada-marino', 'jersey-cuello-vuelto', 'sudadera-college'], REB],
  ['mujer-26', 'Mujer', 'mujer', ['abrigo-acolchado', 'jersey-pico', 'vestido-vaquero'], REB],
  ['hombre-02', 'Hombre', 'hombre', ['chaqueta-acolchada-negra', 'sudadera-capucha-negra', 'camiseta-tecnica'], REB],
  ['mujer-27', 'Mujer', 'mujer', ['jersey-punto-gris', 'jersey-pico', 'camiseta-canale'], REB],
  ['nina-17', 'Niña', 'infantil', null, REB],
  ['mujer-20', 'Mujer', 'mujer', ['camisa-brillo', 'pantalon-brillo'], 'Fiesta 26'], ['mujer-21', 'Mujer', 'mujer'], ['mujer-24', 'Mujer', 'mujer'], ['mujer-23', 'Mujer', 'mujer'], ['mujer-22', 'Mujer', 'mujer'],
  ['familia-30', 'Familia', 'hombre'],
  ['nina-13', 'Niña', 'infantil'], ['nino-11', 'Niño', 'infantil'], ['nina-15', 'Niña', 'infantil'], ['nino-05', 'Niño', 'infantil'],
  ['nina-12', 'Niña', 'infantil'], ['nino-07', 'Niño', 'infantil'], ['nina-01', 'Niña', 'infantil'], ['nino-08', 'Niño', 'infantil'],
  ['nina-07', 'Niña', 'infantil'], ['nina-02', 'Niña', 'infantil'], ['nina-08', 'Niña', 'infantil'],
  ['bebe-19', 'Bebé', 'bebe'], ['bebe-16', 'Bebé', 'bebe'], ['bebe-17', 'Bebé', 'bebe'], ['bebe-02', 'Bebé', 'bebe'], ['bebe-15', 'Bebé', 'bebe'],
  ['bebe-03', 'Bebé', 'bebe'], ['bebe-18', 'Bebé', 'bebe'], ['bebe-20', 'Bebé', 'bebe'], ['bebe-04', 'Bebé', 'bebe']
].map(([id, group, cat, products, season]) => ({ id, group, cat, products, season: season || 'Otoño-Invierno 26', tag: season === REB ? '2027' : '', imgs: ['look-' + id + '-1', 'look-' + id + '-2'], num: id.split('-')[1] }));

/* Guía del concepto (Campañas): capa explicativa que se activa y desactiva
   con un interruptor. Cada paso: título, texto e imagen. */
TEX.guide = {
  eyebrow: 'Carrefour Unlimited · Concepto 2027',
  steps: [
    { title: 'Fotografía de temporada', img: 'look-mujer-21-1',
      text: 'Las campañas parten de la fotografía real de la colección de este año: prendas, modelos y looks tal y como se producen hoy.' },
    { title: 'Nuevas ideas con IA', img: 'fiesta-banner', wide: true,
      text: 'Sobre esa base exploramos propuestas nuevas con inteligencia artificial: bodegones como el jersey de la Tienda de Navidad o modelos llevadas a otros escenarios, como en «Momentos que brillan».' },
    { title: 'Siempre identificadas', img: 'nav-banner-v2', wide: true, tag: true,
      text: 'Cada imagen con elementos generados por IA lleva esta etiqueta. Lo real y lo nuevo conviven, y se distinguen a simple vista.' },
    { title: 'Nueva temporada', img: 'look-mujer-25-1', tag: '2027', pos: 'center 2%',
      text: 'Las fotos con la etiqueta 2027 ya son de la nueva temporada: looks recién producidos que muestran hacia dónde evoluciona la colección.' }
  ]
};
