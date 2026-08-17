document.addEventListener('DOMContentLoaded', () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryCols = Array.from(document.querySelectorAll('#galleryGrid .col'));
    const lightboxModal = new bootstrap.Modal(document.getElementById('lightboxModal'));
    const lightboxImg = document.getElementById('lightboxImg');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const searchInput = document.getElementById('searchInput');
  
    let activeImages = [];
    let currentIndex = 0;
  

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active')?.classList.remove('active', 'btn-dark');
        btn.classList.add('active');
  
        const selectedCategory = btn.dataset.category;
  
        galleryCols.forEach(col => {
          const matchesCategory = selectedCategory === 'all' || col.dataset.category === selectedCategory;
          col.classList.toggle('d-none', !matchesCategory);
        });
  
        updateActiveImages();
      });
    });
  
 
    searchInput?.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
  
      galleryCols.forEach(col => {
        const title = col.querySelector('.card-title')?.textContent.toLowerCase() || '';
        const text = col.querySelector('.card-text')?.textContent.toLowerCase() || '';
        const matchesSearch = title.includes(query) || text.includes(query);
  
        col.classList.toggle('d-none', !matchesSearch);
      });
  
      updateActiveImages();
    });
  
    
    function updateActiveImages() {
      activeImages = Array.from(document.querySelectorAll('#galleryGrid .col:not(.d-none) .card-img-top'));
    }
  
    function showImage(index) {
      if (activeImages.length === 0) return;
      currentIndex = (index + activeImages.length) % activeImages.length;
      lightboxImg.src = activeImages[currentIndex].src;
      lightboxImg.alt = activeImages[currentIndex].alt;
    }
  

    document.getElementById('galleryGrid').addEventListener('click', (e) => {
      const cardImg = e.target.closest('.card')?.querySelector('.card-img-top');
      if (cardImg) {
        updateActiveImages();
        currentIndex = activeImages.indexOf(cardImg);
        showImage(currentIndex);
        lightboxModal.show();
      }
    });
  
 
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      showImage(currentIndex - 1);
    });
  
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      showImage(currentIndex + 1);
    });
  
    
    document.addEventListener('keydown', (e) => {
      const modalEl = document.getElementById('lightboxModal');
      if (modalEl.classList.contains('show')) {
        if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
        if (e.key === 'ArrowRight') showImage(currentIndex + 1);
      }
    });
  

    updateActiveImages();
  });