// Query routes work on static hosts, subdirectories and local HTML files.
const paths = new Set([
  '/', '/shop', '/shop/history', '/shop/stickers', '/stickers',
  '/room', '/wardrobe', '/wardrobe/pet', '/island'
])

function notify() {
  window.dispatchEvent(new Event('pagechange'))
}

export const navigation = {
  get path() {
    const page = new URLSearchParams(location.search).get('page')
    return paths.has(page) ? page : '/'
  },
  set path(next) {
    if (!paths.has(next) || next === this.path) return
    const url = new URL(location.href)
    if (next === '/') url.searchParams.delete('page')
    else url.searchParams.set('page', next)
    history.pushState(null, '', url)
    notify()
  }
}

window.addEventListener('popstate', notify)
