// Enhanced JTGeats Application
class JTGeatsApp {
  constructor() {
    this.cart = [];
    this.currentCarouselIndex = 0;
    this.carouselItems = [];
    this.products = [
      {
        id: 1,
        name: 'Home made pizza',
        price: 190,
        originalPrice: 380,
        discount: 50,
        rating: 4.7,
        time: '50-79',
        image: 'https://c.animaapp.com/mdx1i2ty8mVhrs/img/unsplash-mqt0asuoicu-1.png',
        category: 'pizza',
        description: 'Authentic homemade pizza with fresh ingredients and traditional Italian flavors'
      },
      {
        id: 2,
        name: 'Tandoori Chicken',
        price: 184,
        originalPrice: 230,
        discount: 20,
        rating: 4.3,
        time: '15-29',
        image: 'https://c.animaapp.com/mdx1i2ty8mVhrs/img/pexels-omar-mahmood-106343-1.png',
        category: 'chicken',
        description: 'Spicy tandoori chicken marinated in yogurt and traditional spices'
      },
      {
        id: 3,
        name: 'Chilli Chicken',
        price: 116,
        originalPrice: 232,
        discount: 50,
        rating: 4.1,
        time: '30-40',
        image: 'https://c.animaapp.com/mdx1i2ty8mVhrs/img/pexels-mumma-oyens-8799602-1.png',
        category: 'chicken',
        description: 'Crispy chicken pieces tossed in spicy chilli sauce with bell peppers'
      },
      {
        id: 4,
        name: 'Vegetable Curry',
        price: 123,
        originalPrice: 150,
        discount: 18,
        rating: 4.5,
        time: '25-35',
        image: 'https://c.animaapp.com/mdx1i2ty8mVhrs/img/unsplash-uxrhru8fphq.png',
        category: 'vegetarian',
        description: 'Mixed vegetable curry with aromatic spices'
      }
    ];
    
    this.init();
  }

  init() {
    this.setupNavigation();
    this.setupCarousel();
    this.setupAddToCart();
    this.setupModals();
    this.setupSearch();
    this.setupContactForm();
    this.setupImageHovers();
    this.setupMobileMenu();
    this.loadCartFromStorage();
    this.updateCartUI();
  }

  // Navigation Setup
  setupNavigation() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        let targetElement;
        
