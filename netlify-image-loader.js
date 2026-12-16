export default function netlifyImageLoader({ src, width, quality }) {
  return `/.netlify/images?url=${encodeURIComponent(src)}&w=${width}&q=${quality || 75}`
}
