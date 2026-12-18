(function () {
    window.toggleMobileMenu = function toggleMobileMenu() {
        const menu = document.getElementById('mobile-menu');
        if (menu) menu.classList.toggle('hidden');
    };

    const clientsList = [
        { name: "BANK OF BARODA", sector: "banking", sectorLabel: "BANKING & INSTITUTIONAL", badge: "BOB", accent: "text-brandOrange bg-brandOrange/10" },
        { name: "GUJARAT TOURISM", sector: "banking", sectorLabel: "STATE TOURISM & EVENTS", badge: "GT", accent: "text-brandRed bg-brandRed/10" },
        { name: "ADANI WILMAR", sector: "fmcg", sectorLabel: "FMCG & DEALER KITS", badge: "AW", accent: "text-ink bg-ink/10" },
        { name: "BOMBARDIER", sector: "industrial", sectorLabel: "INDUSTRIAL & UNIFORMS", badge: "BM", accent: "text-brandRed bg-brandRed/10" },
        { name: "HCG HEALTHCARE", sector: "healthcare", sectorLabel: "HEALTHCARE & STAFF WEAR", badge: "HCG", accent: "text-brandOrange bg-brandOrange/10" },
        { name: "CORPORATE UNIFORMS", sector: "fmcg", sectorLabel: "APPAREL & POLO TEES", badge: "CU", accent: "text-ink bg-ink/10" },
        { name: "PHARMA & LABS", sector: "healthcare", sectorLabel: "MEDICAL FIELD KITS", badge: "PL", accent: "text-brandRed bg-brandRed/10" },
        { name: "PAINT & AGRO DEALERS", sector: "fmcg", sectorLabel: "PROMOTIONAL CAPS & TEES", badge: "PA", accent: "text-brandOrange bg-brandOrange/10" },
        { name: "ENGINEERING PLANTS", sector: "industrial", sectorLabel: "INSTRUMENT & TOOL BAGS", badge: "EP", accent: "text-ink bg-ink/10" },
        { name: "EXPORT APPAREL HOUSES", sector: "industrial", sectorLabel: "WOVEN LABELS & TAGS", badge: "EA", accent: "text-brandRed bg-brandRed/10" },
        { name: "HOSPITALITY & HOTELS", sector: "banking", sectorLabel: "PRINTED TABLE NAPKINS", badge: "HH", accent: "text-brandOrange bg-brandOrange/10" },
        { name: "TECH & IT CAMPUSES", sector: "fmcg", sectorLabel: "ONBOARDING GIFT KITS", badge: "TI", accent: "text-ink bg-ink/10" },
        { name: "DIAGNOSTIC CENTERS", sector: "healthcare", sectorLabel: "MEDICAL SCRUBS & BAGS", badge: "DC", accent: "text-brandRed bg-brandRed/10" },
        { name: "SPORTS TOURNAMENTS", sector: "fmcg", sectorLabel: "DRY-FIT JERSEYS & CAPS", badge: "ST", accent: "text-brandOrange bg-brandOrange/10" },
        { name: "EDUCATIONAL INSTITUTES", sector: "banking", sectorLabel: "HOODIES & EVENT TEES", badge: "EI", accent: "text-ink bg-ink/10" }
    ];

    function renderClients(filterKey) {
        const grid = document.getElementById('clients-grid');
        if (!grid) return;

        const items = filterKey === 'all'
            ? clientsList
            : clientsList.filter(c => c.sector === filterKey);

        grid.innerHTML = items.map(client => `
            <div class="bg-white rounded-2xl border border-hairline p-5 text-center shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex flex-col items-center justify-between min-h-[132px]">
                <div class="w-11 h-11 rounded-xl ${client.accent} font-display font-extrabold text-sm flex items-center justify-center mb-2">
                    ${client.badge}
                </div>
                <div class="font-display font-extrabold text-sm text-ink tracking-tight leading-snug">
                    ${client.name}
                </div>
                <div class="font-mono text-[9px] uppercase tracking-widest text-muted mt-2">
                    ${client.sectorLabel}
                </div>
            </div>
        `).join('');
    }

    window.filterClients = function filterClients(filterKey) {
        renderClients(filterKey);
        document.querySelectorAll('.client-pill').forEach(btn => {
            const active = btn.getAttribute('data-client-filter') === filterKey;
            if (active) {
                btn.className = 'client-pill bg-ink text-white font-mono text-[11px] font-semibold uppercase tracking-wider px-4 py-2 rounded-full transition-colors';
            } else {
                btn.className = 'client-pill bg-white hover:bg-white/80 text-muted border border-hairline font-mono text-[11px] font-semibold uppercase tracking-wider px-4 py-2 rounded-full transition-colors';
            }
        });
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
        revealObserver.observe(el);
    });

    renderClients('all');
})();
