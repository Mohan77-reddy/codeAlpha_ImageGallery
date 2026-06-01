// ==========================================================================
// PRELOADED EXQUISITE GALLERY IMAGES
// ==========================================================================
const PRELOADED_IMAGES = [
  {
    id: "p1",
    title: "Mystic Ridge Mountains",
    category: "nature",
    url: "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1200&q=80",
    desc: "A breathtaking morning panorama showcasing layers of mist hugging the cascading mountain ranges."
  },
  {
    id: "p2",
    title: "Golden Hour Ocean Spray",
    category: "travel",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    desc: "Warm sunrays hitting a tranquil tropical shoreline, catching the gentle sparkle of the evening tide."
  },
  {
    id: "p3",
    title: "Skyscrapers in Reflection",
    category: "architecture",
    url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    desc: "Glass skyscraper facades towering into the blue sky, capturing architectural precision and structural reflections."
  },
  {
    id: "p4",
    title: "Vaporwave Cybersecurity Core",
    category: "technology",
    url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    desc: "A stunning digital grid visualization evoking high-speed code pipelines and virtual security matrices."
  },
  {
    id: "p5",
    title: "Silent Woodland Canopy",
    category: "nature",
    url: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=1200&q=80",
    desc: "Sunlight filtering through the dense, vibrant green leaves of ancient forest trees on a peaceful afternoon."
  },
  {
    id: "p6",
    title: "Geometric Modern Archways",
    category: "architecture",
    url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    desc: "Elegantly constructed concrete arches casting dramatic minimalist shadows in a museum hall."
  },
  {
    id: "p7",
    title: "Desert Canyon Expedition",
    category: "travel",
    url: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
    desc: "A lone explorer path curving deep through dry clay formations and massive towering canyon walls."
  },
  {
    id: "p8",
    title: "Silicon Circuit Highway",
    category: "technology",
    url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    desc: "A macro view detailing integrated circuits and motherboard connections driving microprocessing logic."
  },
  {
    id: "p9",
    title: "Enchanted Wilderness Mist",
    category: "nature",
    url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
    desc: "A dreamy mist settling over lush valley meadows bordered by a line of wild pines at sunset."
  },
  {
    id: "p10",
    title: "Brutalist Concrete Slabs",
    category: "architecture",
    url: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80",
    desc: "A play of bright sun and angular shadows on modern exposed architectural raw concrete."
  },
  {
    id: "p11",
    title: "Coastal Harbour Sailboat",
    category: "travel",
    url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80",
    desc: "A picturesque sailboat navigating deep blue waters near high, lush shoreline cliffs."
  },
  {
    id: "p12",
    title: "Neural Network Nebula",
    category: "technology",
    url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    desc: "A mesmerizing representation of planetary digital data pipelines, AI models, and cosmic calculations."
  }
];

// ==========================================================================
// STATE MANAGEMENT & DOM SELECTION
// ==========================================================================
let customImages = JSON.parse(localStorage.getItem('aether_gallery_custom_images')) || [];
let allImages = [...customImages, ...PRELOADED_IMAGES];
let filteredImages = [...allImages];

let currentLightboxIndex = 0;
let slideshowInterval = null;
const SLIDESHOW_DURATION = 5000; // 5 seconds

// DOM Elements
const galleryGrid = document.getElementById('galleryGrid');
const searchInput = document.getElementById('searchInput');
const filtersContainer = document.getElementById('filtersContainer');
const openUploadModalBtn = document.getElementById('openUploadModalBtn');
const uploadModal = document.getElementById('uploadModal');
const closeUploadModalBtn = document.getElementById('closeUploadModalBtn');
const cancelFormBtn = document.getElementById('cancelFormBtn');
const uploadForm = document.getElementById('uploadForm');

