/** Visible texts come from the original Carrd portfolio, with spelling fixes only. */
export const site = {
  name: 'Ateliê Slompo',
  label: 'Catálogo artístico',
  intro:
    'Do blackwork ao fino e delicado crochê, o ateliê é focado em arte experimental em suas mais diferentes formas, com produtos a pronta entrega e também customizações únicas para o estilo de cada um.',
  about:
    'Além das produções artísticas e autorais, o Ateliê também reúne experiências e serviços em diferentes áreas, atendendo encomendas, eventos e projetos personalizados.',
  /** Home meta description, built from the intro's words and short enough not to be cut by Google. */
  seoDescription:
    'Ateliê de arte experimental em Curitiba: tatuagens, pinturas, artesanato, gastronomia e eventos, com produtos a pronta entrega e customizações únicas.',
  /** schema.org PostalAddress, confirmed by the owner. */
  address: {
    addressLocality: 'Curitiba',
    addressRegion: 'PR',
    addressCountry: 'BR',
  },
  phone: '5541996237196',
  phoneDisplay: '(41) 99623-7196',
  instagram: {
    main: 'olslompo',
    tattoo: 'nikotatoo',
  },
  tiktokUrl: 'https://vm.tiktok.com/ZMLaYGNXP/',
  defaultWhatsAppMessage: 'Oi! Vim pelo site e preciso de um orçamento.',
} as const;

export function instagramUrl(handle: string): string {
  return `https://www.instagram.com/${handle}/`;
}
