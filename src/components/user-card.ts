const template = document.createElement('template')
template.innerHTML = `
  <style>
    :host {
      display: block;
      font-family: sans-serif;
    }

    .card {
      border: 1px solid #d1d5db;
      border-radius: 8px;
      padding: 16px;
      background: #ffffff;
    }

    h2,
    p {
      margin: 0;
    }

    p {
      margin-top: 8px;
      color: #4b5563;
    }

    button {
      margin-top: 16px;
      padding: 8px 12px;
      border: 1px solid #111827;
      border-radius: 6px;
      background: #111827;
      color: #ffffff;
      cursor: pointer;
    }
  </style>

  <article class="card">
    <h2 class="name"></h2>
    <p class="email"></p>
    <button type="button">Select user</button>
  </article>
`

export class UserCardElement extends HTMLElement {
  static observedAttributes = ['name', 'email']

  #nameElement: HTMLHeadingElement
  #emailElement: HTMLParagraphElement

  constructor() {
    super()

    const shadowRoot = this.attachShadow({ mode: 'open' })
    shadowRoot.append(template.content.cloneNode(true))

    this.#nameElement = shadowRoot.querySelector('.name')!
    this.#emailElement = shadowRoot.querySelector('.email')!
  }

  connectedCallback() {
    this.render()
  }

  attributeChangedCallback() {
    this.render()
  }

  get name() {
    return this.getAttribute('name') ?? 'No name'
  }

  set name(value: string) {
    this.setAttribute('name', value)
  }

  get email() {
    return this.getAttribute('email') ?? 'No email'
  }

  set email(value: string) {
    this.setAttribute('email', value)
  }

  render() {
    this.#nameElement.textContent = this.name
    this.#emailElement.textContent = this.email
  }
}

if (!customElements.get('user-card')) {
  customElements.define('user-card', UserCardElement)
}
