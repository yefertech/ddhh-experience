/** Temáticas en el orden de las pancartas suministradas. */
export const donCivico = [
  {
    "id": "bienvenida",
    "order": 1,
    "title": "Conmemoración de los Derechos Humanos",
    "background": "#F4D36E",
    "foreground": "#164638",
    "svg": "assets/don-civico/svg/bienvenida.svg",
    "webp480": "assets/don-civico/webp/bienvenida-480.webp",
    "webp800": "assets/don-civico/webp/bienvenida-800.webp"
  },
  {
    "id": "recreacion-deporte",
    "order": 2,
    "title": "Derecho a la recreación y el deporte",
    "background": "#DCE9B6",
    "foreground": "#345B35",
    "svg": "assets/don-civico/svg/recreacion-deporte.svg",
    "webp480": "assets/don-civico/webp/recreacion-deporte-480.webp",
    "webp800": "assets/don-civico/webp/recreacion-deporte-800.webp"
  },
  {
    "id": "vida-digna",
    "order": 3,
    "title": "Derecho a la vida digna",
    "background": "#F6D6AE",
    "foreground": "#78472A",
    "svg": "assets/don-civico/svg/vida-digna.svg",
    "webp480": "assets/don-civico/webp/vida-digna-480.webp",
    "webp800": "assets/don-civico/webp/vida-digna-800.webp"
  },
  {
    "id": "vejez-digna",
    "order": 4,
    "title": "Derecho a una vejez digna",
    "background": "#E7D9ED",
    "foreground": "#664780",
    "svg": "assets/don-civico/svg/vejez-digna.svg",
    "webp480": "assets/don-civico/webp/vejez-digna-480.webp",
    "webp800": "assets/don-civico/webp/vejez-digna-800.webp"
  },
  {
    "id": "participacion",
    "order": 5,
    "title": "Derecho a la participación",
    "background": "#F9E0A0",
    "foreground": "#72521B",
    "svg": "assets/don-civico/svg/participacion.svg",
    "webp480": "assets/don-civico/webp/participacion-480.webp",
    "webp800": "assets/don-civico/webp/participacion-800.webp"
  },
  {
    "id": "cultura",
    "order": 6,
    "title": "Derecho a la cultura",
    "background": "#E9C6EE",
    "foreground": "#734780",
    "svg": "assets/don-civico/svg/cultura.svg",
    "webp480": "assets/don-civico/webp/cultura-480.webp",
    "webp800": "assets/don-civico/webp/cultura-800.webp"
  },
  {
    "id": "libre-expresion",
    "order": 7,
    "title": "Derecho a la libre expresión",
    "background": "#F5D3AD",
    "foreground": "#87532C",
    "svg": "assets/don-civico/svg/libre-expresion.svg",
    "webp480": "assets/don-civico/webp/libre-expresion-480.webp",
    "webp800": "assets/don-civico/webp/libre-expresion-800.webp"
  },
  {
    "id": "paz",
    "order": 8,
    "title": "Derecho a la paz",
    "background": "#D4E6D6",
    "foreground": "#2E6654",
    "svg": "assets/don-civico/svg/paz.svg",
    "webp480": "assets/don-civico/webp/paz-480.webp",
    "webp800": "assets/don-civico/webp/paz-800.webp"
  },
  {
    "id": "libertad-cultos-religion",
    "order": 9,
    "title": "Derecho a la libertad de cultos y religión",
    "background": "#E7DBF3",
    "foreground": "#644A82",
    "svg": "assets/don-civico/svg/libertad-cultos-religion.svg",
    "webp480": "assets/don-civico/webp/libertad-cultos-religion-480.webp",
    "webp800": "assets/don-civico/webp/libertad-cultos-religion-800.webp"
  },
  {
    "id": "vida",
    "order": 10,
    "title": "Derecho a la vida",
    "background": "#F7C9C0",
    "foreground": "#963D42",
    "svg": "assets/don-civico/svg/vida.svg",
    "webp480": "assets/don-civico/webp/vida-480.webp",
    "webp800": "assets/don-civico/webp/vida-800.webp"
  },
  {
    "id": "seguridad",
    "order": 11,
    "title": "Derecho a la seguridad",
    "background": "#C7E4D0",
    "foreground": "#316B4B",
    "svg": "assets/don-civico/svg/seguridad.svg",
    "webp480": "assets/don-civico/webp/seguridad-480.webp",
    "webp800": "assets/don-civico/webp/seguridad-800.webp"
  },
  {
    "id": "educacion",
    "order": 12,
    "title": "Derecho a la educación",
    "background": "#C9DFF3",
    "foreground": "#305D89",
    "svg": "assets/don-civico/svg/educacion.svg",
    "webp480": "assets/don-civico/webp/educacion-480.webp",
    "webp800": "assets/don-civico/webp/educacion-800.webp"
  }
] as const;
export type DonCivicoId = (typeof donCivico)[number]['id'];
export const getDonCivico = (id: DonCivicoId) => donCivico.find(item => item.id === id)!;
