/**
 * Main Application Script
 * Handles: navigation, theme toggle, typing animation, content rendering,
 * project filtering, blog search, scroll effects, contact form, visitor count
 */

// ==================== DOM Ready ====================
document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initTheme();
    initI18n();
    initTypingEffect();
    initScrollEffects();
    initSmoothScroll();
    initBackToTop();
    initProjectFilters();
    initBlogSearch();
    initContactForm();
    initVisitorCount();
    initStatCounters();
    loadAvatarFromGitHub();
    renderSkills();
    renderProjects();
    renderExperience();
    renderBlog();

    // Apply initial language (must come after all renders)
    applyLanguage();
    updateLangToggle();

    // Init AOS
    AOS.init({
        duration: 800,
        once: true,
        offset: 100,
        easing: 'ease-out-cubic',
    });
});

// ==================== Loader ====================
function initLoader() {
    window.addEventListener('load', () => {
        setTimeout(() => {
            document.getElementById('loader')?.classList.add('hidden');
        }, 500);
    });
    // Fallback: hide loader after 3s
    setTimeout(() => {
        document.getElementById('loader')?.classList.add('hidden');
    }, 3000);
}

// ==================== Theme Toggle ====================
function initTheme() {
    const savedTheme = localStorage.getItem('site-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    document.getElementById('themeToggle')?.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('site-theme', next);
        updateThemeIcon(next);
    });
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('#themeToggle i');
    if (icon) {
        icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

// ==================== i18n Init ====================
function initI18n() {
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            const newLang = currentLang === 'zh-CN' ? 'en' : 'zh-CN';
            switchLang(newLang);
        });
    }
}

// ==================== Typing Effect ====================
let typingInterval = null;

function initTypingEffect() {
    updateTypingTexts();
}

function updateTypingTexts() {
    const texts = t('typing_texts');
    if (!Array.isArray(texts)) return;
    const el = document.getElementById('typedText');
    if (!el) return;

    // Clear existing interval
    if (typingInterval) {
        clearInterval(typingInterval);
        typingInterval = null;
    }

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isPaused = false;

    function type() {
        const currentText = texts[textIndex];
        if (!currentText) return;

        if (isPaused) {
            isPaused = false;
            isDeleting = true;
            typingInterval = setTimeout(type, 2000);
            return;
        }

        if (isDeleting) {
            el.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            if (charIndex <= 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typingInterval = setTimeout(type, 500);
                return;
            }
            typingInterval = setTimeout(type, 40);
        } else {
            el.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            if (charIndex >= currentText.length) {
                isPaused = true;
                typingInterval = setTimeout(type, 2000);
                return;
            }
            typingInterval = setTimeout(type, 80);
        }
    }

    type();
}

// ==================== Scroll Effects ====================
function initScrollEffects() {
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');
    const navLinks = document.getElementById('navLinks');
    const hamburger = document.getElementById('hamburger');

    // Scroll event
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Navbar background
        if (currentScroll > 50) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }

        // Back to top button
        if (currentScroll > 500) {
            backToTop?.classList.add('visible');
        } else {
            backToTop?.classList.remove('visible');
        }

        // Active nav link
        updateActiveNavLink(currentScroll);

        lastScroll = currentScroll;
    });

    // Hamburger menu
    hamburger?.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks?.classList.toggle('open');
    });

    // Close menu on link click
    navLinks?.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger?.classList.remove('active');
            navLinks?.classList.remove('open');
        });
    });
}

