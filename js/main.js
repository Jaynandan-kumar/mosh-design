// ==================== API CONFIGURATION ====================
const API_URL = 'https://moshdesignbackend.onrender.com';

// ==================== FETCH AND DISPLAY HERO SLIDES ====================
async function loadHeroSlides() {
    try {
        const response = await fetch(`${API_URL}/api/hero`);
        const data = await response.json();
        
        if (data.success && data.data.length > 0) {
            createHeroSlides(data.data);
        } else {
            createHeroSlides(defaultHeroSlides);
        }
    } catch (error) {
        console.error('Error loading hero slides:', error);
        createHeroSlides(defaultHeroSlides);
    }
}

// Default hero slides (fallback)
const defaultHeroSlides = [
    {
        imagePath: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1600',
        heading: 'INNOVATING EXCELLENCE',
        subheading: 'Architecture that creates value',
        buttonText: 'View Our Work',
        buttonLink: 'portfolio.html'
    },
    {
        imagePath: 'https://images.pexels.com/photos/2587054/pexels-photo-2587054.jpeg?auto=compress&cs=tinysrgb&w=1600',
        heading: 'LUXURY REDEFINED',
        subheading: 'Where dreams become homes',
        buttonText: 'Explore Projects',
        buttonLink: 'portfolio.html'
    },
    {
        imagePath: 'https://images.pexels.com/photos/1612351/pexels-photo-1612351.jpeg?auto=compress&cs=tinysrgb&w=1600',
        heading: 'SUSTAINABLE FUTURE',
        subheading: 'Building for tomorrow',
        buttonText: 'Learn More',
        buttonLink: 'about.html'
    },
    {
        imagePath: 'https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=1600',
        heading: 'MODERN MINIMALISM',
        subheading: 'Less is more',
        buttonText: 'View Portfolio',
        buttonLink: 'portfolio.html'
    },
    {
        imagePath: 'https://images.pexels.com/photos/2251247/pexels-photo-2251247.jpeg?auto=compress&cs=tinysrgb&w=1600',
        heading: 'TIMELESS DESIGN',
        subheading: 'Creating legacy for generations',
        buttonText: 'Contact Us',
        buttonLink: 'contact.html'
    }
];

let currentSlide = 0;
let slideInterval;

