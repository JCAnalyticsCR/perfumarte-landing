// Datos de la landing de Perfumarte CR. Fuente: brief de contenido del 13 dic 2026.
// precio: '' significa "Consultar precio". foco: punto del flyer donde está la botella (object-position).
window.PERFUMARTE_DATA = {
  whatsapp: '72138486',
  productos: [
    { nombre: 'Luna Rossa Ocean Le Parfum', marca: 'Prada', precio: '₡70.000', etiqueta: 'Oferta especial', img: 'img/p03.jpg', foco: '50% 45%', copy: 'Pocas unidades disponibles. Si lo quieres, no lo pienses mucho.' },
    { nombre: 'WADI', marca: 'Maison Asrar', precio: '₡29.900', etiqueta: 'Nuevo', img: 'img/p04.jpg', foco: '52% 50%', copy: 'Frescura tropical con piña, coco y lavanda. Inspirado en Jean Paul Gaultier Le Beau Paradise Garden.' },
    { nombre: 'Colección Khamrah', marca: 'Lattafa', precio: '₡21.500', etiqueta: '', img: 'img/p25.jpg', foco: '65% 45%', copy: 'Qahwa: toque de café con canela, praliné y vainilla; la más vendida de la colección.' },
    { nombre: 'Club de Nuit Iconic', marca: 'Armaf', precio: '', etiqueta: '', img: 'img/p11.jpg', foco: '62% 50%', copy: 'Inspirado en Bleu de Chanel. Frescura, sofisticación y un toque amaderado.' },
    { nombre: 'Eter Arabian Sky', marca: 'Armaf', precio: '', etiqueta: 'Nuevo regreso', img: 'img/p07.jpg', foco: '45% 42%', copy: 'Amaderada aromática: cítricos, lavanda y caramelo, con fondo de ámbar, cedro, cuero y almizcle.' },
    { nombre: 'Eclaire Pistache', marca: 'Lattafa', precio: '', etiqueta: '', img: 'img/p09.jpg', foco: '48% 50%', copy: 'Gourmand de pistacho, chocolate y vainilla. Dulce tentación en frasco.' },
    { nombre: 'Línea Odyssey', marca: 'Armaf', precio: '₡19.000 a ₡26.000', etiqueta: '', img: 'img/p08.jpg', foco: '50% 65%', copy: 'Notas tropicales y acuáticas. Elige tu vibe: fiesta, fruta o playa.' },
    { nombre: 'Rome La Bomba', marca: 'Mast Perfume', precio: '₡22.500', etiqueta: '', img: 'img/p21.jpg', foco: '62% 55%', copy: 'Botella con textura y color vibrante; aroma dulce como un caramelo.' },
    { nombre: 'Yara', marca: 'Lattafa', precio: '₡18.000 a ₡21.000', etiqueta: '', img: 'img/p32.jpg', foco: '45% 50%', copy: 'Tres versiones: Yara, Yara Candy y Yara Tous.' },
    { nombre: 'Jean Lowe Summer Vibes', marca: 'Maison Alhambra', precio: '', etiqueta: '', img: 'img/p16.jpg', foco: '52% 55%', copy: 'Unisex fresco con cítricos, jengibre y notas verdes. Alternativa a Sun Song de Louis Vuitton.' }
  ],
  // Índices de `productos` que aparecen en los arcos del hero, en orden.
  hero: [0, 1, 4, 5, 3, 9],
  khamrah: [
    { nombre: 'EDP', precio: '₡21.500', sello: '', img: 'img/p23.jpg', texto: 'Para quienes disfrutan de fragancias dulces, especiadas y elegantes. La canela y la nuez moscada se funden con el praliné y la vainilla en un aroma cálido y sofisticado.' },
    { nombre: 'Qahwa', precio: '', sello: 'La más vendida', img: 'img/p26.jpg', texto: 'Para amantes del café y de los aromas dulces, y cálidos. Su marcado toque de café se mezcla con canela, praliné y vainilla, creando una esencia adictiva que la ha convertido en la favorita y la más vendida de la colección.' },
    { nombre: 'Waha', precio: '', sello: '', img: 'img/p22.jpg', texto: 'Para quienes buscan una Khamrah diferente, menos dulce y con un carácter más sofisticado. El enebro y el pepino aportan un matiz verde y peculiar, mientras el iris y la vainilla crean un fondo cremoso.' },
    { nombre: 'Dukhan', precio: '', sello: '', img: 'img/p24.jpg', texto: 'Para quienes buscan una fragancia intensa, oscura y con mucha personalidad. El pimiento y el tabaco aportan fuerza, mientras el praliné y el haba tonka dejan un fondo cálido y envolvente.' }
  ],
  dupes: [
    { nombre: 'WADI', inspirado: 'Jean Paul Gaultier Le Beau Paradise Garden', img: 'img/p04.jpg' },
    { nombre: 'Jean Lowe Summer Vibes', inspirado: 'Sun Song de Louis Vuitton', img: 'img/p16.jpg' },
    { nombre: 'Rayhaan Azul', inspirado: 'Dior Homme Cologne', img: 'img/p17.jpg' },
    { nombre: 'Club de Nuit Iconic', inspirado: 'Bleu de Chanel', img: 'img/p11.jpg' },
    { nombre: 'Nexus', inspirado: 'Acqua di Giò Profumo', img: 'img/p10.jpg' },
    { nombre: 'Codice Profumo EDP', inspirado: 'Armani Code Profumo', img: 'img/p13.jpg' },
    { nombre: 'Iconic Nuit Ceralean', inspirado: 'YSL La Nuit de L\'Homme Bleu Électrique', img: 'img/p13.jpg' }
  ],
  // Catálogo "Para ella": nombre y precio en colones (flyers de marzo a octubre de 2026; confirmar con el cliente).
  catalogoElla: 'Lattafa Yara|21000;Lattafa Yara Candy|19000;Lattafa Yara Tous|18000;Zakat Z38|20000;Zakat Z39|19000;Zakat Z25|21000;Lattafa Mayar|20500;Lattafa Musaman White|27500;Paris Corner Marshmallow Blush|25000;Amaran Gelato Mango Tango|19000;Paris Corner Khair Fusion|19000;Mugler Angel|44000;Perry Ellis 360 Coral|19000;Lacoste L.12.12 Rose Sparkling|31000;Moschino Funny!|21000;Moschino I Love Love|19500;Moschino Toy 2 Bubble Gum|26500;Lancôme Miracle|44000;Lancôme La Vie Est Belle|65000;Lancôme Idôle|69000;Curve Connect|11000;Curve Woman|17000;Curve Chill|11000;Halloween Blue Drop|19000;Halloween Kiss|19000;Halloween|19000;Dolce & Gabbana Devotion|45000;Dolce & Gabbana Light Blue|35000;Dolce & Gabbana L\'Impératrice|29000;Giorgio Armani Acqua di Gioia|49000;DKNY Be Delicious Fresh Blossom|32000;DKNY Be Delicious|32500;Jean Paul Gaultier Divine Le Parfum|65000;Jean Paul Gaultier La Belle Garden Paradise|54000;Jean Paul Gaultier Scandal Woman|54000;Guess Girl|20000;Guess Woman|17500;Guess Seductive|27000;Issey Miyake L\'Eau d\'Issey|28500;Hugo Boss Boss Femme|22500;Davidoff Cool Water Woman|18000;Rasasi Hawas for Her|31000;Rasasi Hawas Diva|29500;Rasasi Hawas Pink|27000;Versace Dylan Purple|33500;Versace Dylan Pink|41000;Versace Dylan Blue (pour femme)|36000;Chanel Chance Eau Tendre|98000;Dior J\'adore|71000;Chanel Coco Mademoiselle|104000;Carolina Herrera 212 Sexy|48000;Carolina Herrera La Bomba|72000;Carolina Herrera Good Girl|62000;Calvin Klein CK One|18000;Calvin Klein CK One Shock for Her|22000;Calvin Klein CK IN2U|18500;Tommy Hilfiger Tommy Girl|20500;Tommy Hilfiger Tommy Now Girl|22500;Burberry Her New Parfum|65000;Burberry Goddess EDP|52000;Burberry Her EDP|56000;Armaf Bon Bon|31500;Armaf Yum Yum|28000;Armaf Island Bliss|28000;Armaf Odyssey Pink Pop|25000;Armaf Odyssey Candee|19000;Armaf Odyssey Marshmallow|26000;Armaf Club de Nuit Maleka|23000;Armaf Club de Nuit Woman|18000;Armaf Club de Nuit Imperiale|26000;Ariana Grande Cloud EDP 100 ml|35000;Ariana Grande Moonlight EDP 100 ml|26000;Ariana Grande Thank U, Next EDP 100 ml|28500'
    .split(';').map(function (s) { var a = s.split('|'); return { nombre: a[0], precio: +a[1] }; }),
  // Catálogo "Para él" y "Unisex": sacado de las publicaciones de Facebook (abr–oct 2026). precio 0 = "Consultar precio".
  // La clasificación por género sale del texto de cada publicación o de cómo la marca lo vende; confirmar con el cliente.
  catalogoEl: 'Prada Luna Rossa Ocean Le Parfum|70000;Armaf Club de Nuit Iconic|0;Armaf Club de Nuit Urban Man Elixir|0;Armaf Club de Nuit Précieux I|0;Armaf Club de Nuit Intense Man|0;Armaf Eter Arabian Sky|0;Nexus (inspirado en Acqua di Giò Profumo)|0;Codice Profumo EDP|0;Iconic Nuit Ceralean|0;Rayhaan Azul|0;Versace Eros Set (EDT + shower gel)|0;Calvin Klein CK One Shock for Him|0;Maktoub Greatness|0'
    .split(';').map(function (s) { var a = s.split('|'); return { nombre: a[0], precio: +a[1] }; }),
  catalogoUnisex: 'Maison Asrar WADI|29900;Lattafa Khamrah|21500;Mast Perfume Rome La Bomba|22500;Mast Perfume Rome Lucky|21000;Mast Perfume Rome Fantasmagory|0;Mast Perfume Rome Melancholia|0;Maison Alhambra Jean Lowe Summer Vibes|0;Lattafa Eclaire Pistache|0;Rayhaan Pacific Aloha|0;Khadlaj Island Dreams|0;Khadlaj Island Extrait|0;Armaf Bling|0'
    .split(';').map(function (s) { var a = s.split('|'); return { nombre: a[0], precio: +a[1] }; }),
  rangos: [['Todos', 0, 1e9], ['Hasta ₡20.000', 0, 20000], ['₡20.000 a ₡35.000', 20001, 35000], ['₡35.000 a ₡60.000', 35001, 60000], ['Más de ₡60.000', 60001, 1e9]]
};
