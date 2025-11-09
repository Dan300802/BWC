// Données des collections (remplacez les URLs par vos propres photos)
const collectionsData = [
    {
        id: 1,
        title: "Collection Printemps 2024",
        styliste: "La SØ (La styliste Ølivia)",
        image: "collect1.jpg",
        category: "femme",
        description: "Une collection élégante inspirée de la nature printanière avec des couleurs pastel et des matières légères.",
        tags: ["Printemps", "Élégant", "Pastel"]
    },
    {
        id: 2,
        title: "Collection Automne-Hiver",
        styliste: "La SØ (La styliste Ølivia)",
        image: "collect2.jpg",
        category: "femme",
        description: "Des pièces sophistiquées pour l'hiver avec des matières nobles et des coupes modernes.",
        tags: ["Hiver", "Sophistiqué", "Moderne"]
    },
    {
        id: 3,
        title: "Collection Soirée",
        styliste: "La SØ (La styliste Ølivia)",
        image: "collect3.jpg",
        category: "femme",
        description: "Des robes de soirée exceptionnelles pour briller lors des événements les plus prestigieux.",
        tags: ["Soirée", "Luxe", "Élégant"]
    },
    {
        id: 4,
        title: "Collection Casual",
        styliste: "La SØ (La styliste Ølivia)",
        image: "collect4.jpg",
        category: "femme",
        description: "Un style décontracté et confortable pour le quotidien, alliant confort et style.",
        tags: ["Casual", "Confort", "Quotidien"]
    },
    {
        id: 5,
        title: "Collection Été",
        styliste: "La SØ (La styliste Ølivia)",
        image: "collect5.jpg",
        category: "femme",
        description: "Des tenues légères et colorées pour profiter de l'été en toute élégance.",
        tags: ["Été", "Coloré", "Léger"]
    },
    {
        id: 6,
        title: "Collection Business",
        styliste: "La SØ (La styliste Ølivia)",
        image: "collect6.jpg",
        category: "femme",
        description: "Des tenues professionnelles élégantes pour le monde du travail.",
        tags: ["Business", "Professionnel", "Élégant"]
    },
    {
        id: 7,
        title: "Collection Business",
        styliste: "La SØ (La styliste Ølivia)",
        image: "collect7.jpg",
        category: "femme",
        description: "Des tenues professionnelles élégantes pour le monde du travail.",
        tags: ["Business", "Professionnel", "Élégant"]
    },
    {
        id: 8,
        title: "Collection Business",
        styliste: "La SØ (La styliste Ølivia)",
        image: "collect8.jpg",
        category: "femme",
        description: "Des tenues professionnelles élégantes pour le monde du travail.",
        tags: ["Business", "Professionnel", "Élégant"]
    },
    {
        id: 9,
        title: "Collection Business",
        styliste: "La SØ (La styliste Ølivia)",
        image: "collect9.jpg",
        category: "femme",
        description: "Des tenues professionnelles élégantes pour le monde du travail.",
        tags: ["Business", "Professionnel", "Élégant"]
    },
    {
        id: 10,
        title: "Collection Business",
        styliste: "La SØ (La styliste Ølivia)",
        image: "collect10.jpg",
        category: "femme",
        description: "Des tenues professionnelles élégantes pour le monde du travail.",
        tags: ["Business", "Professionnel", "Élégant"]
    },
    {
        id: 11,
        title: "Collection Business",
        styliste: "La SØ (La styliste Ølivia)",
        image: "collect11.jpg",
        category: "femme",
        description: "Des tenues professionnelles élégantes pour le monde du travail.",
        tags: ["Business", "Professionnel", "Élégant"]
    },
    {
        id: 12,
        title: "Collection Business",
        styliste: "La SØ (La styliste Ølivia)",
        image: "collect12.jpg",
        category: "femme",
        description: "Des tenues professionnelles élégantes pour le monde du travail.",
        tags: ["Business", "Professionnel", "Élégant"]
    },
    {
        id: 13,
        title: "Collection Business",
        styliste: "La SØ (La styliste Ølivia)",
        image: "collect13.jpg",
        category: "femme",
        description: "Des tenues professionnelles élégantes pour le monde du travail.",
        tags: ["Business", "Professionnel", "Élégant"]
    },
    {
        id: 14,
        title: "Collection Business",
        styliste: "La SØ (La styliste Ølivia)",
        image: "collect14.jpg",
        category: "femme",
        description: "Des tenues professionnelles élégantes pour le monde du travail.",
        tags: ["Business", "Professionnel", "Élégant"]
    },
    {
        id: 15,
        title: "Collection Business",
        styliste: "La SØ (La styliste Ølivia)",
        image: "collect15.jpg",
        category: "femme",
        description: "Des tenues professionnelles élégantes pour le monde du travail.",
        tags: ["Business", "Professionnel", "Élégant"]
    },
    {
        id: 16,
        title: "Collection Business",
        styliste: "La SØ (La styliste Ølivia)",
        image: "collect16.jpg",
        category: "femme",
        description: "Des tenues professionnelles élégantes pour le monde du travail.",
        tags: ["Business", "Professionnel", "Élégant"]
    },
    {
        id: 17,
        title: "Collection Business",
        styliste: "La SØ (La styliste Ølivia)",
        image: "collect17.jpg",
        category: "femme",
        description: "Des tenues professionnelles élégantes pour le monde du travail.",
        tags: ["Business", "Professionnel", "Élégant"]
    },
    {
        id: 18,
        title: "Collection Business",
        styliste: "La SØ (La styliste Ølivia)",
        image: "collect18.jpg",
        category: "femme",
        description: "Des tenues professionnelles élégantes pour le monde du travail.",
        tags: ["Business", "Professionnel", "Élégant"]
    },
    {
        id: 19,
        title: "Collection Business",
        styliste: "La SØ (La styliste Ølivia)",
        image: "collect19.jpg",
        category: "femme",
        description: "Des tenues professionnelles élégantes pour le monde du travail.",
        tags: ["Business", "Professionnel", "Élégant"]
    },
    {
        id: 20,
        title: "Collection Business",
        styliste: "La SØ (La styliste Ølivia)",
        image: "collect20.jpg",
        category: "femme",
        description: "Des tenues professionnelles élégantes pour le monde du travail.",
        tags: ["Business", "Professionnel", "Élégant"]
    },
    {
        id: 21,
        title: "Collection Business",
        styliste: "La SØ (La styliste Ølivia)",
        image: "collect21.jpg",
        category: "femme",
        description: "Des tenues professionnelles élégantes pour le monde du travail.",
        tags: ["Business", "Professionnel", "Élégant"]
    }
];

