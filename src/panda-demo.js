import { css } from './styled-system/css/index.mjs'

const pandaCardClass = css({
  display: 'grid',
  gap: '3',
  padding: '6',
  background: 'white',
  border: '1px solid',
  borderColor: 'line',
  borderRadius: 'md',
  color: 'ink',
})

document.querySelectorAll('[data-panda-card]').forEach((element) => {
  element.classList.add(pandaCardClass)
})
