/**
 * ====================================================================
 * MEMORIES SCRAPBOOK GALLERY & LIGHTBOX
 * ====================================================================
 * Renders scrapbook polaroids from config, applies authentic vintage
 * tilt angles and tapes, and powers full-screen interactive lightbox.
 */

class MemoriesGallery {
  constructor() {
    this.grid = document.getElementById('memories-grid');
    this.lightbox = document.getElementById('memory-lightbox');
    this.lightboxImg = document.getElementById('lightbox-image');
    this.lightboxTitle = document.getElementById('lightbox-title');
    this.lightboxTag = document.getElementById('lightbox-tag');
    this.lightboxCaption = document.getElementById('lightbox-caption');
    this.lightboxStory = document.getElementById('lightbox-story');
    this.lightboxCounter = document.getElementById('lightbox-counter');
    this.closeBtn = document.getElementById('lightbox-close-btn');
    this.prevBtn = document.getElementById('lightbox-prev-btn');
    this.nextBtn = document.getElementById('lightbox-next-btn');
    this.likeBtn = document.getElementById('lightbox-like-btn');

    this.memories = window.BIRTHDAY_CONFIG?.memories || [];
    this.currentIndex = 0;
    this.likes = {};

    this.init();
  }

  init() {
    this.renderGalleryCards();
    this.bindEvents();
  }

  renderGalleryCards() {
    if (!this.grid) return;
    this.grid.innerHTML = '';

    this.memories.forEach((mem, index) => {
      const card = document.createElement('div');
      card.className = 'scrapbook-card';
      card.style.setProperty('--card-rotation', `${mem.rotation || 0}deg`);
      card.setAttribute('data-index', index);

      // Aesthetic polaroid card with decorative washi tape
      card.innerHTML = `
        <div class="polaroid-wrapper">
          <div class="washi-tape"></div>
          <div class="photo-frame">
            <img src="${mem.image}" alt="${mem.title}" loading="lazy" />
            <div class="photo-overlay">
              <span class="overlay-tag"><i data-lucide="zoom-in"></i> View Memory</span>
            </div>
          </div>
          <div class="card-caption">
            <span class="card-tag">${mem.tag}</span>
            <h4 class="card-title">${mem.title}</h4>
            <p class="card-desc">${mem.caption}</p>
          </div>
          <div class="card-corner-pin"></div>
        </div>
      `;

      card.addEventListener('click', () => this.openLightbox(index));
      this.grid.appendChild(card);
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  bindEvents() {
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.closeLightbox());
    }

    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.navigate(-1));
    }

    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.navigate(1));
    }

    if (this.likeBtn) {
      this.likeBtn.addEventListener('click', () => this.toggleLike());
    }

    // Backdrop click to close
    if (this.lightbox) {
      this.lightbox.addEventListener('click', (e) => {
        if (e.target === this.lightbox) {
          this.closeLightbox();
        }
      });
    }

    // Keyboard navigation (Escape, Left, Right)
    window.addEventListener('keydown', (e) => {
      if (!this.lightbox || !this.lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') this.closeLightbox();
      if (e.key === 'ArrowLeft') this.navigate(-1);
      if (e.key === 'ArrowRight') this.navigate(1);
    });
  }

  openLightbox(index) {
    if (index < 0 || index >= this.memories.length) return;
    this.currentIndex = index;
    const mem = this.memories[index];

    if (this.lightboxImg) this.lightboxImg.src = mem.image;
    if (this.lightboxTitle) this.lightboxTitle.textContent = mem.title;
    if (this.lightboxTag) this.lightboxTag.textContent = mem.tag;
    if (this.lightboxCaption) this.lightboxCaption.textContent = mem.caption;
    if (this.lightboxStory) this.lightboxStory.textContent = mem.story || mem.caption;
    if (this.lightboxCounter) {
      this.lightboxCounter.textContent = `${index + 1} / ${this.memories.length}`;
    }

    if (this.likeBtn) {
      const isLiked = !!this.likes[mem.id];
      this.likeBtn.classList.toggle('is-liked', isLiked);
      this.likeBtn.innerHTML = isLiked 
        ? '<i data-lucide="heart" fill="#F43F5E" color="#F43F5E"></i><span>Loved</span>' 
        : '<i data-lucide="heart"></i><span>Love This</span>';
    }

    if (this.lightbox) {
      this.lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  closeLightbox() {
    if (this.lightbox) {
      this.lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  navigate(direction) {
    let nextIndex = this.currentIndex + direction;
    if (nextIndex < 0) nextIndex = this.memories.length - 1;
    if (nextIndex >= this.memories.length) nextIndex = 0;
    this.openLightbox(nextIndex);
  }

  toggleLike() {
    const mem = this.memories[this.currentIndex];
    if (!mem) return;

    this.likes[mem.id] = !this.likes[mem.id];
    const isLiked = this.likes[mem.id];

    if (this.likeBtn) {
      this.likeBtn.classList.toggle('is-liked', isLiked);
      this.likeBtn.innerHTML = isLiked 
        ? '<i data-lucide="heart" fill="#F43F5E" color="#F43F5E"></i><span>Loved</span>' 
        : '<i data-lucide="heart"></i><span>Love This</span>';
      if (window.lucide) window.lucide.createIcons();
    }

    // Shower hearts animation
    if (isLiked && window.celebrationFireworks) {
      window.celebrationFireworks.rainHearts(15);
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.memoriesGallery = new MemoriesGallery();
});