// État de l'application
let currentFilter = 'all';
let currentCarouselIndex = 0;
let carouselItems = [];

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    renderCollections();
    initFilters();
    initImageModal();
    initCarousel();
});

// Navigation
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    // Smooth scroll
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
                
                // Mettre à jour le lien actif
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }

            // Fermer le menu mobile
            navMenu.classList.remove('active');
        });
    });

    // Menu mobile
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Fermer le menu en cliquant à l'extérieur
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    });
}

// Rendu des collections
function renderCollections() {
    const grid = document.getElementById('collectionsGrid');
    const carouselInner = document.getElementById('collectionsCarouselInner');
    const carouselDots = document.getElementById('carouselDots');
    
    if (!grid || !carouselInner || !carouselDots) return;

    const filteredCollections = currentFilter === 'all' 
        ? collectionsData 
        : collectionsData.filter(c => c.category === currentFilter);

    // Rendu pour la grille (desktop)
    grid.innerHTML = filteredCollections.map(collection => `
        <div class="collection-card">
            ${collection.image ? 
                `<img src="${collection.image}" alt="${collection.title}" class="collection-image" onclick="openImageModal('${collection.image}')" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'300\\' height=\\'300\\'%3E%3Crect fill=\\'%23ddd\\' width=\\'300\\' height=\\'300\\'/%3E%3Ctext fill=\\'%23999\\' font-family=\\'sans-serif\\' font-size=\\'14\\' x=\\'50%25\\' y=\\'50%25\\' text-anchor=\\'middle\\' dy=\\'.3em\\'%3EImage non disponible%3C/text%3E%3C/svg%3E'">` : 
                '<div class="card-image">Image non disponible</div>'}
        </div>
    `).join('');

    // Rendu pour le carrousel (mobile)
    carouselInner.innerHTML = filteredCollections.map(collection => `
        <div class="carousel-item">
            ${collection.image ? 
                `<img src="${collection.image}" alt="${collection.title}" class="collection-image" onclick="openImageModal('${collection.image}')" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'300\\' height=\\'300\\'%3E%3Crect fill=\\'%23ddd\\' width=\\'300\\' height=\\'300\\'/%3E%3Ctext fill=\\'%23999\\' font-family=\\'sans-serif\\' font-size=\\'14\\' x=\\'50%25\\' y=\\'50%25\\' text-anchor=\\'middle\\' dy=\\'.3em\\'%3EImage non disponible%3C/text%3E%3C/svg%3E'">` : 
                '<div class="card-image">Image non disponible</div>'}
        </div>
    `).join('');

    // Générer les points de navigation
    carouselDots.innerHTML = filteredCollections.map((_, index) => `
        <span class="carousel-dot ${index === 0 ? 'active' : ''}" data-index="${index}"></span>
    `).join('');

    // Réinitialiser l'index du carrousel
    currentCarouselIndex = 0;
    carouselItems = filteredCollections;
    updateCarousel();
}

// Filtres
function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Mettre à jour l'état actif
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Mettre à jour le filtre
            currentFilter = btn.getAttribute('data-filter');
            renderCollections();
        });
    });
}

// Modal pour afficher l'image en grand
function initImageModal() {
    const modal = document.getElementById('imageModal');
    const closeBtn = document.querySelector('.close-modal');
    const modalImage = document.getElementById('modalImageFull');

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    // Fermer en cliquant en dehors de l'image
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Fermer avec Échap
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
        }
    });

    // Empêcher la fermeture en cliquant sur l'image
    if (modalImage) {
        modalImage.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }
}

// Ouvrir le modal avec l'image
function openImageModal(imageSrc) {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImageFull');
    
    if (modal && modalImage) {
        modalImage.src = imageSrc;
        modal.style.display = 'block';
    }
}

// Rendre la fonction accessible globalement
window.openImageModal = openImageModal;

// Carrousel
function initCarousel() {
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    const carouselInner = document.getElementById('collectionsCarouselInner');
    const dots = document.querySelectorAll('.carousel-dot');

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (carouselItems.length > 0) {
                currentCarouselIndex = (currentCarouselIndex - 1 + carouselItems.length) % carouselItems.length;
                updateCarousel();
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (carouselItems.length > 0) {
                currentCarouselIndex = (currentCarouselIndex + 1) % carouselItems.length;
                updateCarousel();
            }
        });
    }

    // Navigation par les points
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('carousel-dot')) {
            const index = parseInt(e.target.getAttribute('data-index'));
            currentCarouselIndex = index;
            updateCarousel();
        }
    });

    // Support du swipe tactile
    if (carouselInner) {
        let startX = 0;
        let currentX = 0;
        let isDragging = false;

        carouselInner.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
        });

        carouselInner.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            currentX = e.touches[0].clientX;
        });

        carouselInner.addEventListener('touchend', () => {
            if (!isDragging) return;
            isDragging = false;
            
            const diffX = startX - currentX;
            const threshold = 50; // Seuil minimum pour déclencher le swipe

            if (Math.abs(diffX) > threshold) {
                if (diffX > 0 && carouselItems.length > 0) {
                    // Swipe vers la gauche = suivant
                    currentCarouselIndex = (currentCarouselIndex + 1) % carouselItems.length;
                } else if (diffX < 0 && carouselItems.length > 0) {
                    // Swipe vers la droite = précédent
                    currentCarouselIndex = (currentCarouselIndex - 1 + carouselItems.length) % carouselItems.length;
                }
                updateCarousel();
            }
        });
    }
}

function updateCarousel() {
    const carouselInner = document.getElementById('collectionsCarouselInner');
    const dots = document.querySelectorAll('.carousel-dot');

    if (!carouselInner) return;

    // Déplacer le carrousel
    const translateX = -currentCarouselIndex * 100;
    carouselInner.style.transform = `translateX(${translateX}%)`;

    // Mettre à jour les points actifs
    dots.forEach((dot, index) => {
        if (index === currentCarouselIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

