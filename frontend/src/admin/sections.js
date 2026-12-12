/**
 * Field definitions + sidebar config for the admin panel.
 */

export const SIDEBAR = [
  { key: 'products', label: 'Products' },
  { key: 'collections', label: 'Collections' },
  { key: 'gallery', label: 'Gallery & Images' },
  { key: 'settings', label: 'Site Settings' },
  { key: 'admins', label: 'Admin Accounts' },
]

const SPAN_OPTIONS = ['lg:col-span-4', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-12']
const HEIGHT_OPTIONS = [
  'h-[300px] lg:h-[340px]',
  'h-[340px] lg:h-[400px]',
  'h-[380px] lg:h-[460px]',
]

export const PRODUCT_FIELDS = [
  { name: 'name', label: 'Name', type: 'text', required: true },
  { name: 'category', label: 'Category', type: 'text', required: true, hint: 'Must match a filter category (e.g. Gold Jewellery).' },
  { name: 'image', label: 'Image URL', type: 'image', required: true },
  { name: 'alt', label: 'Alt text', type: 'text' },
  { name: 'description', label: 'Description', type: 'textarea' },
  { name: 'allProducts', label: 'All Products', type: 'boolean', default: true, hint: 'Show this product in the All Products grid.' },
  { name: 'bestSeller', label: 'Best Seller', type: 'boolean', hint: 'Show this product in the Best Sellers section.' },
  { name: 'trending', label: 'Trending Now', type: 'boolean', hint: 'Show this product in the Trending Now section.' },
]

export const COLLECTION_FIELDS = [
  { name: 'name', label: 'Name', type: 'text', required: true },
  { name: 'category', label: 'Category (filter key)', type: 'text', required: true },
  { name: 'image', label: 'Image URL', type: 'image', required: true },
  { name: 'alt', label: 'Alt text', type: 'text' },
  { name: 'description', label: 'Description', type: 'text' },
  { name: 'span', label: 'Grid span', type: 'select', options: SPAN_OPTIONS },
  { name: 'height', label: 'Height', type: 'select', options: HEIGHT_OPTIONS },
]

export const NAV_ITEM_FIELDS = [
  { name: 'label', label: 'Label', type: 'text', required: true },
  { name: 'target', label: 'Target', type: 'text', required: true, hint: 'Section id or category name.' },
  { name: 'kind', label: 'Kind', type: 'select', options: ['section', 'category'], required: true },
]
