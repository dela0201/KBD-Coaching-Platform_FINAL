(() => {
    const footer = document.createElement("footer");
    footer.className = "kbd-footer";
    footer.innerHTML = `
        <div class="kbd-footer__grid">
            <section>
                <h2>Contact Info</h2>
                <ul class="kbd-footer__contacts">
                    <li>Email: <a href="mailto:pfe@bbopex.com">pfe@bbopex.com</a></li>
                    <li>Tel: <a href="tel:+27114690003">+27 11 469 0003</a></li>
                    <li>WhatsApp: <a href="https://wa.me/27681866745">+27 68 186 6745</a></li>
                </ul>
            </section>
            <section>
                <h2>Physical Address</h2>
                <address>
                    526 16th Rd, Constantia Square Office Park,<br>
                    Section 40 Block 6, Randjespark, Midrand, 1685
                </address>
            </section>
            <section>
                <h2>Follow On</h2>
                <div class="kbd-footer__socials">
                    <a href="https://www.facebook.com/bbopex.co.za" target="_blank" rel="noopener noreferrer" aria-label="Facebook (opens in a new tab)">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path fill="currentColor" d="M14 22v-9h3l.5-4H14V7c0-1 .4-1.5 1.5-1.5H18V2h-3c-3.4 0-5 1.8-5 5v2H7v4h3v9z"/>
                        </svg>
                    </a>
                    <a href="https://www.linkedin.com/in/glendam/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path fill="currentColor" d="M3 9h4v12H3zm2-6a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm5 6h4v1.6c.7-1.2 1.8-1.9 3.3-1.9 3 0 4.2 1.8 4.2 4.9V21h-4v-6.6c0-1.5-.6-2.3-1.8-2.3-1.1 0-1.7.8-1.7 2.3V21h-4z"/>
                        </svg>
                    </a>
                    <a href="https://www.instagram.com/bbopex_solutions/" target="_blank" rel="noopener noreferrer" aria-label="Instagram (opens in a new tab)">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/>
                            <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/>
                            <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>
                        </svg>
                    </a>
                </div>
            </section>
        </div>
    `;
    document.body.append(footer);
})();