// Lightbox Elements
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxCounter = document.getElementById('lightboxCounter');
const closeLightboxBtn = document.getElementById('closeLightboxBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const slideshowBtn = document.getElementById('slideshowBtn');
const zoomBtn = document.getElementById('zoomBtn');
const progressBar = document.getElementById('progressBar');
const lightboxImgContainer = document.getElementById('lightboxImgContainer');

// Active filter and search state
let activeFilter = 'all';
let activeSearchQuery = '';

// ==========================================================================
// RENDER GALLERY GRID
// ==========================================================================
function renderGallery() {
  galleryGrid.innerHTML = '';
  
  // Filter and search computation
  filteredImages = allImages.filter(img => {
    const matchesCategory = activeFilter === 'all' || img.category.toLowerCase() === activeFilter.toLowerCase();
    const query = activeSearchQuery.toLowerCase();
    const matchesSearch = img.title.toLowerCase().includes(query) || 
                          img.desc.toLowerCase().includes(query) || 
                          img.category.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  // Empty State handler
  if (filteredImages.length === 0) {
    galleryGrid.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon"><i class="fa-regular fa-folder-open"></i></div>
        <h3>No Exhibits Found</h3>
        <p>Try refining your search query, choosing another category, or uploading a new image!</p>
      </div>
    `;
    return;
  }

  // Populate Grid Cards
  filteredImages.forEach((img, index) => {
    const card = document.createElement('article');
    card.className = 'gallery-card';
    card.setAttribute('aria-label', `Exhibition card: ${img.title}`);
    card.setAttribute('tabindex', '0');
    
    // Check if it's a custom uploaded image (to allow deletion)
    const isCustom = customImages.some(cImg => cImg.id === img.id);
    const deleteBtnMarkup = isCustom 
      ? `<button class="delete-btn" data-id="${img.id}" title="Delete Exhibit"><i class="fa-regular fa-trash-can"></i></button>`
      : '';

    card.innerHTML = `
      <span class="card-badge">${img.category}</span>
      ${deleteBtnMarkup}
      <div class="card-img-wrapper">
        <img src="${img.url}" alt="${img.title}" loading="lazy">
      </div>
      <div class="card-overlay">
        <div class="card-info">
          <h3 class="card-title">${img.title}</h3>
          <p class="card-desc">${img.desc}</p>
        </div>
      </div>
    `;

    // Click card to open Lightbox (ignoring if click is on the delete button)
    card.addEventListener('click', (e) => {
      if (e.target.closest('.delete-btn')) {
        e.stopPropagation();
        deleteImage(e.target.closest('.delete-btn').dataset.id);
        return;
      }
      openLightbox(index);
    });

    // Accessibility: Enter key presses to open lightbox
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        openLightbox(index);
      }
    });

    galleryGrid.appendChild(card);
  });
}

// ==========================================================================
// DYNAMIC PHOTO ACTIONS (ADD / DELETE)
// ==========================================================================
function addImage(title, category, url, desc) {
  const newImage = {
    id: 'c_' + Date.now(),
    title,
    category,
    url,
    desc
  };

  customImages.unshift(newImage);
  localStorage.setItem('aether_gallery_custom_images', JSON.stringify(customImages));
  
  // Refresh full list
  allImages = [...customImages, ...PRELOADED_IMAGES];
  renderGallery();
}

function deleteImage(id) {
  if (confirm("Are you sure you want to remove this custom exhibit from your gallery?")) {
    customImages = customImages.filter(img => img.id !== id);
    localStorage.setItem('aether_gallery_custom_images', JSON.stringify(customImages));
    
    // Refresh lists
    allImages = [...customImages, ...PRELOADED_IMAGES];
    renderGallery();
  }
}

// ==========================================================================
// LIGHTBOX CONTROLLER
// ==========================================================================
function openLightbox(index) {
  currentLightboxIndex = index;
  updateLightboxContent();
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden'; // Lock background scrolling
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = ''; // Unlock scrolling
  stopSlideshow();
  resetZoom();
}

function updateLightboxContent() {
  const imgData = filteredImages[currentLightboxIndex];
  if (!imgData) return;

  // Add micro fade out transition
  lightboxImg.style.opacity = '0';
  lightboxImg.style.transform = 'scale(0.95)';

  setTimeout(() => {
    lightboxImg.src = imgData.url;
    lightboxImg.alt = imgData.title;
    lightboxTitle.textContent = imgData.title;
    lightboxCaption.textContent = imgData.desc;
    lightboxCounter.textContent = `${currentLightboxIndex + 1} of ${filteredImages.length}`;

    // Fade back in
    lightboxImg.style.opacity = '1';
    lightboxImg.style.transform = '';
  }, 150);

  // If slideshow is running, reset its progress bar timer
  if (slideshowInterval) {
    resetProgressBar();
  }
}

function navigateLightbox(direction) {
  resetZoom();
  if (direction === 'next') {
    currentLightboxIndex = (currentLightboxIndex + 1) % filteredImages.length;
  } else if (direction === 'prev') {
    currentLightboxIndex = (currentLightboxIndex - 1 + filteredImages.length) % filteredImages.length;
  }
  updateLightboxContent();
}

// Zoom Feature
function toggleZoom() {
  lightboxImgContainer.classList.toggle('zoomed');
  const isZoomed = lightboxImgContainer.classList.contains('zoomed');
  
  if (isZoomed) {
    zoomBtn.innerHTML = '<i class="fa-solid fa-magnifying-glass-minus"></i>';
    zoomBtn.title = "Zoom Out";
  } else {
    zoomBtn.innerHTML = '<i class="fa-solid fa-magnifying-glass-plus"></i>';
    zoomBtn.title = "Zoom In";
  }
}

function resetZoom() {
  lightboxImgContainer.classList.remove('zoomed');
  zoomBtn.innerHTML = '<i class="fa-solid fa-magnifying-glass-plus"></i>';
  zoomBtn.title = "Zoom In";
}

// Slideshow Controls
function toggleSlideshow() {
  if (slideshowInterval) {
    stopSlideshow();
  } else {
    startSlideshow();
  }
}

function startSlideshow() {
  slideshowBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
  slideshowBtn.title = "Pause Slideshow";
  slideshowBtn.classList.add('active');
  
  resetProgressBar();
  
  slideshowInterval = setInterval(() => {
    navigateLightbox('next');
  }, SLIDESHOW_DURATION);
}

function stopSlideshow() {
  if (slideshowInterval) {
    clearInterval(slideshowInterval);
    slideshowInterval = null;
  }
  slideshowBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
  slideshowBtn.title = "Play Slideshow";
  slideshowBtn.classList.remove('active');
  progressBar.style.transition = 'none';
  progressBar.style.width = '0%';
}

function resetProgressBar() {
  progressBar.style.transition = 'none';
  progressBar.style.width = '0%';
  
  // Force browser layout repaint to allow transition to take effect from 0%
  progressBar.offsetHeight; 
  
  progressBar.style.transition = `width ${SLIDESHOW_DURATION}ms linear`;
  progressBar.style.width = '100%';
}

// ==========================================================================
// UPLOADER MODAL SYSTEM
// ==========================================================================
function openModal() {
  uploadModal.classList.add('active');
}

function closeModal() {
  uploadModal.classList.remove('active');
  uploadForm.reset();
}

// ==========================================================================
// INTERACTIVE EVENT ATTACHMENTS
// ==========================================================================

// Search Input Listener with slight debounce mechanism
let searchTimeout;
searchInput.addEventListener('input', (e) => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    activeSearchQuery = e.target.value;
    renderGallery();
  }, 200);
});

// Category Filters Click Listener
filtersContainer.addEventListener('click', (e) => {
  const button = e.target.closest('.filter-btn');
  if (!button) return;

  // Swap active class
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  button.classList.add('active');

  // Trigger grid filtration with smooth fade transitions
  galleryGrid.style.opacity = '0.3';
  setTimeout(() => {
    activeFilter = button.dataset.filter;
    renderGallery();
    galleryGrid.style.opacity = '1';
  }, 150);
});

// Modal Events
openUploadModalBtn.addEventListener('click', openModal);
closeUploadModalBtn.addEventListener('click', closeModal);
cancelFormBtn.addEventListener('click', closeModal);

// Form Submit Event
uploadForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const title = document.getElementById('imageTitle').value.trim();
  const category = document.getElementById('imageCategory').value;
  const url = document.getElementById('imageUrl').value.trim();
  const desc = document.getElementById('imageDesc').value.trim();

  if (title && category && url && desc) {
    addImage(title, category, url, desc);
    closeModal();
  }
});

// Close uploader modal or lightbox when clicking outside on their respective overlays
uploadModal.addEventListener('click', (e) => {
  if (e.target === uploadModal) closeModal();
});

lightbox.addEventListener('click', (e) => {
  // Only close if user clicked directly on the overlay backdrop
  if (e.target === lightbox || e.target === lightboxImgContainer || e.target === document.querySelector('.lightbox-content-wrapper')) {
    closeLightbox();
  }
});

// Lightbox Navigation Events
closeLightboxBtn.addEventListener('click', closeLightbox);
prevBtn.addEventListener('click', () => navigateLightbox('prev'));
nextBtn.addEventListener('click', () => navigateLightbox('next'));
slideshowBtn.addEventListener('click', toggleSlideshow);
zoomBtn.addEventListener('click', toggleZoom);

// Click zoom image directly to zoom in/out
lightboxImg.addEventListener('click', toggleZoom);

// Keyboards accessibility listener
document.addEventListener('keydown', (e) => {
  const isLightboxActive = lightbox.classList.contains('active');
  const isModalActive = uploadModal.classList.contains('active');

  if (isLightboxActive) {
    if (e.key === 'ArrowRight') {
      navigateLightbox('next');
    } else if (e.key === 'ArrowLeft') {
      navigateLightbox('prev');
    } else if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === ' ') {
      e.preventDefault(); // Prevent standard page space scrolling
      toggleSlideshow();
    }
  } else if (isModalActive) {
    if (e.key === 'Escape') {
      closeModal();
    }
  }
});

// ==========================================================================
// APPLICATION LAUNCHER
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  renderGallery();
});
