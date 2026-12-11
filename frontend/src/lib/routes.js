/**
 * Route helpers – maps nav items / categories to URL paths.
 */

export function slugify(str) {
  return String(str)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function categoryPath(category) {
  return `/category/${slugify(category)}`
}

export function navItemPath(item) {
  if (item.kind === 'section') {
    return item.target === 'home' ? '/' : `/${item.target}`
  }
  return categoryPath(item.target)
}
