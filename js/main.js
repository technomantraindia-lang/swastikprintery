(function () {
    // 1. Mobile Navigation Drawer
    window.toggleMobileMenu = function toggleMobileMenu() {
        const menu = document.getElementById('mobile-menu');
        if (menu) menu.classList.toggle('hidden');
    };

    // 2. Hero Dynamic 3-Slide Controller
    const heroSlides = [
        {
            eyebrow: "01 / 03 • CORPORATE APPAREL & UNIFORMS",
            title: "Precision Apparel & Custom Print Manufacturing.",
            desc: "From combed cotton polo T-shirts and sports jerseys to fleece hoodies and dealer caps—engineered, printed, and dispatched in-house from Vadodara since 1987.",
            badge: "DIVISION 01 • IN-HOUSE STITCHING & PRINT",
            caption: "Custom Polo T-Shirts, Event Jerseys & Promotional Caps",
            img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=85",
            category: "Apparel & Uniforms"
        },
        {
            eyebrow: "02 / 03 • CUSTOMIZED BAG MANUFACTURING",
            title: "Engineered Corporate, Travel & Eco Bags.",
            desc: "In-house stitched padded laptop backpacks, executive office bags, industrial instrument cases, and custom-branded jute & cloth bags built for daily durability.",
            badge: "DIVISION 02 • CUSTOM BAG PRODUCTION",
            caption: "Padded Laptop Backpacks, Travel Duffels & Jute Totes",
            img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=85",
            category: "Customized Bags"
        },
        {
            eyebrow: "03 / 03 • IN-HOUSE COMMERCIAL PRINT LAB",
            title: "Rubber, Emboss, Digital & Vinyl Cut Excellence.",
            desc: "Multi-surface ink chemistry and high-precision pre-press deliver vibrant, wash-fast brand impressions on garments, caps, labels, and executive gift kits.",
            badge: "DIVISION 03 • MULTI-SURFACE PRINT LAB",
            caption: "High-Density Rubber, 3D Emboss & Full-Color Digital Print",
            img: "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=1200&q=85",
            category: "Commercial Printing Services"
        }
    ];

    let currentHeroIdx = 0;
    let heroSwapTimer = null;

    window.setHeroSlide = function setHeroSlide(idx) {
        currentHeroIdx = idx;
        const slide = heroSlides[idx];
        const wrapper = document.getElementById('hero-text-wrapper');
        const img = document.getElementById('hero-image');
        if (!slide || !wrapper || !img) return;

        wrapper.classList.add('is-changing');
        img.classList.add('is-changing');

        clearTimeout(heroSwapTimer);
        heroSwapTimer = setTimeout(() => {
            const eyebrowEl = document.getElementById('hero-eyebrow');
            const titleEl = document.getElementById('hero-title');
            const descEl = document.getElementById('hero-desc');
            const badgeEl = document.getElementById('hero-img-badge');
            const captionEl = document.getElementById('hero-img-caption');

            if (eyebrowEl) eyebrowEl.textContent = slide.eyebrow;
            if (titleEl) titleEl.textContent = slide.title;
            if (descEl) descEl.textContent = slide.desc;
            if (badgeEl) badgeEl.textContent = slide.badge;
            if (captionEl) captionEl.textContent = slide.caption;
            img.src = slide.img;

            wrapper.classList.remove('is-changing');
            img.classList.remove('is-changing');
        }, 220);

        for (let i = 0; i < 3; i++) {
            const bar = document.getElementById(`hero-bar-${i}`);
            const tab = document.getElementById(`hero-tab-${i}`);
            const label = tab ? tab.querySelector('span') : null;
            if (i === idx) {
                if (bar) bar.style.width = '100%';
                if (label) {
                    label.classList.remove('text-muted');
                    label.classList.add('text-ink');
                }
            } else {
                if (bar) bar.style.width = '0%';
                if (label) {
                    label.classList.remove('text-ink');
                    label.classList.add('text-muted');
                }
            }
        }
    };

    window.nextHeroSlide = function nextHeroSlide() {
        window.setHeroSlide((currentHeroIdx + 1) % heroSlides.length);
    };

    window.prevHeroSlide = function prevHeroSlide() {
        window.setHeroSlide((currentHeroIdx - 1 + heroSlides.length) % heroSlides.length);
    };

    let heroTimer = setInterval(window.nextHeroSlide, 6500);
    const heroSection = document.getElementById('top');
    if (heroSection) {
        heroSection.addEventListener('mouseenter', () => clearInterval(heroTimer));
        heroSection.addEventListener('mouseleave', () => {
            clearInterval(heroTimer);
            heroTimer = setInterval(window.nextHeroSlide, 6500);
        });
    }

    // 3. Pure Scroll-Driven Manufacturing Divisions Controller
    const divisionsData = [
        {
            tag: "DIVISION 01 // APPAREL & UNIFORMS",
            counter: "01 / 04",
            title: "Apparel & Corporate Uniforms",
            sub: "Rubber, Digital, Vinyl & Emboss Branding",
            img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85",
            preset: "Apparel & Uniforms"
        },
        {
            tag: "DIVISION 02 // CUSTOMIZED BAGS",
            counter: "02 / 04",
            title: "Customized Bag Manufacturing",
            sub: "Laptop, Office, Travel, Instrument & Jute Bags",
            img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85",
            preset: "Customized Bags"
        },
        {
            tag: "DIVISION 03 // LABELS & TEXTILES",
            counter: "03 / 04",
            title: "Garment Labels, Hang Tags & Textiles",
            sub: "Embossed Hang Tags, Woven Labels & Table Napkins",
            img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=900&q=85",
            preset: "Labels, Tags & Napkins"
        },
        {
            tag: "DIVISION 04 // CORPORATE GIFTS",
            counter: "04 / 04",
            title: "Executive Corporate Gift Sets",
            sub: "Pens, Insulated Tumblers, Diaries & Onboarding Kits",
            img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=85",
            preset: "Corporate Gift Sets"
        }
    ];

    let activeDivisionIndex = -1;
    let divisionSwapTimer = null;

    window.selectDivision = function selectDivision(index) {
        if (index === activeDivisionIndex) return;
        activeDivisionIndex = index;

        const item = divisionsData[index];
        if (!item) return;

        const imgEl = document.getElementById('div-preview-img');
        const tagEl = document.getElementById('div-preview-tag');
        const counterEl = document.getElementById('div-preview-counter');
        const titleEl = document.getElementById('div-preview-title');
        const subEl = document.getElementById('div-preview-sub');
        const ctaEl = document.getElementById('div-preview-cta');

        if (tagEl) tagEl.textContent = item.tag;
        if (counterEl) counterEl.textContent = item.counter;
        if (titleEl) titleEl.textContent = item.title;
        if (subEl) subEl.textContent = item.sub;
        if (ctaEl) ctaEl.setAttribute('onclick', `presetQuote('${item.preset}')`);

        if (imgEl && imgEl.getAttribute('src') !== item.img) {
            imgEl.classList.add('is-swapping');
            clearTimeout(divisionSwapTimer);
            divisionSwapTimer = setTimeout(() => {
                imgEl.src = item.img;
                imgEl.classList.remove('is-swapping');
            }, 160);
        }

        document.querySelectorAll('.division-row').forEach((row, idx) => {
            const num = row.querySelector('.div-index');
            const arrow = row.querySelector('.div-arrow');
            if (idx === index) {
                row.classList.add('is-active');
                if (num) {
                    num.classList.remove('text-muted');
                    num.classList.add('text-brandRed');
                }
                if (arrow) {
                    arrow.classList.remove('text-muted');
                    arrow.classList.add('text-brandRed');
                }
            } else {
                row.classList.remove('is-active');
                if (num) {
                    num.classList.remove('text-brandRed');
                    num.classList.add('text-muted');
                }
                if (arrow) {
                    arrow.classList.remove('text-brandRed');
                    arrow.classList.add('text-muted');
                }
            }
        });
    };

    // Scroll-Driven Choreography for Section 02 (#divisions)
    let divisionsTicking = false;
    function updateDivisionsOnScroll() {
        divisionsTicking = false;
        const listEl = document.getElementById('divisions-list');
        const barEl = document.getElementById('divisions-scroll-bar');
        const previewStage = document.getElementById('division-preview-stage');
        const rows = document.querySelectorAll('.division-row');

        if (!listEl || !rows.length) return;

        const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
        const focalY = viewportHeight * 0.44;
        const listRect = listEl.getBoundingClientRect();

        // Update vertical scroll-progress indicator bar
        if (barEl && listRect.height > 0) {
            const progress = Math.min(1, Math.max(0.18, (focalY - listRect.top) / listRect.height));
            barEl.style.height = `${Math.round(progress * 100)}%`;
        }

        // Subtle scroll-linked parallax on the sticky preview card (desktop)
        if (previewStage && window.innerWidth >= 1024) {
            const centerOffset = (listRect.top + listRect.height * 0.5 - viewportHeight * 0.5) * -0.025;
            const clampedShift = Math.max(-16, Math.min(16, centerOffset));
            previewStage.style.transform = `translateY(${clampedShift.toFixed(1)}px)`;
        } else if (previewStage) {
            previewStage.style.transform = 'none';
        }

        // Find the division row closest to the reading focal line and reveal rows smoothly
        let closestIndex = 0;
        let smallestDistance = Infinity;

        rows.forEach((row, idx) => {
            const rect = row.getBoundingClientRect();
            if (rect.top < viewportHeight * 0.9) {
                row.classList.add('is-visible');
            }
            const rowCenter = rect.top + rect.height * 0.5;
            const distance = Math.abs(rowCenter - focalY);
            if (distance < smallestDistance) {
                smallestDistance = distance;
                closestIndex = idx;
            }
        });

        window.selectDivision(closestIndex);
    }

    window.addEventListener('scroll', () => {
        if (!divisionsTicking) {
            window.requestAnimationFrame(updateDivisionsOnScroll);
            divisionsTicking = true;
        }
    }, { passive: true });
    window.addEventListener('resize', updateDivisionsOnScroll, { passive: true });
    updateDivisionsOnScroll();

    // 4. Printing Studio Interactive Switcher
    const printTechData = [
        {
            badge: "PROCESS 01 // ELASTOMERIC INK SYSTEM",
            title: "High-Density Rubber Printing",
            substrates: "Combed Cotton, Fleece, Pique Polos",
            durability: "80+ Industrial Wash Cycles (Crack-Free)",
            moq: "50 to 50,000+ Units",
            img: "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=1100&q=85"
        },
        {
            badge: "PROCESS 02 // DIMENSIONAL RELIEF",
            title: "3D Emboss & Puff Printing",
            substrates: "Heavy Fleece Hoodies, Sweatshirts & Hang Tags",
            durability: "Permanent Molded Depth & Texture",
            moq: "100 to 25,000+ Units",
            img: "https://images.unsplash.com/photo-1503694978374-8a2fa686963a?auto=format&fit=crop&w=1100&q=85"
        },
        {
            badge: "PROCESS 03 // FULL-SPECTRUM CMYK + WHITE",
            title: "Full-Color Digital Printing",
            substrates: "Cotton Tees, Dry-Fit Jerseys, Caps & Tote Bags",
            durability: "High-Definition Gradient & Fine Detail",
            moq: "25 to 10,000+ Units",
            img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1100&q=85"
        },
        {
            badge: "PROCESS 04 // THERMAL PLOTTER FILM",
            title: "Precision Vinyl Cut Printing",
            substrates: "Sports Jerseys, Track Wear, Caps & Nylon Bags",
            durability: "Crisp Edges & Individual Name/Numbering",
            moq: "20 to 15,000+ Units",
            img: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=1100&q=85"
        },
        {
            badge: "PROCESS 05 // STUDIO PRE-PRESS & COLOR PROOFING",
            title: "Graphics & Commercial Pre-Press",
            substrates: "Garment Labels, Corporate Stationery & Packaging",
            durability: "Pantone-Calibrated Color Consistency",
            moq: "Custom Commercial Runs",
            img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1100&q=85"
        }
    ];

    window.selectPrintTech = function selectPrintTech(idx) {
        const tech = printTechData[idx];
        if (!tech) return;

        const badgeEl = document.getElementById('ptech-badge');
        const titleEl = document.getElementById('ptech-title');
        const subEl = document.getElementById('ptech-substrates');
        const durEl = document.getElementById('ptech-durability');
        const moqEl = document.getElementById('ptech-moq');
        const imgEl = document.getElementById('ptech-img');

        if (badgeEl) badgeEl.textContent = tech.badge;
        if (titleEl) titleEl.textContent = tech.title;
        if (subEl) subEl.textContent = tech.substrates;
        if (durEl) durEl.textContent = tech.durability;
        if (moqEl) moqEl.textContent = tech.moq;
        if (imgEl) imgEl.src = tech.img;

        for (let i = 0; i < 5; i++) {
            const btn = document.getElementById(`ptech-${i}`);
            if (!btn) continue;
            const heading = btn.querySelector('span');
            if (i === idx) {
                btn.className = "w-full text-left p-5 rounded-xl bg-white/10 border-l-4 border-brandRed transition-all";
                if (heading) {
                    heading.classList.remove('text-slate-200');
                    heading.classList.add('text-white');
                }
            } else {
                btn.className = "w-full text-left p-5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border-l-4 border-transparent transition-all";
                if (heading) {
                    heading.classList.remove('text-white');
                    heading.classList.add('text-slate-200');
                }
            }
        }
    };

    // 5. Quote Preset & WhatsApp Builder
    window.presetQuote = function presetQuote(category) {
        const select = document.getElementById('q-category');
        if (select) select.value = category;
    };

    window.sendWhatsAppQuote = function sendWhatsAppQuote() {
        const nameEl = document.getElementById('q-name');
        const companyEl = document.getElementById('q-company');
        const catEl = document.getElementById('q-category');
        const qtyEl = document.getElementById('q-qty');
        const printEl = document.getElementById('q-print');
        const notesEl = document.getElementById('q-notes');

        const name = (nameEl && nameEl.value.trim()) || "Prospective Buyer";
        const company = (companyEl && companyEl.value.trim()) || "N/A";
        const category = (catEl && catEl.value) || "Apparel & Uniforms";
        const qty = (qtyEl && qtyEl.value.trim()) || "To be discussed";
        const print = (printEl && printEl.value) || "Recommend Best Option";
        const notes = (notesEl && notesEl.value.trim()) || "Please share catalog and bulk pricing.";

        const msg = `Hello Swastik Printery,%0A%0AI would like a bulk quote:%0A• Name: ${encodeURIComponent(name)}%0A• Company: ${encodeURIComponent(company)}%0A• Division: ${encodeURIComponent(category)}%0A• Quantity: ${encodeURIComponent(qty)}%0A• Print Style: ${encodeURIComponent(print)}%0A• Notes: ${encodeURIComponent(notes)}`;
        window.open(`https://wa.me/919824324331?text=${msg}`, '_blank', 'noopener,noreferrer');
    };

    window.handleFormSubmit = function handleFormSubmit(e) {
        e.preventDefault();
        const nameEl = document.getElementById('q-name');
        const catEl = document.getElementById('q-category');
        const qtyEl = document.getElementById('q-qty');
        const box = document.getElementById('quote-feedback');
        const text = document.getElementById('quote-feedback-text');

        const name = (nameEl && nameEl.value.trim()) || "Client";
        const category = (catEl && catEl.value) || "Custom Order";
        const qty = (qtyEl && qtyEl.value.trim()) || "Bulk";

        if (text && box) {
            text.textContent = `Thank you, ${name}. Your inquiry for ${category} (${qty}) is ready—our Vadodara production desk (+91 98243 24331) will follow up shortly, or click "Send Directly via WhatsApp" for instant chat.`;
            box.classList.remove('hidden');
        }
    };

    // 6. Scroll-Triggered IntersectionObserver Animations
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
        revealObserver.observe(el);
    });

    // 7. Pure Scroll-Driven 5-Stage Production Conveyor Controller (Section 07)
    const workflowStagesData = [
        {
            pill: "01 / 05 • DESIGN & ARTWORK",
            stepLabel: "STAGE 01 // PRE-PRODUCTION",
            sla: "TURNAROUND: 24–48 HRS PROOF APPROVAL",
            title: "Design, Vectorization & Pantone Proofing",
            desc: "Our in-house graphic designers convert client logos into production-ready vector separations, calibrate exact Pantone shade matches, and share realistic digital garment or bag mockups before a single meter of fabric is cut.",
            qc: "Client Sign-Off on Digital & Physical Swatch",
            imgTag: "IN-HOUSE VADODARA DESIGN DESK",
            img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=85"
        },
        {
            pill: "02 / 05 • PRE-PRESS & CUT",
            stepLabel: "STAGE 02 // FABRIC & SCREEN PREP",
            sla: "PRECISION: CAD PATTERN & MESH EXPOSURE",
            title: "Pre-Press Exposure & Precision Panel Cutting",
            desc: "High-mesh silk screens are exposed in-house alongside computer-plotted vinyl films while combed cotton, dry-fit polyester, or heavy-denier bag fabrics are graded and cut to exact size ratios.",
            qc: "GSM Weight Verification & Pattern Tolerance Check",
            imgTag: "PRE-PRESS & CUTTING FLOOR",
            img: "https://images.unsplash.com/photo-1503694978374-8a2fa686963a?auto=format&fit=crop&w=900&q=85"
        },
        {
            pill: "03 / 05 • MULTI-TECH PRINTING",
            stepLabel: "STAGE 03 // SURFACE BRANDING",
            sla: "CURING: INDUSTRIAL TUNNEL HEAT-SET",
            title: "Rubber, Emboss, Digital & Vinyl Surface Printing",
            desc: "Cut panels and caps move directly onto our multi-station printing lines where elastomeric rubber inks, 3D emboss dies, digital transfers, or thermal vinyls are applied and heat-cured for 80+ wash durability.",
            qc: "Rub-Fastness & Adhesion Cure Test",
            imgTag: "MULTI-TECH PRINTING LINE",
            img: "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=900&q=85"
        },
        {
            pill: "04 / 05 • STITCHING & TAGS",
            stepLabel: "STAGE 04 // ASSEMBLY & BRANDING",
            sla: "FINISHING: WOVEN LABELS & HANG TAGS",
            title: "Industrial Stitching, Custom Labels & Steam Finishing",
            desc: "Printed panels are assembled on high-speed lockstitch and flatlock machines, fitted with custom woven neck labels, embossed brand hang tags, reinforced bag zippers, and finished with industrial steam pressing.",
            qc: "Seam Strength & Label Alignment Audit",
            imgTag: "STITCHING & LABELING UNIT",
            img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=900&q=85"
        },
        {
            pill: "05 / 05 • QC & DISPATCH",
            stepLabel: "STAGE 05 // FINAL INSPECTION & LOGISTICS",
            sla: "DELIVERY: PAN-INDIA & EXPORT READY",
            title: "Final Quality Audit, Size Sorting & On-Time Dispatch",
            desc: "Every garment, bag, and gift kit undergoes piece-by-piece thread trimming, stain inspection, size-ratio bundling, and moisture-safe carton packing for tracked pan-India or international export dispatch.",
            qc: "100% Piece-by-Piece Final Inspection Sign-Off",
            imgTag: "DISPATCH & EXPORT PACKAGING",
            img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85"
        }
    ];

    let activeWfIndex = -1;
    let wfSwapTimer = null;

    window.selectWorkflowStep = function selectWorkflowStep(index) {
        if (index === activeWfIndex) return;
        activeWfIndex = index;

        const stage = workflowStagesData[index];
        if (!stage) return;

        const pillEl = document.getElementById('wf-pill-indicator');
        const stepEl = document.getElementById('wf-detail-step');
        const slaEl = document.getElementById('wf-detail-sla');
        const titleEl = document.getElementById('wf-detail-title');
        const descEl = document.getElementById('wf-detail-desc');
        const qcEl = document.getElementById('wf-detail-qc');
        const imgTagEl = document.getElementById('wf-img-tag');
        const imgEl = document.getElementById('wf-stage-img');

        if (pillEl) pillEl.textContent = stage.pill;
        if (stepEl) stepEl.textContent = stage.stepLabel;
        if (slaEl) slaEl.textContent = stage.sla;
        if (titleEl) titleEl.textContent = stage.title;
        if (descEl) descEl.textContent = stage.desc;
        if (qcEl) qcEl.textContent = stage.qc;
        if (imgTagEl) imgTagEl.textContent = stage.imgTag;

        if (imgEl && imgEl.getAttribute('src') !== stage.img) {
            imgEl.classList.add('is-swapping');
            clearTimeout(wfSwapTimer);
            wfSwapTimer = setTimeout(() => {
                imgEl.src = stage.img;
                imgEl.classList.remove('is-swapping');
            }, 150);
        }

        document.querySelectorAll('.workflow-node').forEach((node, idx) => {
            node.classList.toggle('is-active', idx === index);
            node.classList.toggle('is-completed', idx < index);
        });
    };

    let wfTicking = false;
    function syncWorkflowOnScroll() {
        wfTicking = false;
        const wfSection = document.getElementById('workflow');
        const lineEl = document.getElementById('wf-progress-line');
        const nodes = document.querySelectorAll('.workflow-node');
        if (!wfSection || !nodes.length) return;

        const rect = wfSection.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight;

        // Map natural viewport passage of #workflow from entering bottom (0.82*vh) to passing top (0.12*vh)
        const startTrigger = vh * 0.82;
        const endTrigger = vh * 0.12;
        const totalTravel = (startTrigger - endTrigger) + rect.height * 0.35;
        const currentTravel = startTrigger - rect.top;
        const ratio = Math.min(1, Math.max(0, currentTravel / totalTravel));

        if (lineEl) {
            const linePct = 4 + ratio * 92;
            lineEl.style.width = `${linePct.toFixed(1)}%`;
        }

        const stageIdx = Math.min(
            workflowStagesData.length - 1,
            Math.floor(ratio * workflowStagesData.length)
        );
        window.selectWorkflowStep(stageIdx);
    }

    window.addEventListener('scroll', () => {
        if (!wfTicking) {
            window.requestAnimationFrame(syncWorkflowOnScroll);
            wfTicking = true;
        }
    }, { passive: true });
    window.addEventListener('resize', syncWorkflowOnScroll, { passive: true });
    syncWorkflowOnScroll();
})();