function updateActiveNavLink(scrollY) {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = 'hero';
    sections.forEach(section => {
        const top = section.offsetTop - 120;
        const bottom = top + section.offsetHeight;
        if (scrollY >= top && scrollY < bottom) {
            current = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
}

// ==================== Smooth Scroll ====================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            const href = anchor.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ==================== Back to Top ====================
function initBackToTop() {
    document.getElementById('backToTop')?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ==================== Content Rendering ====================
function renderSkills() {
    const grid = document.getElementById('skillsGrid');
    if (!grid) return;

    grid.innerHTML = SKILLS.map(skill => `
        <div class="skill-card" data-aos="fade-up" data-aos-delay="100">
            <i class="${skill.icon}" style="color: ${skill.color}" class="skill-icon"></i>
            <span class="skill-name">${skill.name}</span>
        </div>
    `).join('');
}

function renderProjects(filter = 'all') {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    const filtered = filter === 'all'
        ? PROJECTS
        : PROJECTS.filter(p => p.category === filter);

    grid.innerHTML = filtered.map((project, idx) => `
        <div class="project-card" data-aos="fade-up" data-aos-delay="${idx * 100}">
            <div class="project-card-image">
                <i class="${project.icon}"></i>
            </div>
            <div class="project-card-body">
                <h3 class="project-card-title">${project.title[currentLang] || project.title.en}</h3>
                <p class="project-card-desc">${project.desc[currentLang] || project.desc.en}</p>
                <div class="project-card-tags">
                    ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
                </div>
                <div class="project-card-links">
                    <a href="${project.github}" target="_blank"><i class="fab fa-github"></i> GitHub</a>
                    <a href="${project.demo}" target="_blank"><i class="fas fa-external-link-alt"></i> Demo</a>
                </div>
            </div>
        </div>
    `).join('');
}

function renderExperience() {
    const timeline = document.getElementById('timeline');
    if (!timeline) return;

    timeline.innerHTML = EXPERIENCES.map((exp, idx) => `
        <div class="timeline-item" data-aos="fade-up" data-aos-delay="${idx * 150}">
            <div class="timeline-dot"></div>
            <div class="timeline-date">${exp.date[currentLang] || exp.date.en}</div>
            <h3 class="timeline-title">${exp.title[currentLang] || exp.title.en}</h3>
            <p class="timeline-company">${exp.company[currentLang] || exp.company.en}</p>
            <p class="timeline-desc">${exp.desc[currentLang] || exp.desc.en}</p>
        </div>
    `).join('');
}

function renderBlog(posts, skipTagsReset = false) {
    const grid = document.getElementById('blogGrid');
    if (!grid) return;

    const data = posts || BLOG_POSTS;
    if (data.length === 0) {
        grid.innerHTML = `<p class="no-results" style="text-align:center;color:var(--text-muted);grid-column:1/-1;padding:3rem 0;">${t('no_posts_found')}</p>`;
        return;
    }

    grid.innerHTML = data.map(post => `
        <div class="blog-card" data-aos="fade-up" data-aos-delay="100">
            <span class="blog-card-tag">
                <i class="${post.icon}"></i> ${Array.isArray(post.tags) ? post.tags[0] : ''}
            </span>
            <h3 class="blog-card-title">${post.title[currentLang] || post.title.en}</h3>
            <p class="blog-card-desc">${post.desc[currentLang] || post.desc.en}</p>
            <div class="blog-card-meta">
                <span><i class="far fa-calendar-alt"></i> ${post.date}</span>
                <span><i class="far fa-clock"></i> ${post.readTime[currentLang] || post.readTime.en}</span>
            </div>
        </div>
    `).join('');

    if (!skipTagsReset) {
        renderBlogTags();
    }
}

function renderBlogTags() {
    const container = document.getElementById('blogTags');
    if (!container) return;

    const tags = [...new Set(BLOG_POSTS.flatMap(p => p.tags))];
    container.innerHTML = `
        <button class="blog-tag active" data-tag="all">${t('filter_all') || 'All'}</button>
        ${tags.map(tag => `<button class="blog-tag" data-tag="${tag}">${tag}</button>`).join('')}
    `;
}

// ==================== Project Filters ====================
function initProjectFilters() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProjects(btn.dataset.filter);
        });
    });
}

