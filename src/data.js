// Brand assets & content sourced from caudilla.com and @caudilla.bo
const CDN = 'https://caudilla.com/wp-content/uploads';
const U = (id, w = 2000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=78`;

export const IMG = {
  logo: `${CDN}/2025/11/caudilla-logo-blanco-scaled.png`,
  inicio3: `${CDN}/2025/12/img-inicio-3.jpg`,
  inicio2: `${CDN}/2025/12/img-inicio-2.jpg`,
  carnes: `${CDN}/2025/12/carnes-a-la-parrilla-img-1.jpg`,
  comfort1: `${CDN}/2025/12/comfort-food-img-1.jpg`,
  comfort2: `${CDN}/2025/12/comfort-food-img-2.jpg`,
  ensaladas: `${CDN}/2025/12/ensaladas-img-1.jpg`,
  carta2: `${CDN}/2025/12/carta-img-2.jpg`,
  carta1: `${CDN}/2025/12/2D4D5EC3-7D10-4D0A-B229-6109E0FCC976.jpg`,
  sala: `${CDN}/2025/12/IMG_8086-scaled.jpg`,
  // Atmosphere (Unsplash, free licence)
  fire: U('photo-1558030089-02acba3c214e', 2400),
  flames: U('photo-1759382904778-6994716b1aa1'),
  embers: U('photo-1769623895509-01e82afb4d88', 1400),
  wine: U('photo-1553361371-9b22f78e8b1d', 1400),
  glasses: U('photo-1662712043044-a3a77bea58f8', 1400),
  steakFire: U('photo-1588182657969-777d766e31ab', 1600),
};

// Fallback if a brand image is ever unavailable
export const FALLBACK = U('photo-1558030089-02acba3c214e', 1600);

export const CUTS = [
  { name: 'Ojo de Bife', en: 'Ribeye', price: 238, img: IMG.carnes,
    es: 'El corte del parrillero. Marmoleo generoso, costra profunda, centro jugoso.',
    enD: "The grill master's cut. Generous marbling, deep crust, juicy heart." },
  { name: 'Bife de Chorizo', en: 'Sirloin Strip', price: 238, img: IMG.steakFire,
    es: 'Firme, intenso y honesto. Sellado a fuego vivo sobre quebracho.',
    enD: 'Firm, intense and honest. Seared over live fire.' },
  { name: 'Colita de Cuadril', en: 'Tri-Tip', price: 244, img: IMG.flames,
    es: 'Tierno y de sabor limpio, cortado a mano y servido en su punto.',
    enD: 'Tender, clean flavour, hand-cut and served at its point.' },
  { name: 'Asado de Tira', en: 'Short Rib', price: 238, img: IMG.inicio2,
    es: 'El clásico de la sobremesa. Hueso, grasa y paciencia.',
    enD: 'The table classic. Bone, fat and patience.' },
  { name: 'Baby Beef', en: 'Baby Beef', price: 292, img: IMG.inicio3,
    es: 'Nuestro corte insignia, para quienes no negocian el sabor.',
    enD: 'Our signature cut, for those who never compromise on flavour.' },
  { name: 'Tablita Caudilla', en: 'The Caudilla Board', price: 256, img: IMG.embers,
    es: 'Corte del día y asado de tira. Lo bueno siempre se comparte.',
    enD: "Cut of the day and short rib. Good things are meant to be shared." },
];

export const MENU = [
  { id: 'compartir', es: 'Para Compartir', en: 'To Share', items: [
    ['Empanada Criolla', 6, 'Carne cortada a cuchillo'],
    ['Chorizo', 22], ['Morcilla', 16], ['Palta a la parrilla', 44],
    ['Mollejas a la parrilla', 64, 'Seleccionadas, con chimichurri'],
    ['Mollejas Teriyaki', 70, 'Caramelizadas con salsa teriyaki y ají gusanito (picante)'],
    ['Riñones a la Parrilla', 48, 'Con chimichurri'],
    ['Chinchulines a la Parrilla', 52, 'Con chimichurri'],
    ['Queso Provolone', 62, 'Al tomate, al orégano o al pesto'],
    ['Carpaccio Caudilla', 86, 'Churrasco de filet, higo, piñones, rúcula, parmesano & vinagreta de higo'],
    ['Tartar de Filet', 88, 'Con tostaditas'],
    ['Tuétano a la Parrilla', 54, 'Con chimichurri de la casa y pan tostado'],
    ['Taquito de Bone Marrow', 92, 'Gaoneras de ribeye, tuétano a la parrilla y salsa de aguacate'],
    ['KFC', 58, 'Korean Fried Chicken (picante)'],
    ['Sando Caudilla', 94, 'Katsu sando con churrasco de filet y salsa tonkatsu'],
    ['Croque Sando', 86, 'Churrasco de filet, provolone, salsa Caudilla y caviar de mostaza'],
    ['Taquitos de Ribeye', 78, 'Ribeye, cebolla encurtida y salsa chipotle (picante)'],
    ['Taquitos de Portobello', 74, 'Portobello, cebolla encurtida y salsa chipotle (picante)'],
    ['Taquitos Adobados', 74, 'Picaña, pico de gallo de piña asada'],
    ['Matambrito de Cerdo', 62, 'A la parrilla con chimichurri'],
  ]},
  { id: 'carnes', es: 'Carnes a la Parrilla', en: 'From the Grill', items: [
    ['Baby Beef', 292], ['Tablita Caudilla', 256, 'Corte del día & asado de tira'],
    ['Colita de Cuadril', 244], ['Ojo de Bife', 238], ['Bife de Chorizo', 238],
    ['Asado de Tira', 238], ['Baby Picaña', 208, 'Ocasionalmente'], ['Punta de S', 192],
    ['Ojo de Bife Brangus', 184], ['Bife de Chorizo Brangus', 184],
    ['Churrasco de Filet', 184], ['Entraña', 172, 'Ocasionalmente'],
  ]},
  { id: 'comfort', es: 'Comfort Food', en: 'Comfort Food', items: [
    ['Steak & Fries', 188, 'Salsa Caudilla · a la Stroganoff · Chorrellana con huevo frito · a las 3 pimientas'],
    ['Hamburguesa Caudilla', 86, '220g de baby picaña, provolone, cebolla caramelizada & tocino'],
    ['Hamburguesa Clásica', 86, '220g de baby picaña, mozzarella, lechuga, tomate, cebolla & tocino'],
    ['Milanesa alla Vodka · Ternera', 162, 'Queso, salsa alla vodka cremosa (picante)'],
    ['Milanesa alla Vodka · Pollo', 152, 'Queso, salsa alla vodka cremosa (picante)'],
    ['Milanesa a la Stroganoff · Ternera', 148, 'Queso, salsa de la casa, champiñones y cebolla caramelizada'],
    ['Milanesa a la Stroganoff · Pollo', 138],
    ['Milanesa a la Napolitana · Ternera', 138, 'Mozzarella, tomate fresco, salsa de la casa y orégano'],
    ['Milanesa a la Napolitana · Berenjena', 136],
    ['Milanesa a la Napolitana · Pollo', 132],
    ['Milanesa de Ternera', 118], ['Milanesa de Pollo', 108],
    ['Medio Pollo', 98, 'Deshuesado a las brasas'],
    ['Filet de Coliflor', 52, 'A la brasa, con zucchini y salsa de albahaca'],
    ['Filet de Salmón al Roquefort', 210], ['Filet de Salmón Teriyaki', 210],
    ['Filet de Salmón', 202], ['Trucha al Limón', 128],
  ]},
  { id: 'ensaladas', es: 'Ensaladas', en: 'Salads', items: [
    ['Ensalada Caudilla', 98, 'Camarones al ajillo, blue cheese, nueces y salsa de la casa'],
    ['Ensalada César con Salmón', 74], ['Ensalada César con Pollo', 64],
    ['Ensalada Palermo', 68, 'Mix de lechugas, pepino, manzana verde y salsa de la casa sobre milanesa de pollo'],
    ['Ensalada Riviera', 64, 'Quinoa, pepino, tomate, ricota, menta, garbanzo tostado y palta'],
    ['Vegetales a la Parrilla', 64, 'Vegetales de temporada'],
    ['Ensalada de Kale', 54, 'Blue cheese, crutones, reducción de aceto balsámico'],
    ['Ensalada de Rúcula', 44, 'Vinagreta de higo, palta y parmesano'],
  ]},
  { id: 'acompanar', es: 'Para Acompañar', en: 'Sides', items: [
    ['Puré de Papa Rústico', 22], ['Papa a la Provenzal', 22], ['Papa Frita', 20],
    ['Yuca Frita', 20], ['Arroz Graneado', 20], ['Ensalada Mixta', 20], ['Arroz con Queso', 14],
  ]},
  { id: 'postres', es: 'Postres', en: 'Desserts', items: [
    ['Torta de Chocolate', 62, 'Para compartir'], ['Cheesecake Vasco', 44],
    ['Crème Brûlée', 42], ['Apple Crumble con Helado', 42],
    ['Flan Arriero con Dulce de Leche', 38], ['Torta Helada', 38],
  ]},
];

export const HOURS = [
  { es: 'Lunes — Miércoles', en: 'Monday — Wednesday', t: ['12:00 — 15:00', '19:00 — 23:00'] },
  { es: 'Jueves — Sábado', en: 'Thursday — Saturday', t: ['12:00 — 23:00'] },
  { es: 'Domingo', en: 'Sunday', t: ['11:30 — 15:30'] },
];

export const LINKS = {
  reserve: 'https://tinyurl.com/Caudillareservations',
  whatsapp: 'https://wa.link/zw635k',
  phone: '+59162244716',
  phoneLabel: '+591 622 44716',
  maps: 'https://maps.app.goo.gl/UiaJUzLPpVpdtLGz7',
  instagram: 'https://www.instagram.com/caudilla.bo/',
  facebook: 'https://www.facebook.com/people/Caudilla/61574455239008/',
  arriero: 'https://www.instagram.com/elarriero.bo/',
};
