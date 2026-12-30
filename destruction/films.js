const films = document.querySelectorAll('video')
for (const video of films) {
  const box = video.parentElement
  const bar = document.createElement('div')
  bar.className = 'transport'
  const jump = document.createElement('button')
  jump.textContent = box.dataset.jump
  jump.onclick = () => {
    video.currentTime = Number(box.dataset.cue)
    video.play().catch(() => {}) // Native playback controls remain available.
  }

  const rates = document.createElement('div')
  rates.className = 'rate'
  rates.setAttribute('role', 'group')
  rates.setAttribute('aria-label', 'Playback speed')
  for (const speed of [0.25, 0.5, 1]) {
    const button = document.createElement('button')
    button.textContent = speed + '×'
    button.onclick = () => { video.playbackRate = speed }
    const update = () => button.setAttribute('aria-pressed', String(video.playbackRate === speed))
    video.addEventListener('ratechange', update)
    update()
    rates.append(button)
  }
  bar.append(jump, rates)
  box.append(bar)
  video.addEventListener('play', () => {
    for (const other of films) if (other !== video) other.pause()
  })
}
