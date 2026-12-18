(function () {
    window.toggleMobileMenu = function toggleMobileMenu() {
        const menu = document.getElementById('mobile-menu');
        if (menu) menu.classList.toggle('hidden');
    };

    const galleryItems = [
        {
            id: "g1",
            category: "apparel",
            title: "Corporate Pique Polo T-Shirts",
            img: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1200&q=85"
        },
        {
            id: "g2",
            category: "apparel",
            title: "Multi-Color Promotional Caps",
            img: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=1200&q=85"
        },
        {
            id: "g3",
            category: "bags",
            title: "Padded Laptop Backpacks",
            img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=85"
        },
        {
            id: "g4",
            category: "print",
            title: "High-Density Rubber & Digital Print",
            img: "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=1200&q=85"
        },
        {
            id: "g5",
            category: "apparel",
            title: "Round-Neck Event & Marathon Tees",
            img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=85"
        },
        {
            id: "g6",
            category: "bags",
            title: "Executive Messenger & Travel Bags",
            img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=85"
        },
        {
            id: "g7",
            category: "print",
            title: "Embossed Hang Tags & Woven Labels",
            img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=85"
        },
        {
            id: "g8",
            category: "gifts",
            title: "Employee Onboarding Gift Sets",
            img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=85"
        },
        {
            id: "g9",
            category: "print",
            title: "Pre-Press & Screen Exposure Studio",
            img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=85"
        }
    ];

    let isZoomed = false;

    function applyZoomState() {
        const imgEl = document.getElementById('lb-img');
        const btnEl = document.getElementById('lb-zoom-btn');
        if (!imgEl) return;

        if (isZoomed) {
            imgEl.style.transform = 'scale(1.65)';
            imgEl.classList.remove('cursor-zoom-in');
            imgEl.classList.add('cursor-zoom-out');
            if (btnEl) btnEl.textContent = 'Zoom Out -';
        } else {
            imgEl.style.transform = 'scale(1)';
            imgEl.classList.remove('cursor-zoom-out');
            imgEl.classList.add('cursor-zoom-in');
            if (btnEl) btnEl.textContent = 'Zoom In +';
        }
    }

    function renderGallery(filterKey) {
        const grid = document.getElementById('gallery-grid');
        if (!grid) return;

        const items = filterKey === 'all'
            ? galleryItems
            : galleryItems.filter(g => g.category === filterKey);

        grid.innerHTML = items.map(item => `
            <div onclick="openLightbox('${item.id}')" class="group cursor-pointer rounded-2xl overflow-hidden bg-white border border-hairline shadow-sm hover:shadow-xl transition-all duration-300 aspect-[4/3]">
                <img src="${item.img}"
                     onerror="this.src='https://placehold.co/800x600/F7F5F2/0F172A?text=${encodeURIComponent(item.title)}'"
                     alt="${item.title}"
                     class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
            </div>
        `).join('');
    }

    window.filterGallery = function filterGallery(filterKey) {
        renderGallery(filterKey);
        document.querySelectorAll('.gallery-pill').forEach(btn => {
            const active = btn.getAttribute('data-gallery-filter') === filterKey;
            if (active) {
                btn.className = 'gallery-pill bg-ink text-white font-mono text-[11px] font-semibold uppercase tracking-wider px-4 py-2 rounded-full transition-colors';
            } else {
                btn.className = 'gallery-pill bg-white hover:bg-white/80 text-muted border border-hairline font-mono text-[11px] font-semibold uppercase tracking-wider px-4 py-2 rounded-full transition-colors';
            }
        });
    };

    window.openLightbox = function openLightbox(id) {
        const item = galleryItems.find(g => g.id === id);
        const modal = document.getElementById('gallery-lightbox');
        const imgEl = document.getElementById('lb-img');
        if (!item || !modal || !imgEl) return;

        isZoomed = false;
        applyZoomState();

        imgEl.src = item.img;
        imgEl.alt = item.title;

        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    };

    window.toggleZoom = function toggleZoom() {
        isZoomed = !isZoomed;
        applyZoomState();
    };

    window.closeLightbox = function closeLightbox() {
        const modal = document.getElementById('gallery-lightbox');
        if (modal) modal.classList.add('hidden');
        isZoomed = false;
        applyZoomState();
        document.body.style.overflow = '';
    };

    const lbEl = document.getElementById('gallery-lightbox');
    if (lbEl) {
        lbEl.addEventListener('click', (e) => {
            if (e.target === lbEl) window.closeLightbox();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') window.closeLightbox();
    });

    renderGallery('all');
})();
