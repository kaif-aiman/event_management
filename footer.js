class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                footer {
                    background: linear-gradient(to right, #111827, #1e293b);
                }
                .footer-link:hover {
                    @apply text-primary;
                }
            </style>
            <footer class="text-gray-300">
                <div class="container mx-auto px-4 py-12">
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div class="md:col-span-2">
                            <div class="flex items-center space-x-2 mb-4">
                                <div class="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary"></div>
                                <span class="text-xl font-bold text-white">Eventlytix</span>
                            </div>
                            <p class="mb-4">Making event management simple and enjoyable for everyone. Create, manage and attend events with ease.</p>
                            <div class="flex space-x-4">
                                <a href="#" class="text-gray-300 hover:text-white">
                                    <i data-feather="twitter"></i>
                                </a>
                                <a href="#" class="text-gray-300 hover:text-white">
                                    <i data-feather="facebook"></i>
                                </a>
                                <a href="#" class="text-gray-300 hover:text-white">
                                    <i data-feather="instagram"></i>
                                </a>
                                <a href="#" class="text-gray-300 hover:text-white">
                                    <i data-feather="linkedin"></i>
                                </a>
                            </div>
                        </div>
                        <div>
                            <h3 class="text-white font-semibold text-lg mb-4">Quick Links</h3>
                            <ul class="space-y-2">
                                <li><a href="index.html" class="footer-link">Home</a></li>
                                <li><a href="events.html" class="footer-link">Events</a></li>
                                <li><a href="create.html" class="footer-link">Create Event</a></li>
                                <li><a href="pricing.html" class="footer-link">Pricing</a></li>
                                <li><a href="contact.html" class="footer-link">Contact</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 class="text-white font-semibold text-lg mb-4">Legal</h3>
                            <ul class="space-y-2">
                                <li><a href="privacy.html" class="footer-link">Privacy Policy</a></li>
                                <li><a href="terms.html" class="footer-link">Terms of Service</a></li>
                                <li><a href="cookies.html" class="footer-link">Cookie Policy</a></li>
                            </ul>
                        </div>
                    </div>
                    <div class="border-t border-gray-700 mt-8 pt-8 text-center">
                        <p>&copy; ${new Date().getFullYear()} Eventlytix. All rights reserved.</p>
                    </div>
                </div>
                <script>feather.replace();</script>
            </footer>
        `;
    }
}

customElements.define('custom-footer', CustomFooter);