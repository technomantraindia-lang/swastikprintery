(function () {
    window.toggleMobileMenu = function toggleMobileMenu() {
        const menu = document.getElementById('mobile-menu');
        if (menu) menu.classList.toggle('hidden');
    };

    const productsCatalog = [
        {
            id: "polo-tshirts",
            category: "apparel",
            division: "APPAREL & UNIFORMS",
            title: "Corporate Polo T-Shirts",
            summary: "Combed cotton pique • Bio-wash finish • Collar-tipped & custom placket options for staff & dealers.",
            materials: "220–260 GSM Cotton Pique, Poly-Cotton",
            print: "High-Density Rubber, Embroidery, Digital",
            moq: "50 Pieces",
            apps: "Corporate Uniforms, Dealer Meets, Trade Shows",
            img: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=85",
            quoteCategory: "Apparel & Uniforms"
        },
        {
            id: "event-round-neck",
            category: "apparel",
            division: "APPAREL & UNIFORMS",
            title: "Round-Neck Event Tees",
            summary: "Single jersey combed cotton • Soft handfeel • Ideal for marathons, college fests & product launches.",
            materials: "160–200 GSM Single Jersey Cotton",
            print: "Rubber Print, Full-Color Digital, Vinyl",
            moq: "50 Pieces",
            apps: "Promotional Campaigns, Events, Brand Activations",
            img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",
            quoteCategory: "Apparel & Uniforms"
        },
        {
            id: "sports-jerseys",
            category: "apparel",
            division: "APPAREL & UNIFORMS",
            title: "Sports Jerseys & Track Wear",
            summary: "Breathable dry-fit polyester • Sweat-wicking mesh • Individual player name & numbering support.",
            materials: "140–180 GSM Dry-Fit & Honeycomb Mesh",
            print: "Precision Vinyl Cut, Sublimation, Digital",
            moq: "25 Pieces",
            apps: "Corporate Tournaments, Clubs, Fitness Teams",
            img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85",
            quoteCategory: "Apparel & Uniforms"
        },
        {
            id: "fleece-hoodies",
            category: "apparel",
            division: "APPAREL & UNIFORMS",
            title: "Fleece Hoodies & Jackets",
            summary: "Heavyweight brushed fleece • Pullover & zip-up styles • Dimensional 3D puff or rubber branding.",
            materials: "300–360 GSM Cotton Fleece, Loopknit",
            print: "3D Emboss & Puff, High-Density Rubber",
            moq: "50 Pieces",
            apps: "Winter Uniforms, Campus Merch, Tech Teams",
            img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=85",
            quoteCategory: "Apparel & Uniforms"
        },
        {
            id: "promotional-caps",
            category: "apparel",
            division: "APPAREL & UNIFORMS",
            title: "Dealer & Promotional Caps",
            summary: "5-panel & 6-panel cotton twill • Adjustable Velcro/buckle strap • Multi-color front & visor print.",
            materials: "Heavy Cotton Twill, Polyester Mesh",
            print: "Multi-Color Screen, Vinyl Cut, Embroidery",
            moq: "100 Pieces",
            apps: "Paint & Agro Dealers, Outdoor Events, Logistics",
            img: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=85",
            quoteCategory: "Apparel & Uniforms"
        },
        {
            id: "laptop-backpacks",
            category: "bags",
            division: "CUSTOMIZED BAGS",
            title: "Padded Laptop Backpacks",
            summary: "In-house stitched heavy-denier fabric • Cushioned laptop sleeve • Reinforced zippers & padded straps.",
            materials: "1680D Ballistic Nylon, Coated Polyester",
            print: "Screen Print, Embossed Patch, Vinyl",
            moq: "50 Pieces",
            apps: "Employee Onboarding, Conferences, Field Teams",
            img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",
            quoteCategory: "Customized Bags"
        },
        {
            id: "executive-office-bags",
            category: "bags",
            division: "CUSTOMIZED BAGS",
            title: "Executive Office & Travel Bags",
            summary: "Structured messenger bags & travel duffels • Custom compartments • Export-grade hardware & stitching.",
            materials: "Matte Polyester, PU Leatherette, Canvas",
            print: "Heat-Transfer Vinyl, Metal Badge, Screen",
            moq: "50 Pieces",
            apps: "Sales Force Kits, Executive Travel, Pharma Reps",
            img: "https://images.unsplash.com/photo-1531938716357-224c16b5ace3?auto=format&fit=crop&w=900&q=85",
            quoteCategory: "Customized Bags"
        },
        {
            id: "jute-cloth-bags",
            category: "bags",
            division: "CUSTOMIZED BAGS",
            title: "Laminated Jute & Cloth Totes",
            summary: "Eco-friendly laminated jute & heavy canvas totes • Gusseted base • Bold multi-color brand print.",
            materials: "Laminated Jute, 10–14 oz Cotton Canvas",
            print: "Pigment Screen Print, Digital Transfer",
            moq: "100 Pieces",
            apps: "Retail Packaging, Exhibitions, Grocery & Agro",
            img: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=85",
            quoteCategory: "Customized Bags"
        },
        {
            id: "hang-tags-labels",
            category: "labels",
            division: "LABELS & TEXTILES",
            title: "Embossed Hang Tags & Labels",
            summary: "Die-cut brand hang tags, satin wash-care labels & woven neck tags • Pantone-calibrated pre-press.",
            materials: "350–450 GSM Art Card, Satin, Damask Woven",
            print: "Offset CMYK, 3D Emboss, Foil Stamping",
            moq: "1,000 Pieces",
            apps: "Garment Brands, Export Apparel, Retail Bags",
            img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=900&q=85",
            quoteCategory: "Labels, Tags & Napkins"
        },
        {
            id: "table-napkins",
            category: "labels",
            division: "LABELS & TEXTILES",
            title: "Custom Printed Table Napkins",
            summary: "Hospitality & event cotton napkins • Crisp corner logo branding • Industrial wash-fast inks.",
            materials: "100% Cotton Casement & Twill Weave",
            print: "Wash-Fast Screen & Pigment Printing",
            moq: "200 Pieces",
            apps: "Hotels, Banquets, Corporate Dining, Events",
            img: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=900&q=85",
            quoteCategory: "Labels, Tags & Napkins"
        },
        {
            id: "onboarding-gift-kits",
            category: "gifts",
            division: "CORPORATE GIFT SETS",
            title: "Executive Onboarding Gift Sets",
            summary: "Curated welcome boxes with diary, metal pen, insulated flask & branded bag in custom rigid box.",
            materials: "PU Leatherette Diary, SS304 Flask, Metal Pen",
            print: "Laser Engraving, UV Digital, Foil Emboss",
            moq: "25 Kits",
            apps: "Employee Joining Kits, Annual General Meetings",
            img: "https://images.unsplash.com/photo-1544654203-c23203328adf?auto=format&fit=crop&w=900&q=85",
            quoteCategory: "Corporate Gift Sets"
        },
        {
            id: "promotional-umbrellas",
            category: "gifts",
            division: "PROMOTIONAL & GIFT ITEMS",
            title: "Corporate & Promotional Umbrellas",
            summary: "2-fold, 3-fold & golf umbrellas • UV-coated pongee canopy • Multi-panel screen & digital logo branding.",
            materials: "190T Pongee / Nylon Fabric, Fiberglass & Steel Ribs",
            print: "Multi-Color Screen Print, Heat-Transfer Vinyl",
            moq: "50 Pieces",
            apps: "Monsoon Dealer Schemes, Corporate Gifting, Outdoor Events",
            img: "https://images.unsplash.com/photo-1517398629-9d24ea1f4f94?auto=format&fit=crop&w=900&q=85",
            quoteCategory: "Custom Umbrellas"
        },
        {
            id: "commercial-print-finishes",
            category: "apparel",
            division: "IN-HOUSE PRINT LAB",
            title: "Job-Work Surface Printing",
            summary: "Dedicated job-work printing on client-supplied garments, panels, and bags using 5 surface techs.",
            materials: "Cotton, Fleece, Polyester, Nylon, Jute",
            print: "Rubber, 3D Emboss, Digital, Vinyl Cut",
            moq: "50 Pieces",
            apps: "Apparel Exporters, Brand Merchandisers, Agencies",
            img: "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=900&q=85",
            quoteCategory: "Commercial Printing Services"
        }
    ];

    function renderProducts(filterKey) {
        const grid = document.getElementById('products-grid');
        if (!grid) return;

        const items = filterKey === 'all'
            ? productsCatalog
            : productsCatalog.filter(p => p.category === filterKey);

        grid.innerHTML = items.map(item => `
            <article class="bg-white/95 hover:bg-white border border-hairline rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div>
                    <div class="rounded-xl overflow-hidden bg-stoneBg aspect-[4/3] mb-4 editorial-zoom">
                        <img src="${item.img}"
                             onerror="this.src='https://placehold.co/800x600/F7F5F2/0F172A?text=${encodeURIComponent(item.title)}'"
                             alt="${item.title}"
                             class="w-full h-full object-cover">
                    </div>
                    <h2 class="font-display font-bold text-lg text-ink leading-snug">
                        ${item.title}
                    </h2>
                    <p class="text-xs text-muted leading-relaxed mt-1.5">
                        ${item.summary}
                    </p>
                </div>
                <div class="pt-4 mt-3">
                    <button type="button" onclick="openProductDetail('${item.id}')" class="font-mono text-xs font-semibold text-brandRed hover:text-brandRedDark inline-flex items-center gap-1 transition-colors">
                        View details &rarr;
                    </button>
                </div>
            </article>
        `).join('');
    }

    window.filterProducts = function filterProducts(filterKey) {
        renderProducts(filterKey);
        document.querySelectorAll('.filter-pill').forEach(btn => {
            const active = btn.getAttribute('data-filter') === filterKey;
            if (active) {
                btn.className = 'filter-pill bg-ink text-white font-mono text-[11px] font-semibold uppercase tracking-wider px-4 py-2 rounded-full transition-colors';
            } else {
                btn.className = 'filter-pill bg-white hover:bg-white/80 text-muted border border-hairline font-mono text-[11px] font-semibold uppercase tracking-wider px-4 py-2 rounded-full transition-colors';
            }
        });
    };

    window.openProductDetail = function openProductDetail(productId) {
        const item = productsCatalog.find(p => p.id === productId);
        const modal = document.getElementById('product-modal');
        if (!item || !modal) return;

        document.getElementById('modal-division').textContent = item.division;
        document.getElementById('modal-title').textContent = item.title;
        document.getElementById('modal-summary').textContent = item.summary;
        document.getElementById('modal-materials').textContent = item.materials;
        document.getElementById('modal-print').textContent = item.print;
        document.getElementById('modal-moq').textContent = item.moq;
        document.getElementById('modal-apps').textContent = item.apps;

        const imgEl = document.getElementById('modal-img');
        imgEl.src = item.img;
        imgEl.alt = item.title;

        const waMsg = encodeURIComponent(`Hello Swastik Printery, I would like a bulk quote for: ${item.title} (MOQ: ${item.moq}).`);
        document.getElementById('modal-wa-link').href = `https://wa.me/919824324331?text=${waMsg}`;
        document.getElementById('modal-quote-link').href = `index.html#quote`;

        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    };

    window.closeProductDetail = function closeProductDetail() {
        const modal = document.getElementById('product-modal');
        if (modal) modal.classList.add('hidden');
        document.body.style.overflow = '';
    };

    const modalEl = document.getElementById('product-modal');
    if (modalEl) {
        modalEl.addEventListener('click', (e) => {
            if (e.target === modalEl) window.closeProductDetail();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') window.closeProductDetail();
    });

    renderProducts('all');
})();
