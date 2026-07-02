import { useLottie } from 'lottie-react'
import shoppingAnimation from './lottie/shopping.json'
import headsetImage from './assets/Headset.png'
import logoImage from './assets/Nova-Sound.png'
import './App.css'

const navigationItems = [
  { label: 'Home', href: '#home' },
  { label: 'Productos', href: '#productos' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contacto', href: '#contacto' },
] as const

const features = [
  {
    title: 'SONIDO 7.1 ENVOLVENTE',
    description: 'Escucha cada detalle y domina el juego con un audio profundo y preciso.',
    icon: 'sound',
  },
  {
    title: 'CONEXIÓN INALÁMBRICA',
    description: 'Latencia ultra baja, 2.4GHz y Bluetooth 5.2 para jugar sin cables.',
    icon: 'wifi',
  },
  {
    title: 'BATERÍA DE LARGA DURACIÓN',
    description: 'Hasta 40 horas de juego continuo con carga estable y eficiente.',
    icon: 'battery',
  },
  {
    title: 'MICRÓFONO CON CANCELACIÓN DE RUIDO',
    description: 'Comunicación clara en todo momento para partidas competitivas.',
    icon: 'mic',
  },
] as const

const galleryItems = [
  {
    title: 'Vista principal',
    description: 'Render frontal del modelo Nova X Pro.',
    image: headsetImage,
    className: 'gallery-card-large',
  },
  {
    title: 'Marca luminosa',
    description: 'Identidad visual del sistema Nova Sound.',
    image: logoImage,
    className: 'gallery-card-wide',
  },
  {
    title: 'Detalle lateral',
    description: 'Corte cercano para mostrar el acabado premium.',
    image: headsetImage,
    className: 'gallery-card-tall',
  },
  {
    title: 'Edición promocional',
    description: 'Composición preparada para campañas web.',
    image: headsetImage,
    className: 'gallery-card-square',
  },
] as const

const reviews = [
  {
    name: 'Mariana C.',
    role: 'Jugadora competitiva',
    quote: 'El audio se siente limpio, la iluminación destaca y la experiencia visual se ve profesional.',
  },
  {
    name: 'Luis P.',
    role: 'Streamer',
    quote: 'La página comunica bien el producto y el botón animado ayuda mucho a llamar la atención.',
  },
  {
    name: 'Andrea R.',
    role: 'Diseño multimedia',
    quote: 'La composición está bien jerarquizada y la galería completa el proyecto de forma clara.',
  },
] as const

const serviceHighlights = [
  'Diseño responsive para desktop, tablet y móvil.',
  'Animación Lottie en el botón principal.',
  'Animaciones CSS en el producto, el logo y las tarjetas.',
  'Galería visual y formulario de contacto funcional.',
] as const

const aboutPoints = [
  'Marca enfocada en audio gamer de alto impacto visual.',
  'Paleta oscura con acentos neón para reforzar la identidad tecnológica.',
  'Estructura pensada para explicar el producto y mostrar recursos multimedia.',
] as const

const perks = [
  {
    title: 'ENVÍO GRATIS',
    icon: 'shield',
  },
  {
    title: 'GARANTÍA 1 AÑO',
    icon: 'warranty',
  },
] as const

function AppIcon({ kind }: { kind: 'search' | 'user' | 'cart' | 'sound' | 'wifi' | 'battery' | 'mic' | 'shield' | 'warranty' }) {
  if (kind === 'search') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="6.5" />
        <path d="M16 16l4.25 4.25" />
      </svg>
    )
  }

  if (kind === 'user') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 20c1.8-3.5 5.1-5.5 7.5-5.5s5.7 2 7.5 5.5" />
      </svg>
    )
  }

  if (kind === 'cart') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 4h2l2.2 11.2a1.5 1.5 0 0 0 1.5 1.2h8.7a1.5 1.5 0 0 0 1.45-1.1L21 8H6.2" />
        <circle cx="10" cy="20" r="1.2" />
        <circle cx="18" cy="20" r="1.2" />
      </svg>
    )
  }

  if (kind === 'sound') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 14c2.4-3.6 2.4-8.4 0-12M8 12c1.7-2.5 1.7-5.5 0-8M12 14c1-1.5 1-4.5 0-6M16 12c2.1-3 2.1-7 0-10M20 14c1.4-2 1.4-5.5 0-8" />
      </svg>
    )
  }

  if (kind === 'wifi') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 9c5-5 11-5 16 0" />
        <path d="M7 12c3.3-3.3 6.7-3.3 10 0" />
        <path d="M10.5 15.5a2 2 0 0 1 3 0" />
        <circle cx="12" cy="18" r="1" />
      </svg>
    )
  }

  if (kind === 'battery') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="5" y="6" width="13" height="12" rx="2" />
        <path d="M18 10h2v4h-2" />
        <path d="M11 8l-2 5h3l-1 5 4-6h-3l1-4z" />
      </svg>
    )
  }

  if (kind === 'mic') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="9" y="4" width="6" height="10" rx="3" />
        <path d="M6 11a6 6 0 0 0 12 0" />
        <path d="M12 17v3" />
        <path d="M8 20h8" />
      </svg>
    )
  }

  if (kind === 'shield') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3l7 3v5c0 4.8-3.2 8.8-7 10-3.8-1.2-7-5.2-7-10V6z" />
        <path d="M8.5 12.5l2.3 2.2 4.7-5" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h6v6H4z" />
      <path d="M14 7h6v6h-6z" />
      <path d="M4 17h6v3H4z" />
      <path d="M14 17h6v3h-6z" />
    </svg>
  )
}

