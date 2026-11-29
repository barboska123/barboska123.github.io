import { css } from './styled-system/css/index.mjs'

const styles = {
  layout: css({
    display: 'grid',
    gridTemplateColumns: { base: 'minmax(0, 1fr)', lg: 'minmax(0, 1fr) 230px' },
    gap: { base: '8', lg: '14' },
    alignItems: 'start',
  }),
  sidebar: css({
    position: { base: 'static', lg: 'sticky' },
    top: '100px',
    padding: { base: '5 0 0', lg: '0 0 0 5' },
    borderLeft: { base: '0', lg: '1px solid' },
    borderTop: { base: '1px solid', lg: '0' },
    borderColor: 'line',
  }),
  cardGrid: css({
    display: 'grid',
    gridTemplateColumns: { base: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
    gap: '4',
  }),
  card: css({
    padding: '5',
    border: '1px solid',
    borderColor: 'line',
    background: 'white',
    color: 'ink',
  }),
  button: css({
    minHeight: '10',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '2',
    padding: '2 4',
    border: '1px solid',
    borderColor: 'green',
    borderRadius: 'sm',
    background: 'green',
    color: 'white',
    fontWeight: 'bold',
  }),
  callout: css({
    margin: '5 0',
    padding: '4 5',
    borderLeft: '3px solid',
    borderColor: 'green',
    background: 'mint',
    color: 'ink',
  }),
  tableWrap: css({
    maxWidth: 'full',
    overflowX: 'auto',
    border: '1px solid',
    borderColor: 'line',
    background: 'white',
  }),
  form: css({
    display: 'grid',
    gap: '4',
    maxWidth: '620px',
  }),
  media: css({
    width: 'full',
    aspectRatio: '16 / 9',
    border: '1px solid',
    borderColor: 'line',
    background: '#0b1015',
  }),
}

const apply = (selector, className) => {
  document.querySelectorAll(selector).forEach((element) => element.classList.add(className))
}

apply('.layout', styles.layout)
apply('.sidebar', styles.sidebar)
apply('.card-grid', styles.cardGrid)
apply('.topic-card', styles.card)
apply('.header-cta, .button', styles.button)
apply('.callout', styles.callout)
apply('.data-wrap', styles.tableWrap)
apply('.form', styles.form)
apply('.media-frame', styles.media)
