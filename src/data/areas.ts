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
    seoTitle: 'Tatuagens em blackwork, fineline e estilo experimental',
    seoDescription:
      'Tattoos em blackwork, fineline e estilo experimental! Portfólio, desenhos disponíveis e flashs do Ateliê Slompo.',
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
    seoTitle: 'Pintura: desenhos, pinturas e telas',
    seoDescription:
      'Desenhos, pinturas, telas e o que mais a arte se permitir expressar! Pinturas, desenhos, arte digital e placas do Ateliê Slompo.',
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
    seoTitle: 'Artesanato: customizações, crochê e costura',
    seoDescription:
      'Customizações, crochê, costura e a sua personalidade na sua peça. Acessórios, customizações e crochê do Ateliê Slompo.',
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
    seoTitle: 'Gastronomia e eventos: serviços de bar, confeitaria, tábuas de frios e pães',
    seoDescription:
      'Serviços de bar para eventos, tábuas de frios para presentear ou tornar uma noite especial, pães caseiros e outros com organização, higiene, boa apresentação e execução.',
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
