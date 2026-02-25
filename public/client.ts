import './styles.scss'

// See (vite.config.ts + tsconfig.json + server.ts) for aliasing '~' to 'public' directory
import { hello } from '~/examples/hello'

document.addEventListener('DOMContentLoaded', start)

async function start() {
  document.querySelector('h1').textContent = await hello()

  for (let i = 0; i < 5; i++) {
    let lineClampClass = `line-clamp-${i + 1}`
    const div = document.createElement('div')
    div.innerHTML = /* html */ `<h2><code>.${lineClampClass}</code></h2>
      <p class="${lineClampClass}">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae hic
        aperiam non mollitia praesentium quibusdam sint nostrum facere,
        excepturi illo ratione ut incidunt modi aut eius porro! Vitae, ut
        aspernatur.

        Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae hic
        aperiam non mollitia praesentium quibusdam sint nostrum facere,
        excepturi illo ratione ut incidunt modi aut eius porro! Vitae, ut
        aspernatur.
      </p>`
    document.getElementById('app').appendChild(div)
  }
}
