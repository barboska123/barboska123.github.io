const toggle = document.querySelector('.toggle')
const nav = document.getElementById('primary-nav')

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open))
  toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню')
  nav.classList.toggle('is-open', open)
  if (open) nav.scrollTop = 0
}

toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')))
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false)
    toggle.focus()
  }
})
document.addEventListener('click', (event) => {
  if (!toggle.contains(event.target) && (!nav.contains(event.target) || event.target.closest('a'))) {
    setMenu(false)
  }
})
document.addEventListener('focusin', (event) => {
  if (!event.target.closest('.bar')) setMenu(false)
})
matchMedia('(min-width: 992px)').addEventListener('change', () => setMenu(false))

const form = document.getElementById('estimate')
if (form) {
  const format = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 })
  const output = form.querySelector('output')
  const { hours, price, extras } = form.elements
  form.hidden = false
  form.addEventListener('input', () => {
    output.textContent = ''
  })
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const total =
      hours.valueAsNumber * Math.round(price.valueAsNumber * 100) + Math.round(extras.valueAsNumber * 100)
    output.textContent = 'Итого за месяц — ' + format.format(total / 100) + ' ₽'
  })
}
