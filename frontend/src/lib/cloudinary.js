/**
 * Cloudinary image upload (unsigned upload with a preset).
 * Config is read from env vars – see `.env` / `.env.example`.
 *
 * Setup (one-time):
 *   1. Create a Cloudinary account → note your Cloud Name.
 *   2. Cloudinary Console → Settings → Upload → Upload presets
 *      → Add upload preset → Signing mode: "Unsigned" → note the preset name.
 *   3. Paste both into `VITE_CLOUDINARY_CLOUD_NAME` and
 *      `VITE_CLOUDINARY_UPLOAD_PRESET` in `.env`.
 */
export async function uploadImage(file, folder = 'shivam-jewellers') {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'drf1jsmzj'
  const preset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'shivam-jewellers'

  if (!cloudName || !preset) {
    throw new Error('Cloudinary is not configured (missing cloud name or upload preset)')
  }

  const formData = new FormData()
  formData.append('file', file)
  formData.append('upload_preset', preset)
  if (folder) formData.append('folder', folder)

  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: 'POST',
    body: formData,
  })

  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body?.error?.message || `Upload failed (${res.status})`)
  }

  const data = await res.json()
  return data.secure_url
}

/**
 * Uploaded logos are often JPGs with a flat white background, which renders as
 * a white box on the ivory header and the maroon footer. Cloudinary can key out
 * pure white on delivery, so ask it for a transparent PNG instead of the JPG.
 *
 * Only Cloudinary image URLs that are not already transparent are rewritten;
 * everything else (local assets, SVGs, PNGs, no logo at all) passes through.
 */
const WHITE_KEY = 'e_make_transparent:12,co_white,c_limit,w_320,f_png'

const TRANSPARENT_EXT = /\.(png|svg|gif|webp|avif)$/i

export function logoSrc(url) {
  if (!url || typeof url !== 'string') return url
  if (!url.includes('res.cloudinary.com') || !url.includes('/image/upload/')) return url

  try {
    const { pathname } = new URL(url)
    if (TRANSPARENT_EXT.test(pathname)) return url
  } catch {
    return url
  }

  return url.replace('/image/upload/', `/image/upload/${WHITE_KEY}/`)
}
