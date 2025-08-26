export function createHeader() {
  return `
    <header class="site-header">
      <div class="container header-container">
        <a href="/" class="logo">
          <img src="./public/images/logo.png" alt="The Luton Loaders Ltd Logo" class="site-logo"/>
          <span>The Luton Loaders Ltd</span>
        </a>
        <nav class="nav">
          <ul>
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        <div class="contact-header">
          <a href="tel:07391338161" class="phone">07391338161</a>
        </div>
      </div>
    </header>
  `;
}
