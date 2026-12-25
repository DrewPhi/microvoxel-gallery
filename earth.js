const $ = selector => document.querySelector(selector)
const scenes = [
  ['wildLaunch/spires.jpg', 'Alpine spires'],
  ['wildLaunch/bloom.jpg', 'Flower valley'],
  ['thirdHD/000014.png', 'Crater lake'],
  ['wildLaunch/lupine.jpg', 'River bend'],
  ['media/cliffs.png', 'Sea cliffs']
]
let current = 0
function change(step) {
  current = (current + step + scenes.length) % scenes.length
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

const slider = $('.compare input')
slider.oninput = () => $('.compare').style.setProperty('--split', slider.value + '%')
for (const button of document.querySelectorAll('.modes button')) {
  button.onclick = () => {
    $('.modes [aria-pressed=true]').setAttribute('aria-pressed', 'false')
    button.setAttribute('aria-pressed', 'true')
    const phase = button.dataset.frame
    $('#result').src = $('#full').href = 'media/' + phase + '.png'
    $('#result').alt = phase === 'dug' ? 'A dug pit and stone wall beside the stump' : 'Stump in the clearing'
    slider.value = phase === 'dug' ? 25 : 49
    slider.oninput()
  }
}

// Draw the flow lines once per viewport size. No background animation loop.
function drawLines() {
  const canvas = $('#lines')
  const pen = canvas.getContext('2d')
  const scale = Math.min(devicePixelRatio, 2)
  const {clientWidth:w,clientHeight:h} = canvas
  canvas.width = w * scale
  canvas.height = h * scale
  pen.scale(scale,scale)
  pen.lineWidth = 0.9
  let seed = 68
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  for (let n = 0; n < w * h / 880; n++) {
    let x = w * random(), y = h * random()
    const a = random()
    pen.strokeStyle = a < .04 ? '#faff7555' : a < .14 ? '#b098ff46' : '#09080d9c'
    pen.beginPath()
    pen.moveTo(x,y)
    for (let i=0; i<52; i++) {
      const angle = Math.sin(x/117) + Math.sin(y/113) + .46*Math.cos((x+y)/60) - .7
      x += 3 * Math.cos(angle)
      y += 3 * Math.sin(angle)
      pen.lineTo(x,y)
    }
    pen.stroke()
  }
}
new ResizeObserver(drawLines).observe($('#lines'))