// ==================== Blog Search ====================
function initBlogSearch() {
    const searchInput = document.getElementById('blogSearch');
    const tagsContainer = document.getElementById('blogTags');

    if (searchInput) {
        searchInput.addEventListener('input', filterBlogPosts);
    }

    if (tagsContainer) {
        tagsContainer.addEventListener('click', e => {
            const tagBtn = e.target.closest('.blog-tag');
            if (!tagBtn) return;

            tagsContainer.querySelectorAll('.blog-tag').forEach(b => b.classList.remove('active'));
            tagBtn.classList.add('active');

            // Also update search input to reflect tag filter
            filterBlogPosts();
        });
    }
}

function filterBlogPosts() {
    const query = document.getElementById('blogSearch')?.value.toLowerCase().trim() || '';
    const activeTag = document.querySelector('.blog-tag.active')?.dataset.tag || 'all';

    const filtered = BLOG_POSTS.filter(post => {
        const titleZh = post.title['zh-CN'].toLowerCase();
        const titleEn = post.title.en.toLowerCase();
        const descZh = post.desc['zh-CN'].toLowerCase();
        const descEn = post.desc.en.toLowerCase();

        // Text search
        const matchesSearch = !query ||
            titleZh.includes(query) || titleEn.includes(query) ||
            descZh.includes(query) || descEn.includes(query) ||
            post.tags.some(tag => tag.toLowerCase().includes(query));

        // Tag filter
        const matchesTag = activeTag === 'all' || post.tags.includes(activeTag);

        return matchesSearch && matchesTag;
    });

    renderBlog(filtered, true);
}

// ==================== Contact Form ====================
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', e => {
        e.preventDefault();

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + (t('form_send') || 'Sending...');
        submitBtn.disabled = true;

        // Simulate sending (replace with actual API call)
        setTimeout(() => {
            submitBtn.innerHTML = '<i class="fas fa-check"></i> ' + (t('form_success') || 'Sent!');
            submitBtn.style.background = 'var(--success)';

            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
                form.reset();
            }, 2500);
        }, 1500);
    });
}

// ==================== Visitor Count ====================
function initVisitorCount() {
    const countEl = document.getElementById('visitorCount');
    if (!countEl) return;

    // Use localStorage as a simple visitor counter
    // In production, replace with an API like countapi.xyz or your own backend
    let count = parseInt(localStorage.getItem('site-visitor-count') || '0');
    count++;
    localStorage.setItem('site-visitor-count', count.toString());

    // Animate the count
    animateCounter(countEl, 0, count, 1000);
}

// ==================== Stat Counters ====================
function initStatCounters() {
    // Use IntersectionObserver to trigger animation when visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = parseInt(target.dataset.target || target.textContent || '0');
                const duration = parseInt(target.dataset.duration || '2000');
                animateCounter(target, 0, finalValue, duration);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    // Setup stat counters with target values
    const yearsEl = document.getElementById('statYears');
    const projectsEl = document.getElementById('statProjects');
    const commitsEl = document.getElementById('statCommits');

    if (yearsEl) { yearsEl.dataset.target = '5'; observer.observe(yearsEl); }
    if (projectsEl) { projectsEl.dataset.target = '20'; observer.observe(projectsEl); }
    if (commitsEl) { commitsEl.dataset.target = '500'; observer.observe(commitsEl); }
}

function animateCounter(element, start, end, duration) {
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(start + (end - start) * eased);
        element.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = end;
        }
    }

    requestAnimationFrame(update);
}

// ==================== GitHub Avatar ====================
function loadAvatarFromGitHub() {
    const img = document.getElementById('avatarImg');
    if (!img) return;

    // Try to load the actual GitHub avatar
    const username = 'will-lee56';
    img.src = `https://avatars.githubusercontent.com/${username}`;
    img.alt = `${username}'s avatar`;

    img.onerror = () => {
        // Fallback: use GitHub's generic avatar or generate initials
        img.src = `https://avatars.githubusercontent.com/u/1?v=4`;
    };
}

// ==================== Footer Year ====================
document.getElementById('footerYear').textContent = new Date().getFullYear();
