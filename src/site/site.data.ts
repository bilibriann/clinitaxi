/**
 * Única fuente de datos del sitio. La usan el cliente (build estático para
 * GitHub Pages) y el servidor Nest (GET /api/site), así no se desincronizan.
 */
export interface NavLink {
  label: string;
  href: string;
}

export interface Region {
  name: string;
  /** Coordenadas reales de la ciudad; si faltan, la región no se dibuja en el mapa. */
  lat?: number;
  lng?: number;
  contactName?: string;
  phone?: string;
  phoneHref?: string;
  address?: string;
}

export interface SiteViewModel {
  title: string;
  description: string;
  nav: NavLink[];
  stats: {
    yearsOfExperience: string;
    regionsCovered: number;
  };
  regions: Region[];
  contact: {
    phone: string;
    /** Teléfono en formato E.164 para enlaces tel: */
    phoneHref: string;
    hours: string;
    address: string;
    email: string;
    website: string;
    mapEmbedSrc: string;
  };
}

export const siteData: SiteViewModel = {
  title: 'CLINITAXI | Taxímetros Certificados en Chile',
  description:
    'CLINITAXI: taxímetros certificados y no adulterables, aprobados por el Ministerio de Transportes de Chile. Más de 25 años de experiencia y cobertura nacional.',
  nav: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Productos', href: '#productos' },
    { label: 'Cobertura', href: '#cobertura' },
    { label: 'Noticias', href: '#noticias' },
    { label: 'Contacto', href: '#contacto' },
  ],
  stats: {
    yearsOfExperience: '25+',
    regionsCovered: 9,
  },
  regions: [
    {
      name: 'La Serena',
      lat: -29.9045,
      lng: -71.2489,
      contactName: 'Miguel González León',
      phone: '+56 9 9180 4575',
      phoneHref: '+56991804575',
    },
    {
      name: 'Valparaíso',
      lat: -33.0472,
      lng: -71.6127,
      contactName: 'Ricardo Peña',
      phone: '+56 9 7495 7618',
      phoneHref: '+56974957618',
      address: 'Chacabuco #2158',
    },
    {
      name: 'Santiago',
      lat: -33.4489,
      lng: -70.6693,
      contactName: 'Casa matriz',
      phone: '+56 9 5064 6818',
      phoneHref: '+56950646818',
      address: 'Vargas Fontecilla 4399, Quinta Normal',
    },
    {
      name: 'Curicó',
      lat: -34.9828,
      lng: -71.2394,
      contactName: 'Adrián Jofre Gamboa',
      phone: '+56 9 5718 4712',
      phoneHref: '+56957184712',
    },
    {
      name: 'Linares',
      lat: -35.8464,
      lng: -71.5931,
      contactName: 'Pedro Guzmán',
      phone: '+56 9 7875 0356',
      phoneHref: '+56978750356',
    },
    {
      name: 'Concepción',
      lat: -36.827,
      lng: -73.0503,
      contactName: 'Natalia Pérez',
      phone: '+56 9 9789 2904',
      phoneHref: '+56997892904',
    },
    {
      name: 'Temuco',
      lat: -38.7359,
      lng: -72.5904,
      contactName: 'Sergio Troncoso',
      phone: '+56 9 7497 3820',
      phoneHref: '+56974973820',
    },
    {
      name: 'Valdivia',
      lat: -39.8142,
      lng: -73.2459,
      contactName: 'Joel Cartes',
      phone: '+56 9 7454 4005',
      phoneHref: '+56974544005',
    },
    {
      name: 'Punta Arenas',
      lat: -53.1638,
      lng: -70.9171,
      contactName: 'Juvenal Vásquez',
      phone: '+56 9 9885 1048',
      phoneHref: '+56998851048',
    },
  ],
  contact: {
    phone: '+569 5064 6818',
    phoneHref: '+56950646818',
    hours: 'Lun a Vie, 9:30 - 16:00 hrs (horario continuado)',
    address: 'Vargas Fontecilla 4399, Quinta Normal, Chile',
    email: 'info@clinitaxi.cl',
    website: 'www.clinitaxi.cl',
    mapEmbedSrc:
      'https://www.google.com/maps?q=Vargas+Fontecilla+4399,+Quinta+Normal,+Chile&output=embed',
  },
};