function createHeroSlides(slides) {
    const container = document.getElementById('hero-slides-container');
    const dotsContainer = document.getElementById('hero-dots');
    
    if (!container) return;
    
    container.innerHTML = '';
    dotsContainer.innerHTML = '';
    
    slides.forEach((slide, index) => {
        const slideDiv = document.createElement('div');
        slideDiv.className = `hero-slide absolute inset-0 w-full h-full ${index === 0 ? 'active' : ''}`;
        
        const imageUrl = slide.imagePath || slide.image;
        slideDiv.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.5)), url('${imageUrl}')`;
        slideDiv.style.backgroundSize = 'cover';
        slideDiv.style.backgroundPosition = 'center';
        
        slideDiv.innerHTML = `
            <div class="flex flex-col items-center justify-center h-full text-white text-center px-4">
                <h1 class="text-4xl md:text-6xl lg:text-7xl font-bold mb-4">${slide.heading}</h1>
                <p class="text-lg md:text-xl lg:text-2xl mb-8">${slide.subheading}</p>
                <a href="${slide.buttonLink}" class="px-6 py-3 md:px-8 md:py-3 bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition font-semibold">
                    ${slide.buttonText} <i class="fas fa-arrow-right ml-2"></i>
                </a>
            </div>
        `;
        
        container.appendChild(slideDiv);
        
        const dot = document.createElement('button');
        dot.className = `hero-dot w-2 h-2 rounded-full bg-white/50 hover:bg-white transition-all ${index === 0 ? 'active w-6 bg-white' : ''}`;
        dot.dataset.index = index;
        dot.addEventListener('click', () => goToSlide(index, slides.length));
        dotsContainer.appendChild(dot);
    });
    
    window.heroSlidesData = slides;
}

function goToSlide(index, totalSlides) {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    
    if (slides.length === 0) return;
    
    slides[currentSlide]?.classList.remove('active');
    dots[currentSlide]?.classList.remove('active', 'w-6', 'bg-white');
    dots[currentSlide]?.classList.add('w-2', 'bg-white/50');
    
    currentSlide = index;
    
    slides[currentSlide]?.classList.add('active');
    dots[currentSlide]?.classList.remove('w-2', 'bg-white/50');
    dots[currentSlide]?.classList.add('active', 'w-6', 'bg-white');
    
    resetInterval();
}

function nextSlide() {
    const totalSlides = document.querySelectorAll('.hero-slide').length;
    if (totalSlides === 0) return;
    goToSlide((currentSlide + 1) % totalSlides, totalSlides);
}

function prevSlide() {
    const totalSlides = document.querySelectorAll('.hero-slide').length;
    if (totalSlides === 0) return;
    goToSlide((currentSlide - 1 + totalSlides) % totalSlides, totalSlides);
}

function resetInterval() {
    if (slideInterval) clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 5000);
}

// ==================== FETCH AND DISPLAY PROJECTS ====================
async function loadProjects() {
    try {
        const response = await fetch(`${API_URL}/api/projects`);
        const data = await response.json();
        
        if (data.success && data.data.length > 0) {
            createPortfolioGrid(data.data);
        } else {
            createPortfolioGrid(defaultProjects);
        }
    } catch (error) {
        console.error('Error loading projects:', error);
        createPortfolioGrid(defaultProjects);
    }
}

const defaultProjects = [
    {
        _id: '1',
        title: 'Timeless Home Interior Design',
        location: 'Gurugram, Hariyana',
        images: [
            'https://images.pexels.com/photos/2587054/pexels-photo-2587054.jpeg?auto=compress&cs=tinysrgb&w=600',
            'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600',
            'https://images.pexels.com/photos/1612351/pexels-photo-1612351.jpeg?auto=compress&cs=tinysrgb&w=600'
        ]
    },
    {
        _id: '2',
        title: 'Elegant Modular Kitchen Design',
        location: 'Gurugram, Hariyana',
        images: [
            'https://images.pexels.com/photos/2251247/pexels-photo-2251247.jpeg?auto=compress&cs=tinysrgb&w=600',
            'https://images.pexels.com/photos/2587054/pexels-photo-2587054.jpeg?auto=compress&cs=tinysrgb&w=600',
            'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600'
        ]
    },
    {
        _id: '3',
        title: 'Neutral Elegance Living Space',
        location: 'Gurugram, Hariyana',
        images: [
            'https://images.pexels.com/photos/1612351/pexels-photo-1612351.jpeg?auto=compress&cs=tinysrgb&w=600',
            'https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=600',
            'https://images.pexels.com/photos/2251247/pexels-photo-2251247.jpeg?auto=compress&cs=tinysrgb&w=600'
        ]
    },
    {
        _id: '4',
        title: 'Luxury Residential Interior Design',
        location: 'Gurugram, Hariyana',
        images: [
            'https://images.pexels.com/photos/2587054/pexels-photo-2587054.jpeg?auto=compress&cs=tinysrgb&w=600',
            'https://images.pexels.com/photos/1612351/pexels-photo-1612351.jpeg?auto=compress&cs=tinysrgb&w=600'
        ]
    },
    {
        _id: '5',
        title: 'Modern Office Space Design',
        location: 'Gurugram, Hariyana',
        images: [
            'https://images.pexels.com/photos/2251247/pexels-photo-2251247.jpeg?auto=compress&cs=tinysrgb&w=600',
            'https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=600'
        ]
    },
    {
        _id: '6',
        title: 'Minimalist Bedroom Design',
        location: 'Gurugram, Hariyana',
        images: [
            'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600',
            'https://images.pexels.com/photos/2587054/pexels-photo-2587054.jpeg?auto=compress&cs=tinysrgb&w=600'
        ]
    }
];

function createPortfolioGrid(projects) {
    const grid = document.getElementById('portfolio-grid');
    if (!grid) return;
    
    // Show 6 projects on homepage
    const projectsToShow = projects.slice(0, 6);
    
    grid.innerHTML = projectsToShow.map(project => `
        <div class="portfolio-card bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer group" data-project-id="${project._id}">
            <div class="relative h-64 overflow-hidden bg-gray-200" id="slider-${project._id}">
                <img src="${project.images[0]}" alt="${project.title}" class="w-full h-full object-cover transition duration-500 group-hover:scale-105" id="img-${project._id}">
                <div class="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1 bg-black/50 px-2 py-1 rounded-full">
                    ${project.images.map((_, idx) => `<div class="w-1.5 h-1.5 rounded-full ${idx === 0 ? 'bg-white' : 'bg-white/50'} transition-all" data-dot-idx="${idx}"></div>`).join('')}
                </div>
            </div>
            <div class="p-4">
                <h3 class="font-bold text-lg text-gray-800">${project.title}</h3>
                <p class="text-gray-500 text-sm mb-3"><i class="fas fa-map-marker-alt mr-1"></i> ${project.location}</p>
                <button class="view-details-btn w-full mt-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition flex items-center justify-center gap-2">
                    View Details <i class="fas fa-arrow-right text-sm"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    projectsToShow.forEach(project => {
        startProjectSlideshow(project._id, project.images);
    });
    
    // Add click handlers for view details buttons
    document.querySelectorAll('.view-details-btn').forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = btn.closest('.portfolio-card');
            const projectId = card.dataset.projectId;
            window.location.href = `project-details.html?id=${projectId}`;
        });
    });
    
    // Also keep card click for backward compatibility
    document.querySelectorAll('.portfolio-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.view-details-btn')) return;
            const projectId = card.dataset.projectId;
            window.location.href = `project-details.html?id=${projectId}`;
        });
    });
}

