document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            this.classList.toggle('active');
            const expanded = nav.classList.contains('active');
            this.setAttribute('aria-expanded', expanded);
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                    
                    if (nav.classList.contains('active')) {
                        nav.classList.remove('active');
                        if (mobileMenuToggle) {
                            mobileMenuToggle.classList.remove('active');
                            mobileMenuToggle.setAttribute('aria-expanded', 'false');
                        }
                    }
                }
            }
            
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('section[id]').forEach(section => {
        observer.observe(section);
    });

    const dummyAspirations = [
        { id: 'SW-SIM-0001', category: 'Infrastruktur Lingkungan', title: 'Usulan perbaikan fasilitas jalan lingkungan', area: 'Sukolilo', description: 'Contoh masukan untuk kebutuhan fasilitas lingkungan yang lebih baik untuk akses masyarakat.', status: 'Dalam Pembahasan', support: 24, isDummy: true },
        { id: 'SW-SIM-0002', category: 'Kebersihan & Persampahan', title: 'Penambahan tempat sampah di area publik', area: 'Gubeng', description: 'Contoh usulan penambahan fasilitas tempat sampah untuk menjaga kebersihan lingkungan.', status: 'Menunggu Verifikasi', support: 18, isDummy: true },
        { id: 'SW-SIM-0003', category: 'Fasilitas Umum', title: 'Revitalisasi taman lingkungan RT', area: 'Rungkut', description: 'Contoh aspirasi yang telah selesai sebagai ilustrasi tahapan akhir dalam simulasi.', status: 'Selesai Contoh', support: 42, isDummy: true },
        { id: 'SW-SIM-0004', category: 'Ruang Terbuka & Lingkungan', title: 'Usulan penanaman pohon di jalur pedestrian', area: 'Wonokromo', description: 'Contoh gagasan peningkatan ruang hijau untuk kualitas lingkungan yang lebih baik.', status: 'Menunggu Verifikasi', support: 31, isDummy: true },
        { id: 'SW-SIM-0005', category: 'Transportasi', title: 'Peningkatan frekuensi angkutan umum', area: 'Tegalsari', description: 'Contoh masukan untuk peningkatan layanan transportasi publik yang lebih baik.', status: 'Dalam Pembahasan', support: 56, isDummy: true },
        { id: 'SW-SIM-0006', category: 'Pelayanan Publik', title: 'Digitalisasi layanan administrasi kecamatan', area: 'Tambaksari', description: 'Contoh saran peningkatan kualitas pelayanan publik melalui teknologi digital.', status: 'Menunggu Verifikasi', support: 38, isDummy: true }
    ];

    let aspirations = [...dummyAspirations];
    let aspirationCounter = 7;

    function getStatusClass(status) {
        switch (status) {
            case 'Menunggu Verifikasi': return 'status-verify';
            case 'Dalam Pembahasan': return 'status-process';
            case 'Selesai Contoh': return 'status-done';
            default: return 'status-verify';
        }
    }

    function renderAspirations(filter = 'all') {
        const grid = document.getElementById('aspirationsGrid');
        const emptyState = document.getElementById('emptyAspirations');
        
        if (!grid) return;

        const filtered = filter === 'all' 
            ? aspirations 
            : aspirations.filter(a => a.category === filter);

        if (filtered.length === 0) {
            grid.innerHTML = '';
            grid.hidden = true;
            if (emptyState) emptyState.hidden = false;
            return;
        }

        grid.hidden = false;
        if (emptyState) emptyState.hidden = true;

        grid.innerHTML = filtered.map(a => `
            <div class="aspiration-card" data-id="${a.id}">
                <div class="aspiration-header">
                    <span class="aspiration-category">${a.category}</span>
                    <span class="aspiration-status ${getStatusClass(a.status)}">${a.status}</span>
                </div>
                <h3 class="aspiration-title">${escapeHtml(a.title)}</h3>
                <p class="aspiration-desc">${escapeHtml(a.description)}</p>
                <div class="aspiration-meta">
                    <span class="aspiration-area">Wilayah: ${a.area || 'Tidak ditentukan'}</span>
                    <button type="button" class="aspiration-support-btn" data-id="${a.id}" aria-label="Dukung aspirasi ini">
                        ❤️ <span class="support-count">${a.support}</span> dukungan
                    </button>
                </div>
                <span class="aspiration-code">${a.id}</span>
            </div>
        `).join('');

        document.querySelectorAll('.aspiration-support-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.dataset.id;
                const aspiration = aspirations.find(a => a.id === id);
                if (aspiration) {
                    aspiration.support++;
                    this.querySelector('.support-count').textContent = aspiration.support;
                }
            });
        });
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            renderAspirations(this.dataset.category);
        });
    });

    renderAspirations();

    const form = document.getElementById('aspirationForm');
    const successModal = document.getElementById('successModal');
    const modalCode = document.getElementById('modalCode');
    const modalSummary = document.getElementById('modalSummary');
    const newAspirationBtn = document.getElementById('newAspiration');
    const closeModalBtn = document.getElementById('closeModal');

    function validateField(field) {
        const errorElement = document.getElementById(`${field.id}Error`);
        let isValid = true;

        if (field.hasAttribute('required')) {
            if (field.type === 'checkbox') {
                isValid = field.checked;
            } else {
                isValid = field.value.trim() !== '';
            }
        }

        if (!isValid) {
            field.classList.add('error');
            if (errorElement) {
                errorElement.classList.add('show');
            }
        } else {
            field.classList.remove('error');
            if (errorElement) {
                errorElement.classList.remove('show');
            }
        }

        return isValid;
    }

    if (form) {
        const requiredFields = form.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            field.addEventListener('blur', function() {
                validateField(this);
            });

            field.addEventListener('input', function() {
                if (this.classList.contains('error')) {
                    validateField(this);
                }
            });

            if (field.type === 'checkbox') {
                field.addEventListener('change', function() {
                    validateField(this);
                });
            }
        });

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isFormValid = true;
            requiredFields.forEach(field => {
                if (!validateField(field)) {
                    isFormValid = false;
                }
            });

            if (!isFormValid) {
                const firstError = form.querySelector('.error');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    firstError.focus();
                }
                return;
            }

            const code = `SW-SIM-${String(aspirationCounter).padStart(4, '0')}`;
            
            const newAspiration = {
                id: code,
                category: document.getElementById('category').value,
                title: document.getElementById('title').value.trim(),
                area: document.getElementById('area').value || 'Tidak ditentukan',
                description: document.getElementById('description').value.trim(),
                status: 'Menunggu Verifikasi',
                support: 0,
                isDummy: true
            };
            
            aspirations.unshift(newAspiration);
            aspirationCounter++;

            modalCode.textContent = code;
            if (modalSummary) {
                modalSummary.innerHTML = `
                    <div class="modal-summary-content">
                        <p><strong>Kategori:</strong> ${escapeHtml(newAspiration.category)}</p>
                        <p><strong>Judul:</strong> ${escapeHtml(newAspiration.title)}</p>
                        <p><strong>Wilayah:</strong> ${escapeHtml(newAspiration.area)}</p>
                    </div>
                `;
            }

            successModal.classList.add('show');
            document.body.style.overflow = 'hidden';
        });

        form.addEventListener('reset', function() {
            const errors = form.querySelectorAll('.form-error.show');
            errors.forEach(error => error.classList.remove('show'));
            
            const errorFields = form.querySelectorAll('.error');
            errorFields.forEach(field => field.classList.remove('error'));
        });
    }

    if (newAspirationBtn) {
        newAspirationBtn.addEventListener('click', function() {
            successModal.classList.remove('show');
            document.body.style.overflow = '';
            form.reset();
            const errors = form.querySelectorAll('.form-error.show');
            errors.forEach(error => error.classList.remove('show'));
            const errorFields = form.querySelectorAll('.error');
            errorFields.forEach(field => field.classList.remove('error'));
            
            renderAspirations();
            form.scrollIntoView({ behavior: 'smooth' });
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function() {
            successModal.classList.remove('show');
            document.body.style.overflow = '';
            form.reset();
            const errors = form.querySelectorAll('.form-error.show');
            errors.forEach(error => error.classList.remove('show'));
            const errorFields = form.querySelectorAll('.error');
            errorFields.forEach(field => field.classList.remove('error'));
            
            renderAspirations();
            
            const beranda = document.getElementById('beranda');
            if (beranda) {
                beranda.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    successModal.addEventListener('click', function(e) {
        if (e.target === successModal) {
            successModal.classList.remove('show');
            document.body.style.overflow = '';
        }
    });

    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });
            
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
});
