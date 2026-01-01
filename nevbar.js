class CustomNavbar extends HTMLElement {
    constructor() {
        super();
        this._onScroll = this._onScroll.bind(this);
        this._onToggleMenu = this._onToggleMenu.bind(this);
    }

    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host { display: block; }
                nav {
                    transition: all 0.3s ease;
                    width: 100%;
                }
                .nav-scrolled {
                    box-shadow: 0 6px 18px rgba(0,0,0,0.08);
                    background-color: rgba(255,255,255,0.95);
                    backdrop-filter: blur(6px);
                }
                .mobile-menu {
                    max-height: 0;
                    overflow: hidden;
                    transition: max-height 0.3s ease-out;
                }
                .mobile-menu.open {
                    max-height: 500px;
                }
                /* Simple layout styles (kept minimal so project styles still apply) */
                .container { max-width: 1200px; margin: 0 auto; padding: 0 1rem; }
                .flex { display:flex; align-items:center; }
                .justify-between { justify-content: space-between; }
                .space-x-2 > * + * { margin-left: .5rem; }
                .hidden { display: none; }
                @media(min-width: 768px) {
                    .md\:flex { display:flex; }
                    .md\:hidden { display: none; }
                }
            </style>

            <nav id="navRoot" class="">
                <div class="container" style="padding:1rem 0;">
                    <div class="flex justify-between" style="align-items:center;">
                        <a href="index.html" class="flex space-x-2" aria-label="Home" style="align-items:center; text-decoration:none; color:inherit;">
                            <div style="width:32px; height:32px; border-radius:50%; display:flex; align-items:center; justify-content:center; background:linear-gradient(90deg,var(--primary,#4f46e5),var(--secondary,#06b6d4));">
                                <i data-feather="home" style="width:16px;height:16px;color:#fff;"></i>
                            </div>
                            <span style="font-weight:700; margin-left:.5rem;">Eventlytix</span>
                        </a>

                        <div class="hidden md:flex" style="align-items:center; gap:1.25rem;">
                            <a href="index.html">Home</a>
                            <a href="events.html">Events</a>
                            <a href="create.html">Create</a>
                            <a href="dashboard.html">Dashboard</a>
                            <div style="display:flex; gap:1rem;">
                                <a href="login.html">Login</a>
                                <a href="register.html" style="background:var(--primary,#4f46e5); color:#fff; padding:.5rem 1rem; border-radius:9999px; text-decoration:none;">Sign Up</a>
                            </div>
                        </div>

                        <button id="mobileMenuButton" class="md:hidden" aria-label="Toggle menu" style="background:none;border:0;padding:0;">
                            <i data-feather="menu"></i>
                        </button>
                    </div>

                    <div id="mobileMenu" class="mobile-menu md:hidden">
                        <div style="padding-top:.75rem;padding-bottom:.5rem; display:flex; flex-direction:column; gap:.5rem;">
                            <a href="index.html">Home</a>
                            <a href="events.html">Events</a>
                            <a href="create.html">Create</a>
                            <a href="dashboard.html">Dashboard</a>
                            <div style="padding-top:.5rem; border-top:1px solid rgba(0,0,0,0.06); display:flex; flex-direction:column; gap:.5rem; padding-bottom:.5rem;">
                                <a href="login.html">Login</a>
                                <a href="register.html" style="background:var(--primary,#4f46e5); color:#fff; padding:.5rem; border-radius:9999px; text-align:center; text-decoration:none;">Sign Up</a>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        `;

        // Initialize icons inside the shadow DOM
        // feather may not operate inside shadowRoot, so use toSvg when available
        const applyFeather = () => {
            try {
                const icons = this.shadowRoot.querySelectorAll('i[data-feather]');
                icons.forEach(i => {
                    const name = i.getAttribute('data-feather');
                    if (window.feather && feather.icons && feather.icons[name] && typeof feather.icons[name].toSvg === 'function') {
                        i.outerHTML = feather.icons[name].toSvg();
                    }
                });
            } catch (e) {
                // silent fallback
            }
        };

        applyFeather();

        // Cache elements
        this._mobileMenuButton = this.shadowRoot.getElementById('mobileMenuButton');
        this._mobileMenu = this.shadowRoot.getElementById('mobileMenu');
        this._nav = this.shadowRoot.getElementById('navRoot');

        // Event listeners
        this._mobileMenuButton.addEventListener('click', this._onToggleMenu);
        window.addEventListener('scroll', this._onScroll);

        // set initial scrolled state
        this._onScroll();
    }

    disconnectedCallback() {
        if (this._mobileMenuButton) this._mobileMenuButton.removeEventListener('click', this._onToggleMenu);
        window.removeEventListener('scroll', this._onScroll);
    }

    _onToggleMenu() {
        if (!this._mobileMenu || !this._mobileMenuButton) return;
        this._mobileMenu.classList.toggle('open');

        const iconEl = this._mobileMenuButton.querySelector('i') || this._mobileMenuButton;
        const name = this._mobileMenu.classList.contains('open') ? 'x' : 'menu';

        if (window.feather && feather.icons && feather.icons[name] && typeof feather.icons[name].toSvg === 'function') {
            const svg = feather.icons[name].toSvg();
            // replace the <i> with svg
            if (iconEl) iconEl.outerHTML = svg;
        } else if (iconEl && iconEl.tagName === 'I') {
            iconEl.setAttribute('data-feather', name);
            // Try re-applying vanilla feather.replace for global document icons
            try { if (window.feather && typeof feather.replace === 'function') feather.replace(); } catch(e) {}
        }
    }

    _onScroll() {
        if (!this._nav) return;
        if (window.scrollY > 50) this._nav.classList.add('nav-scrolled');
        else this._nav.classList.remove('nav-scrolled');
    }
}

customElements.define('custom-navbar', CustomNavbar);
