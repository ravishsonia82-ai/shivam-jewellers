/**
 * Collection categories shown in the "Shop By Collection" section.
 * `category` is the key used by the featured-products filter,
 * `span` drives the asymmetric editorial grid.
 */

export const collections = [
  {
    name: 'Gold Jewellery',
    category: 'Gold Jewellery',
    image:
      'https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/edfdfdcb2c99.jpg',
    alt: 'Gold necklace set with ruby and emerald accents displayed in a jewellery showroom',
    description: 'Heirloom-worthy gold designs for every celebration.',
    span: 'lg:col-span-7',
    height: 'h-[380px] lg:h-[460px]',
  },
  {
    name: 'Diamond Jewellery',
    category: 'Diamond Jewellery',
    image:
      'https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/494d6d45d89e.jpg',
    alt: 'Model wearing a delicate solitaire diamond necklace',
    description: 'Brilliant cuts, quietly luxurious settings.',
    span: 'lg:col-span-5',
    height: 'h-[380px] lg:h-[460px]',
  },
  {
    name: 'Bridal Jewellery',
    category: 'Bridal Jewellery',
    image:
      'https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/f01f941c0d30.jpg',
    alt: 'Bride wearing a layered kundan necklace and jhoomar with matching earrings',
    description: 'Complete bridal ensembles for your big day.',
    span: 'lg:col-span-4',
    height: 'h-[340px] lg:h-[400px]',
  },
  {
    name: 'Gold Earrings',
    category: 'Gold Earrings',
    image:
      'https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/61ca4b1586c5.jpg',
    alt: 'Traditional gold jhumka earrings with hanging beads on dark leather',
    description: 'Jhumkas, studs and drops in pure elegance.',
    span: 'lg:col-span-4',
    height: 'h-[340px] lg:h-[400px]',
  },
  {
    name: 'Gold Necklaces',
    category: 'Gold Necklaces',
    image:
      'https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/f1c8c8c8c09f.jpg',
    alt: 'Gold Lakshmi coin necklace with green stone accents on dark wood',
    description: 'Statement chokers, harams and everyday chains.',
    span: 'lg:col-span-4',
    height: 'h-[340px] lg:h-[400px]',
  },
  {
    name: 'Rings & Bangles',
    category: 'Rings & Bangles',
    image:
      'https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/3fe06373fc68.png',
    alt: 'Gold kada bangles worn on the wrist over a maroon silk saree',
    description: 'Rings, kadas and bangles for every wrist and occasion.',
    span: 'lg:col-span-12',
    height: 'h-[300px] lg:h-[340px]',
  },
]

export const FILTER_CATEGORIES = [
  'All',
  'Gold Jewellery',
  'Diamond Jewellery',
  'Bridal Jewellery',
  'Gold Earrings',
  'Gold Necklaces',
  'Rings & Bangles',
]
