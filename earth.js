const $ = selector => document.querySelector(selector)
const scenes = [
  ['earth68/canyon.jpg', 'Red rock canyon'],
  ['wildLaunch/spires.jpg', 'Alpine spires'],
  ['wildLaunch/bloom.jpg', 'Flower valley'],
  ['earth68/fjord.jpg', 'Glacial fjord'],
  ['wildLaunch/autumn.jpg', 'Autumn forest']
]
let current = 0
const ticks = scenes.map(() => $('#ticks').appendChild(document.createElement('span')))
ticks[0].className = 'active'
function change(step) {
  ticks[current].className = ''
  current = (current + step + scenes.length) % scenes.length
  ticks[current].className = 'active'
  const [url, title] = scenes[current]
  $('#scene').src = url
  $('#scene').alt = title
  $('#count').textContent = String(current + 1).padStart(2, '0')
  $('#place').textContent = title
}
$('#prev').onclick = () => change(-1)
$('#next').onclick = () => change(1)
const download = '<svg aria-hidden="true"><use href="#down"/></svg>'
document.querySelectorAll('.systems a').forEach(a => a.insertAdjacentHTML('beforeend', download))
const gallery = [...document.querySelectorAll('.grid a')]
const viewer = $('dialog')
let index = 0
function show(i) {
  index = (i + gallery.length) % gallery.length
  const item = gallery[index]
  $('dialog img').src = item.href
  $('dialog img').alt = item.querySelector('img').alt
  $('dialog span').textContent = item.textContent
}
gallery.forEach((link, i) => {
  link.insertAdjacentHTML('beforeend', '<svg aria-hidden="true"><use href="#expand"/></svg>')
  link.onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    show(i)
    viewer.showModal()
  }
})
const [prev, next, closeViewer] = viewer.querySelectorAll('button')
prev.onclick = () => show(index - 1)
next.onclick = () => show(index + 1)
closeViewer.onclick = () => viewer.close()
viewer.onclick = e => { if (e.target === viewer) viewer.close() }
viewer.onkeydown = e => {
  if (e.key === 'ArrowLeft') prev.click()
  if (e.key === 'ArrowRight') next.click()
}