        switch(targetId) {
          case 'home':
            targetElement = document.getElementById('home');
            break;
          case 'about':
            targetElement = document.getElementById('about');
            break;
          case 'menu':
            targetElement = document.getElementById('menu');
            break;
          case 'blog':
            targetElement = document.getElementById('about'); // Blog points to about section
            break;
          case 'contact':
            targetElement = document.getElementById('contact');
            break;
        }
        
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });

    // Header scroll effect
    window.addEventListener('scroll', () => {
      const header = document.querySelector('.header');
      if (window.scrollY > 100) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // Carousel Setup
  setupCarousel() {
    const leftArrow = document.querySelector('.arrow');
    const rightArrow = document.querySelector('.arrow-2');
    
    this.carouselItems = [
      {
        element: document.querySelector('.product-card-2'),
        id: 1
      },
      {
        element: document.querySelector('.overlap-wrapper'),
        id: 2
      },
      {
        element: document.querySelector('.product-card-3'),
        id: 3
      }
    ];

    if (leftArrow) {
      leftArrow.addEventListener('click', () => this.moveCarousel('left'));
      leftArrow.style.cursor = 'pointer';
    }
    
    if (rightArrow) {
      rightArrow.addEventListener('click', () => this.moveCarousel('right'));
      rightArrow.style.cursor = 'pointer';
    }

    // Setup hover effects for carousel items
    this.setupCarouselHovers();
  }

  setupCarouselHovers() {
    const carouselCards = document.querySelectorAll('.items-cards .product-card-2, .items-cards .overlap-wrapper, .items-cards .product-card-3');
    
    carouselCards.forEach((card, index) => {
      card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.05)';
        card.style.boxShadow = '0 15px 35px rgba(0,0,0,0.2)';
        card.style.zIndex = '10';
        card.style.transition = 'all 0.3s ease';
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
        card.style.boxShadow = 'none';
        card.style.zIndex = '1';
      });
    });
  }

  moveCarousel(direction) {
    const carousel = document.querySelector('.items-cards');
    const cards = carousel.querySelectorAll('.product-card-2, .overlap-wrapper, .product-card-3');
    
    if (direction === 'left') {
      this.currentCarouselIndex = Math.max(0, this.currentCarouselIndex - 1);
    } else {
      this.currentCarouselIndex = Math.min(cards.length - 1, this.currentCarouselIndex + 1);
    }

    // Animate carousel movement
    cards.forEach((card, index) => {
      const offset = (index - this.currentCarouselIndex) * 320;
      card.style.transform = `translateX(${offset}px)`;
      card.style.transition = 'transform 0.5s ease';
      
      if (index === this.currentCarouselIndex) {
        card.classList.add('active-carousel-item');
      } else {
        card.classList.remove('active-carousel-item');
      }
    });

    this.showNotification(`Viewing item ${this.currentCarouselIndex + 1} of ${cards.length}`, 'info');
  }

  // Add to Cart Functionality
  setupAddToCart() {
    // Setup add to cart buttons for all product cards
    document.addEventListener('click', (e) => {
      if (e.target.closest('.add-to-cart-btn') || e.target.closest('.img-2')) {
        e.preventDefault();
        const productCard = e.target.closest('.product-card, .product-card-2, .overlap-wrapper, .product-card-3');
        if (productCard) {
          const productId = this.getProductIdFromCard(productCard);
          this.addToCart(productId);
        }
      }
    });

    // Cart icon click
    const cartIcon = document.querySelector('.card-6');
    const cartBadge = document.getElementById('cart-badge');
    
    if (cartIcon) {
      cartIcon.addEventListener('click', () => this.openCartModal());
      cartIcon.style.cursor = 'pointer';
    }
    
    if (cartBadge) {
      cartBadge.addEventListener('click', () => this.openCartModal());
      cartBadge.style.cursor = 'pointer';
    }
  }

  getProductIdFromCard(card) {
    // Get product ID from data attribute or determine from card content
    const dataId = card.dataset.productId;
    if (dataId) return parseInt(dataId);
    
    const productName = card.querySelector('.text-wrapper-5, .text-wrapper-12');
    if (productName) {
      const name = productName.textContent.trim();
      const product = this.products.find(p => p.name === name);
      return product ? product.id : 1;
    }
    return 1;
  }

  addToCart(productId) {
    const product = this.products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = this.cart.find(item => item.id === productId);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.cart.push({ ...product, quantity: 1 });
    }

    this.saveCartToStorage();
    this.updateCartUI();
    this.showNotification(`${product.name} added to cart!`, 'success');
    this.animateCartIcon();
  }

  updateCartUI() {
    const cartBadge = document.getElementById('cart-badge');
    const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (cartBadge) {
      cartBadge.textContent = totalItems;
      cartBadge.style.display = totalItems > 0 ? 'flex' : 'none';
      cartBadge.style.alignItems = 'center';
      cartBadge.style.justifyContent = 'center';
      cartBadge.style.fontSize = '10px';
      cartBadge.style.fontWeight = 'bold';
      cartBadge.style.color = '#000';
    }
  }

  animateCartIcon() {
    const cartIcon = document.querySelector('.card-6');
    if (cartIcon) {
      cartIcon.style.animation = 'cartBounce 0.6s ease';
      setTimeout(() => {
        cartIcon.style.animation = '';
      }, 600);
    }
  }

  // Modal Setup
  setupModals() {
    this.setupRequestDishModal();
    this.setupCartModal();
    this.setupImageModal();
  }

  setupRequestDishModal() {
    const requestBtn = document.getElementById('request-dish-btn');
    const modal = document.getElementById('request-dish-modal');
    
    if (!requestBtn || !modal) return;
    
    const closeBtn = modal.querySelector('.close');
    const cancelBtn = modal.querySelector('.cancel-btn');
    const form = document.getElementById('request-dish-form');

    requestBtn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.style.display = 'flex';
      document.body.classList.add('no-scroll');
    });

    const closeModal = () => {
      modal.style.display = 'none';
      document.body.classList.remove('no-scroll');
      document.body.style.overflow = 'auto';
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleRequestDishSubmit(form);
        closeModal();
      });
    }

    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  setupCartModal() {
    const modal = document.getElementById('cart-modal');
    if (!modal) return;
    
    const closeBtn = modal.querySelector('.close');
    const cancelBtn = modal.querySelector('.cancel-btn');
    const checkoutBtn = modal.querySelector('.submit-btn');

    const closeModal = () => {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto';
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        this.handleCheckout();
        closeModal();
      });
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }


  setupImageModal() {
    const modal = document.getElementById('image-modal');
    if (!modal) return;
    
    const closeBtn = modal.querySelector('.close');
    const addToCartBtn = modal.querySelector('.add-to-cart-modal-btn');

    const closeModal = () => {
      modal.style.display = 'none';
      document.body.classList.remove('no-scroll');
      document.body.style.overflow = 'auto';
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    if (addToCartBtn) {
      addToCartBtn.addEventListener('click', () => {
        const productId = parseInt(modal.dataset.productId);
        this.addToCart(productId);
        closeModal();
      });
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  openCartModal() {
    const modal = document.getElementById('cart-modal');
    const cartItems = document.getElementById('cart-items');
    const totalAmount = document.getElementById('cart-total-amount');

    if (!modal || !cartItems || !totalAmount) return;

    // Clear existing items
    cartItems.innerHTML = '';

    if (this.cart.length === 0) {
      cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
      totalAmount.textContent = '0';
    } else {
      let total = 0;
      this.cart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
          <img src="${item.image}" alt="${item.name}" class="cart-item-image">
          <div class="cart-item-details">
            <h4>${item.name}</h4>
            <p>₹${item.price} x ${item.quantity}</p>
          </div>
          <div class="cart-item-controls">
            <button onclick="app.updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
            <span>${item.quantity}</span>
            <button onclick="app.updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
            <button onclick="app.removeFromCart(${item.id})" class="remove-btn">×</button>
          </div>
        `;
        cartItems.appendChild(itemElement);
        total += item.price * item.quantity;
      });
      totalAmount.textContent = total;
    }

    modal.style.display = 'block';
    document.body.style.overflow = 'auto';
  }

  // Image Hover Effects
  setupImageHovers() {
    const productImages = document.querySelectorAll('.product-card img, .overlap-wrapper img, .product-card-2 img, .product-card-3 img, .img-3, .pexels-omar-mahmood');
    
    productImages.forEach(img => {
      img.addEventListener('click', (e) => {
        e.preventDefault();
        const productCard = img.closest('.product-card, .overlap-wrapper, .product-card-2, .product-card-3');
        if (productCard) {
          this.openImageModal(img, productCard);
        }
      });

      // Hover effect
      img.addEventListener('mouseenter', () => {
        img.style.transform = 'scale(1.1)';
        img.style.transition = 'transform 0.3s ease';
        img.style.cursor = 'pointer';
      });

      img.addEventListener('mouseleave', () => {
        img.style.transform = 'scale(1)';
      });
    });
  }

  openImageModal(img, productCard) {
    const modal = document.getElementById('image-modal');
    const modalImage = document.getElementById('modal-image');
    const modalName = document.getElementById('modal-dish-name');
    const modalDescription = document.getElementById('modal-dish-description');
    const modalPrice = document.getElementById('modal-dish-price');

    if (!modal || !modalImage || !modalName || !modalDescription || !modalPrice) return;

    const productName = productCard.querySelector('.text-wrapper-5, .text-wrapper-12');
    const productPrice = productCard.querySelector('.text-wrapper-6, .text-wrapper-8');
    const product = this.products.find(p => p.name === productName?.textContent.trim());

    modalImage.src = img.src;
    modalName.textContent = productName?.textContent || 'Delicious Food';
    modalDescription.textContent = product?.description || 'A delicious homemade dish prepared with love and care.';
    modalPrice.textContent = productPrice?.textContent.replace('₹', '') || '150';
    modal.dataset.productId = product?.id || '1';

    modal.style.display = 'flex';
    document.body.classList.add('no-scroll');
    document.body.style.overflow = 'auto';
  }

  // Search Functionality
  setupSearch() {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');

    if (searchInput) {
      searchInput.addEventListener('input', this.debounce((e) => {
        this.handleSearch(e.target.value);
      }, 300));

      searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          this.handleSearch(searchInput.value);
        }
      });
    }
    document.documentElement.style.overflow = '';
document.documentElement.style.position = '';
document.documentElement.style.height = '';


    if (searchBtn) {
      searchBtn.addEventListener('click', () => {
        const input = document.getElementById('search-input');
        if (input) {
          this.handleSearch(input.value);
        }
      });
    }
  }

  handleSearch(query) {
    if (!query.trim()) {
      this.showNotification('Please enter a search term', 'info');
      return;
    }

    // Simulate search
    this.showNotification(`Searching for "${query}"...`, 'info');
    
    // Scroll to menu section
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({
        behavior: 'smooth'
      });
    }
  }

  // Contact Form
  setupContactForm() {
    const form = document.querySelector('.contact-us-box');
    const submitBtn = document.getElementById('contact-submit');

    // Convert placeholders to inputs
    this.convertContactFormToInputs(form);

    if (submitBtn) {
      submitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.handleContactSubmit();
      });
    }
  }

  convertContactFormToInputs(form) {
    if (!form) return;
    
    const nameField = form.querySelector('.div-wrapper .text-wrapper-2');
    const emailField = form.querySelector('.search-input-3 .text-wrapper-2');
    const messageField = form.querySelector('.search-input .text-wrapper-2');

    if (nameField) {
      const input = this.createInput('text', 'Your Name', 'contact-name');
      nameField.parentNode.replaceChild(input, nameField);
    }

    if (emailField) {
      const input = this.createInput('email', 'Your e-mail', 'contact-email');
      emailField.parentNode.replaceChild(input, emailField);
    }

    if (messageField) {
      const textarea = document.createElement('textarea');
      textarea.placeholder = 'Your message';
      textarea.className = 'contact-message';
      textarea.style.cssText = `
        border: none;
        outline: none;
        background: transparent;
        font-family: "Roboto", Helvetica;
        font-size: 16px;
        width: 100%;
        height: 100%;
        padding: 18px 22px;
        resize: none;
        color: var(--textblack-caption);
      `;
      messageField.parentNode.replaceChild(textarea, messageField);
    }
  }

  createInput(type, placeholder, className) {
    const input = document.createElement('input');
    input.type = type;
    input.placeholder = placeholder;
    input.className = className;
    input.style.cssText = `
      border: none;
      outline: none;
      background: transparent;
      font-family: "Roboto", Helvetica;
      font-size: 16px;
      width: 100%;
      padding: 18px 22px;
      color: var(--textblack-caption);
    `;
    return input;
  }

  handleContactSubmit() {
    const name = document.querySelector('.contact-name')?.value;
    const email = document.querySelector('.contact-email')?.value;
    const message = document.querySelector('.contact-message')?.value;

    if (!name || !email || !message) {
      this.showNotification('Please fill in all fields', 'error');
      return;
    }

    if (!this.isValidEmail(email)) {
      this.showNotification('Please enter a valid email address', 'error');
      return;
    }

    this.showLoading(true);

    setTimeout(() => {
      this.showLoading(false);
      this.showNotification('Thank you! We\'ll contact you within 48 hours.', 'success');
      
      // Clear form
      document.querySelector('.contact-name').value = '';
      document.querySelector('.contact-email').value = '';
      document.querySelector('.contact-message').value = '';
    }, 2000);
  }

  // Mobile Menu
  setupMobileMenu() {
    const header = document.querySelector('.header');
    if (header && window.innerWidth <= 768) {
      const menuToggle = document.createElement('button');
      menuToggle.className = 'mobile-menu-toggle';
      menuToggle.innerHTML = '☰';
      menuToggle.style.cssText = `
        display: block;
        background: none;
        border: none;
        color: white;
        font-size: 24px;
        cursor: pointer;
        position: absolute;
        right: 20px;
        top: 50%;
        transform: translateY(-50%);
        z-index: 1000;
      `;
      
      header.appendChild(menuToggle);
      
      menuToggle.addEventListener('click', () => {
        const menu = document.querySelector('.main-menu-top-2');
        if (menu) {
          menu.classList.toggle('mobile-open');
        }
      });
    }
  }

  // Utility Functions
  handleRequestDishSubmit(form) {
    const formData = new FormData(form);
    const dishData = Object.fromEntries(formData);
    
    this.showLoading(true);
    
    setTimeout(() => {
      this.showLoading(false);
      this.showNotification('Your dish request has been submitted! We\'ll get back to you soon.', 'success');
      form.reset();
    }, 2000);
  }

  handleCheckout() {
    if (this.cart.length === 0) {
      this.showNotification('Your cart is empty', 'error');
      return;
    }

    this.showLoading(true);
    
    setTimeout(() => {
      this.showLoading(false);
      this.showNotification('Order placed successfully! You\'ll receive a confirmation email shortly.', 'success');
      this.cart = [];
      this.saveCartToStorage();
      this.updateCartUI();
    }, 3000);
  }

  updateCartQuantity(productId, quantity) {
    const item = this.cart.find(item => item.id === productId);
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        item.quantity = quantity;
        this.saveCartToStorage();
        this.updateCartUI();
        this.openCartModal(); // Refresh modal
      }
    }
  }

  removeFromCart(productId) {
    this.cart = this.cart.filter(item => item.id !== productId);
    this.saveCartToStorage();
    this.updateCartUI();
    this.openCartModal(); // Refresh modal
    this.showNotification('Item removed from cart', 'info');
  }

  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 15px 20px;
      border-radius: 8px;
      color: white;
      font-weight: bold;
      z-index: 10000;
      transform: translateX(100%);
      transition: transform 0.3s ease;
      max-width: 300px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    switch(type) {
      case 'success':
        notification.style.backgroundColor = '#1ac073';
        break;
      case 'error':
        notification.style.backgroundColor = '#e74c3c';
        break;
      case 'info':
        notification.style.backgroundColor = '#3498db';
        break;
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (document.body.contains(notification)) {
          document.body.removeChild(notification);
        }
      }, 300);
    }, 4000);
  }

  showLoading(show) {
    let loader = document.querySelector('.loading-overlay');
    
    if (show && !loader) {
      loader = document.createElement('div');
      loader.className = 'loading-overlay';
      loader.innerHTML = '<div class="spinner"></div>';
      loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
      `;
      
      const spinner = loader.querySelector('.spinner');
      spinner.style.cssText = `
        width: 50px;
        height: 50px;
        border: 5px solid #f3f3f3;
        border-top: 5px solid #1ac073;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      `;
      
      document.body.appendChild(loader);
    } else if (!show && loader) {
      document.body.removeChild(loader);
    }
  }

  saveCartToStorage() {
    localStorage.setItem('jtgeats_cart', JSON.stringify(this.cart));
  }

  loadCartFromStorage() {
    const saved = localStorage.getItem('jtgeats_cart');
    if (saved) {
      this.cart = JSON.parse(saved);
    }
  }

  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }
}

// Initialize the application
let app;
document.addEventListener('DOMContentLoaded', () => {
  app = new JTGeatsApp();
});

// Add enhanced CSS
const style = document.createElement('style');
style.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  
  @keyframes cartBounce {
    0%, 20%, 60%, 100% { transform: translateY(0); }
    40% { transform: translateY(-8px); }
    80% { transform: translateY(-4px); }
  }
  
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .animate-in {
    animation: fadeInUp 0.6s ease forwards;
  }
  
  .header.scrolled {
    background-color: rgba(26, 192, 115, 0.95);
    backdrop-filter: blur(10px);
    transition: all 0.3s ease;
    box-shadow: 0 2px 20px rgba(0,0,0,0.1);
  }
  
  .product-card {
    transition: all 0.3s ease;
    cursor: pointer;
  }
  
  .product-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 35px rgba(0,0,0,0.15);
  }
  
  .add-to-cart-btn {
    background: none;
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .add-to-cart-btn:hover {
    transform: scale(1.1);
  }
  
  .arrow, .arrow-2 {
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .arrow:hover, .arrow-2:hover {
    transform: scale(1.1);
    filter: brightness(1.2);
  }
  
  .active-carousel-item {
    z-index: 5;
    transform: scale(1.05) !important;
  }
  
  .items-cards {
    overflow: hidden;
    position: relative;
  }
  
  html {
    scroll-behavior: smooth;
  }
  
  a {
    text-decoration: none;
    color: inherit;
    transition: color 0.3s ease;
  }
  
  a:hover {
    color: var(--secondaryyello);
  }
  
  @media (max-width: 768px) {
    .mobile-menu-toggle {
      display: block !important;
    }
    
    .main-menu-top-2 {
      display: none;
      position: absolute;
      top: 100%;
      left: 0;
      width: 100%;
      background: rgba(26, 192, 115, 0.95);
      flex-direction: column;
      padding: 20px;
      backdrop-filter: blur(10px);
    }
    
    .main-menu-top-2.mobile-open {
      display: flex;
    }
    
    .seach-and-cart {
      position: relative;
      right: 60px;
    }
  }
`;

function setupVideoToggle() {
  const video = document.getElementById('promo-video');
  const playIcon = document.getElementById('play-icon-overlay');

  if (!video || !playIcon) return;

  const toggleVideo = () => {
    if (video.paused) {
      video.play();
      playIcon.style.display = 'none';
    } else {
      video.pause();
      playIcon.style.display = 'block';
    }
  };

  video.addEventListener('click', toggleVideo);
  playIcon.addEventListener('click', toggleVideo);

  // Show play icon initially if video is paused
  video.addEventListener('pause', () => {
    playIcon.style.display = 'block';
  });

  video.addEventListener('play', () => {
    playIcon.style.display = 'none';
  });
}


window.onload = () => {
  setupVideoToggle(); 
};


document.head.appendChild(style);