function startProjectSlideshow(projectId, images) {
    let currentImageIndex = 0;
    const imgElement = document.getElementById(`img-${projectId}`);
    const dots = document.querySelectorAll(`#slider-${projectId} [data-dot-idx]`);
    
    if (!imgElement) return;
    
    setInterval(() => {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        imgElement.style.opacity = '0';
        
        setTimeout(() => {
            imgElement.src = images[currentImageIndex];
            imgElement.style.opacity = '1';
        }, 300);
        
        dots.forEach((dot, idx) => {
            if (idx === currentImageIndex) {
                dot.classList.remove('bg-white/50');
                dot.classList.add('bg-white');
            } else {
                dot.classList.remove('bg-white');
                dot.classList.add('bg-white/50');
            }
        });
    }, 3000);
}

// ==================== FETCH AND DISPLAY CLIENTS ====================
async function loadClients() {
    try {
        const response = await fetch(`${API_URL}/api/clients`);
        const data = await response.json();
        
        if (data.success && data.data.length > 0) {
            updateClientsTrack(data.data);
        }
    } catch (error) {
        console.error('Error loading clients:', error);
    }
}

function updateClientsTrack(clients) {
    const track = document.querySelector('.clients-track');
    if (!track) return;
    
    const clientHtml = clients.map(client => `
        <div class="client-logo flex-shrink-0 grayscale hover:grayscale-0 transition">
            <div class="w-32 h-20 bg-white rounded-lg shadow-md flex items-center justify-center">
                <img src="${client.logoPath}" alt="${client.name}" class="max-w-full max-h-full object-contain p-2">
            </div>
        </div>
    `).join('');
    
    track.innerHTML = clientHtml + clientHtml;
}

// ==================== MOBILE MENU ====================
function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
}

// ==================== CONTACT FORM ====================
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            form.reset();
        });
    }
}

// ==================== ABOUT US IMAGE SLIDESHOW ====================

const aboutImages = [
    {
        src: 'https://images.pexels.com/photos/2760242/pexels-photo-2760242.jpeg?auto=compress&cs=tinysrgb&w=800',
        alt: 'Architecture Planning - Modern Building Design'
    },
    {
        src: 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=800',
        alt: 'Modern Architecture - Contemporary House'
    },
    {
        src: 'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=800',
        alt: 'Project Management - Construction Site'
    },
    {
        src: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
        alt: 'Interior Design - Beautiful Living Room'
    },
    {
        src: 'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=800',
        alt: 'Interior Decor - Elegant Bedroom'
    },
    {
        src: 'https://images.pexels.com/photos/2587054/pexels-photo-2587054.jpeg?auto=compress&cs=tinysrgb&w=800',
        alt: 'Luxury Living - Premium Villa'
    }
];

let currentAboutSlide = 0;
let aboutSlideInterval;

function initAboutSlideshow() {
    const imgElement = document.getElementById('about-slide-img');
    const dotsContainer = document.getElementById('about-dots');
    const prevBtn = document.getElementById('about-prev');
    const nextBtn = document.getElementById('about-next');
    
    if (!imgElement) return;
    
    if (dotsContainer) {
        dotsContainer.innerHTML = '';
        aboutImages.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = `w-2 h-2 rounded-full transition-all duration-300 ${index === 0 ? 'bg-white w-4' : 'bg-white/50'}`;
            dot.dataset.index = index;
            dot.addEventListener('click', () => goToAboutSlide(index));
            dotsContainer.appendChild(dot);
        });
    }
    
    if (prevBtn) prevBtn.addEventListener('click', prevAboutSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextAboutSlide);
    
    startAboutSlideshow();
}

function goToAboutSlide(index) {
    const imgElement = document.getElementById('about-slide-img');
    const dots = document.querySelectorAll('#about-dots button');
    
    if (!imgElement) return;
    
    imgElement.style.opacity = '0';
    
    setTimeout(() => {
        imgElement.src = aboutImages[index].src;
        imgElement.alt = aboutImages[index].alt;
        imgElement.style.opacity = '1';
    }, 300);
    
    dots.forEach((dot, i) => {
        if (i === index) {
            dot.classList.remove('w-2', 'bg-white/50');
            dot.classList.add('w-4', 'bg-white');
        } else {
            dot.classList.remove('w-4', 'bg-white');
            dot.classList.add('w-2', 'bg-white/50');
        }
    });
    
    currentAboutSlide = index;
    resetAboutInterval();
}

function nextAboutSlide() {
    goToAboutSlide((currentAboutSlide + 1) % aboutImages.length);
}

function prevAboutSlide() {
    goToAboutSlide((currentAboutSlide - 1 + aboutImages.length) % aboutImages.length);
}

function startAboutSlideshow() {
    if (aboutSlideInterval) clearInterval(aboutSlideInterval);
    aboutSlideInterval = setInterval(() => {
        nextAboutSlide();
    }, 4000);
}

function resetAboutInterval() {
    if (aboutSlideInterval) clearInterval(aboutSlideInterval);
    aboutSlideInterval = setInterval(() => {
        nextAboutSlide();
    }, 4000);
}

// ==================== INITIALIZE ALL ====================
document.addEventListener('DOMContentLoaded', async () => {
    await loadHeroSlides();
    await loadProjects();
    await loadClients();
    
    initMobileMenu();
    initContactForm();
    initAboutSlideshow();  // About Us slideshow
    
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');
    
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    
    resetInterval();
});