function App() {
  const { View: shoppingView } = useLottie({
    animationData: shoppingAnimation,
    loop: true,
    autoplay: true,
  })

  return (
    <main className="showcase-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Nova Sound">
          <img src={logoImage} alt="Nova Sound" />
        </a>

        <nav className="nav" aria-label="Principal">
          {navigationItems.map((item, index) => (
            <a key={item.label} className={index === 0 ? 'active' : ''} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="topbar-icons" aria-hidden="true">
          <button type="button" className="icon-button">
            <AppIcon kind="search" />
          </button>
          <button type="button" className="icon-button">
            <AppIcon kind="user" />
          </button>
          <button type="button" className="icon-button">
            <AppIcon kind="cart" />
          </button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <span className="eyebrow eyebrow-animated">NEXT LEVEL AUDIO</span>
          <h1>
            <span className="title-light">NOVA X</span>
            <span className="title-gradient">PRO</span>
          </h1>
          <p className="lead">AUDÍFONOS GAMER INALÁMBRICOS</p>
          <p className="description">
            Sonido envolvente 7.1, conexión ultra rápida y comodidad extrema para largas sesiones de juego.
          </p>

          <div className="rating" aria-label="Valoración 4.9 sobre 5">
            <div className="stars" aria-hidden="true">
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span className="half">★</span>
            </div>
            <strong>4.9</strong>
            <span>(1286 reseñas)</span>
          </div>

          <div className="cta-row">
            <button type="button" className="buy-button">
              <span className="buy-icon" aria-hidden="true">
                {shoppingView}
              </span>
              <span>Comprar ahora</span>
            </button>
          </div>

          <ul className="perks" aria-label="Beneficios">
            {perks.map((perk) => (
              <li key={perk.title}>
                <span className="perk-icon" aria-hidden="true">
                  <AppIcon kind={perk.icon} />
                </span>
                <span>{perk.title}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-visual">
          <div className="stage-glow" aria-hidden="true" />
          <div className="product-stage">
            <span className="orb orb-one" aria-hidden="true">1</span>
            <span className="orb orb-two" aria-hidden="true">2</span>
            <span className="orb orb-three" aria-hidden="true">3</span>
            <img src={headsetImage} alt="Audífonos Nova X Pro" />
          </div>
        </div>

        <aside className="feature-panel" aria-label="Características">
          <h2>Características</h2>
          <div className="feature-list">
            {features.map((feature) => (
              <article key={feature.title} className="feature-item">
                <span className="feature-icon" aria-hidden="true">
                  <AppIcon kind={feature.icon} />
                </span>
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="pricing">
            <div className="price-main">$99.99</div>
            <div className="price-note">Ahorra 37.5%</div>
            <div className="price-old">$159.99</div>
          </div>
        </aside>
      </section>

      <section className="section-block product-section" id="productos">
        <div className="section-heading">
          <span>Producto / Servicio</span>
          <h2>Todo lo que hace que Nova X Pro se sienta premium</h2>
          <p>
            La experiencia combina una interfaz de alto contraste, una imagen procesada para web, animaciones 2D y
            una estructura visual clara para presentar el producto de forma profesional.
          </p>
        </div>

        <div className="service-grid">
          {serviceHighlights.map((item, index) => (
            <article key={item} className={`service-card service-card-${index + 1}`}>
              <span className="service-number">0{index + 1}</span>
              <p>{item}</p>
            </article>
          ))}
        </div>
      </section>


      <section className="section-block gallery-section" id="galeria">
        <div className="section-heading section-heading-split">
          <div>
            <span>Galería</span>
            <h2>Explora la identidad visual del producto</h2>
          </div>
          <p>
            Se usan composiciones distintas con la misma base visual para simular piezas promocionales, vista del
            producto y branding.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <article key={item.title} className={`gallery-card ${item.className}`}>
              <img src={item.image} alt={item.title} />
              <div className="gallery-overlay">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block reviews-section" id="reviews">
        <div className="section-heading">
          <span>Reviews</span>
          <h2>Que dicen los usuarios</h2>
        </div>

        <div className="review-grid">
          {reviews.map((review) => (
            <article key={review.name} className="review-card">
              <p>“{review.quote}”</p>
              <div>
                <strong>{review.name}</strong>
                <span>{review.role}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block contact-section" id="contacto">
        <div className="contact-copy">
          <span>Contacto</span>
          <h2>Solicita información o presenta tu propuesta</h2>
          <p>
            Esta sección agrega interactividad extra al proyecto y completa la navegación interna requerida.
          </p>
        </div>

        <form className="contact-form">
          <label>
            Nombre
            <input type="text" name="name" placeholder="Tu nombre" />
          </label>
          <label>
            Correo
            <input type="email" name="email" placeholder="tu@email.com" />
          </label>
          <label>
            Mensaje
            <textarea name="message" rows={5} placeholder="Cuéntanos qué necesitas" />
          </label>
          <button type="submit" className="submit-button">
            Enviar mensaje
          </button>
        </form>
      </section>
    </main>
  )
}

export default App
