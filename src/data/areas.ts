import { site } from './site';

export type AreaSlug = 'tatuagem' | 'pintura-e-desenho' | 'artesanato' | 'gastronomia';

export interface Category {
  id: string;
  label: string;
}

/** Visible texts come from the original Carrd portfolio, with spelling fixes only. */
export interface Area {
  slug: AreaSlug;
  name: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  categories: Category[];
  /** Image for link previews (og:image) of the area page. */
  cover: string;
  ctaLabel: string;
  whatsappMessage: string;
  instagram?: string;
}

const ARTS_WHATSAPP_MESSAGE = 'Oi! Vim pelo site e preciso de um orçamento para arte!';

export const areas: Area[] = [
  {
    slug: 'tatuagem',
    name: 'Tatuagens',
    summary: 'Tattoos em blackwork, fineline e estilo experimental!',
    seoTitle: 'Tatuagem blackwork e fineline em Curitiba',
    seoDescription:
      'Tattoos em blackwork, fineline e estilo experimental em Curitiba! Portfólio, desenhos disponíveis e flashs. Faça seu orçamento pelo WhatsApp.',
    categories: [
      { id: 'portfolio', label: 'Portfólio' },
      { id: 'disponiveis', label: 'Disponíveis' },
      { id: 'flashes', label: 'Flashs' },
    ],
    cover: 'tatuagem/portfolio-02.jpg',
    ctaLabel: 'Orçamentos aqui',
    whatsappMessage: ARTS_WHATSAPP_MESSAGE,
    instagram: site.instagram.tattoo,
  },
  {
    slug: 'pintura-e-desenho',
    name: 'Pintura',
    summary: 'Desenhos, pinturas, telas e o que mais a arte se permitir expressar!',
    seoTitle: 'Pinturas, desenhos e telas em Curitiba',
    seoDescription:
      'Desenhos, pinturas, telas e o que mais a arte se permitir expressar! Arte digital e placas em Curitiba. Faça seu orçamento pelo WhatsApp.',
    categories: [
      { id: 'pinturas', label: 'Pinturas' },
      { id: 'desenhos', label: 'Desenhos' },
      { id: 'outros', label: 'Outros' },
      { id: 'digital', label: 'Digital' },
      { id: 'placas', label: 'Placas' },
    ],
    cover: 'pintura-e-desenho/pinturas-01.jpg',
    ctaLabel: 'Orçamentos aqui',
    whatsappMessage: ARTS_WHATSAPP_MESSAGE,
  },
  {
    slug: 'artesanato',
    name: 'Artesanato',
    summary: 'Customizações, crochê, costura e a sua personalidade na sua peça.',
    seoTitle: 'Artesanato, crochê e costura em Curitiba',
    seoDescription:
      'Artesanato em Curitiba: customizações, crochê, costura e a sua personalidade na sua peça. Faça seu orçamento pelo WhatsApp.',
    categories: [
      { id: 'acessorios', label: 'Acessórios' },
      { id: 'customizacao', label: 'Customizações' },
      { id: 'croche', label: 'Crochê' },
    ],
    cover: 'artesanato/acessorios-01.jpg',
    ctaLabel: 'Faça seu orçamento',
    whatsappMessage: ARTS_WHATSAPP_MESSAGE,
  },
  {
    slug: 'gastronomia',
    name: 'Gastronomia e eventos',
    summary:
      'Você também pode solicitar por aqui serviços de bar para eventos, incluindo montagem de tábuas de frios para presentear ou tornar uma noite especial, pães caseiros e outros com organização, higiene, boa apresentação e execução.',
    seoTitle: 'Serviço de bar e tábuas de frios em Curitiba',
    seoDescription:
      'Serviços de bar para eventos em Curitiba, tábuas de frios para presentear, confeitaria e pães caseiros. Faça seu orçamento pelo WhatsApp.',
    categories: [
      { id: 'bar', label: 'Serviços de bar' },
      { id: 'confeitaria', label: 'Confeitaria' },
      { id: 'tabuas', label: 'Tábuas de frios' },
      { id: 'paes', label: 'Pães artesanais' },
    ],
    cover: 'gastronomia/tabuas-01.jpg',
    ctaLabel: 'Contato',
    whatsappMessage: 'Oi! Preciso de um orçamento para serviços de gastronomia e/ou outros.',
  },
];

export function areaPath(area: Area): string {
  return `/${area.slug}/`;
}
