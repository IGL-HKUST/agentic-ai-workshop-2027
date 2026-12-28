const menu = document.querySelector('#menu')
const nav = document.querySelector('nav')
const dialog = document.querySelector('dialog')
const detail = dialog.querySelector('.detail')
const sections = [...document.querySelectorAll('main section')]

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('open', open)
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')))
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false)
    menu.focus()
  }
})

function updateSection() {
  const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
  const current = end ? sections.at(-1) : sections.filter(s => s.getBoundingClientRect().top < 140).pop()
  for (const link of nav.children) {
    if (current && link.hash === '#' + current.id) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
window.addEventListener('scroll', updateSection, { passive: true })
window.addEventListener('resize', updateSection)
updateSection()

// The agenda and portrait grid share one profile per guest.
for (const link of document.querySelectorAll('[data-person]')) {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    const id = link.dataset.person
    const profile = document.getElementById(id)
    const session = document.querySelector('.row[data-person="' + id + '"]')
    const card = profile.querySelector('a').cloneNode(true)
    card.removeAttribute('href')
    card.removeAttribute('aria-label')
    card.querySelector('svg').remove()
    card.querySelector('h3').id = 'person-name'
    card.querySelector('h3').append(' · ' + profile.dataset.alias)
    card.querySelector('img').loading = 'eager'
    const time = session.querySelector('.slot').cloneNode(true)
    time.append(' HKT')
    detail.replaceChildren(card, time, session.querySelector('strong').cloneNode(true),
      profile.querySelector('.notes').cloneNode(true))
    dialog.showModal()
    dialog.scrollTop = 0
  })
}
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return
  const box = dialog.getBoundingClientRect()
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) dialog.close()
})
