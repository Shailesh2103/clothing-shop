/* ==========================================================================
   WILD FIRE - Modern Liquid Theme JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // --- PRODUCT DATA STORE ---
    const productsData = {
        s1: {
            name: "Ember Linen Casual Shirt",
            price: "$65.00",
            priceNum: 65.00,
            image: "images/prod_shirt.png",
            category: "shirt",
            desc: "Crafted from highly sustainable organic linen and bamboo cotton, the Ember Casual Shirt features a relaxed modern profile. Specially washed to provide a smooth, flowing drape and finished with natural shell buttons, it's perfect for a lightweight warm weather style.",
            fit: "Contemporary Relaxed",
            fabric: "70% Organic Linen, 30% Bamboo Cotton",
            details: "Hidden placket, curved hem, soft unstructured collar"
        },
        s2: {
            name: "Eclipse Linen Casual Shirt",
            price: "$60.00",
            priceNum: 60.00,
            image: "images/prod_shirt.png",
            hueClass: "style-hue-shift",
            category: "shirt",
            desc: "A darker, eclipse-tinted variation of our signature linen shirt. Made from the same luxury organic blends, this edition goes through a cold-dyed process for a unique, fluid depth of dark shade.",
            fit: "Contemporary Relaxed",
            fabric: "70% Organic Linen, 30% Bamboo Cotton",
            details: "Unique cold-dyed finish, natural shell buttons"
        },
        t1: {
            name: "Pyro Graphic Oversized Tee",
            price: "$45.00",
            priceNum: 45.00,
            image: "images/prod_tshirt.png",
            category: "tshirt",
            desc: "Featuring custom-designed Wild Fire typography, the Pyro Graphic Tee is constructed from double-yarn heavy cotton. The oversized fit offers a loose drop-shoulder style with structural drape that retains its shape wash after wash.",
            fit: "Oversized Streetwear Fit",
            fabric: "100% Heavyweight Cotton (240 GSM)",
            details: "Thick rib neckband, digital print graphics"
        },
        t2: {
            name: "Nebula Graphic Streetwear Tee",
            price: "$40.00",
            priceNum: 40.00,
            image: "images/prod_tshirt.png",
            hueClass: "style-hue-shift-blue",
            category: "tshirt",
            desc: "Enter a celestial design plane. Inspired by cosmic dust and liquid nebula flows, this heavyweight graphic tee features reflective design lines that shimmer under low studio lighting.",
            fit: "Oversized Streetwear Fit",
            fabric: "100% Heavyweight Cotton (240 GSM)",
            details: "Reflective typography detail, thick rib collar"
        },
        j1: {
            name: "Wildfire Distressed Jeans",
            price: "$85.00",
            priceNum: 85.00,
            image: "images/prod_jeans.png",
            category: "jeans",
            desc: "Engineered from raw Japanese denim, the Wildfire Distressed Jeans are washed down for a worn-in feel. Featuring signature hand-distressed detailing on the knee and thigh, finished with branded metal rivets.",
            fit: "Relaxed Slim Fit",
            fabric: "98% Organic Cotton Denim, 2% Elastane",
            details: "Hand-distressed knees, branded metal hardware, zip fly"
        },
        j2: {
            name: "Obsidian Relaxed Denim Jeans",
            price: "$90.00",
            priceNum: 90.00,
            image: "images/prod_jeans.png",
            hueClass: "style-hue-shift-dark",
            category: "jeans",
            desc: "Deep obsidian black wash denim that serves as the foundation for any modular outfit. Relaxed through the hip with a slight taper, blending comfort and streetwear utility.",
            fit: "Relaxed Tapered Fit",
            fabric: "100% Organic Rigid Denim",
            details: "5-pocket design, reinforced rivets, matte black hardware"
        },
        f1: {
            name: "Charcoal Double Blazer",
            price: "$145.00",
            priceNum: 145.00,
            image: "images/prod_formal.png",
            category: "formal",
            desc: "Reimagining classic formalwear with modern liquid lines. The Charcoal Double-Breasted Blazer features structured shoulders, peak lapels, and a fluid back vent that allows dynamic movement without wrinkling.",
            fit: "Structured Slim Fit",
            fabric: "65% Merino Wool, 35% Lyocell Blend",
            details: "Double-breasted front, peak lapels, signature silk lining"
        },
        jd1: {
            name: "Emerald Luxury Silk Jodi",
            price: "$125.00",
            priceNum: 125.00,
            image: "images/prod_jodi.png",
            category: "jodi",
            desc: "A stunning fusion Jodi traditional matching set. We combine premium mulberry silk and raw cotton to craft a short designer kurta and matching utility trousers. Rich emerald green colors highlight cultural elegance with a streetwise cut.",
            fit: "Contemporary Ethnic Regular",
            fabric: "50% Mulberry Silk, 50% Handloom Cotton",
            details: "Concealed half-placket, side slits on kurta, elasticated trouser waistband"
        }
    };

    // --- TOAST ALERTS SYSTEM ---
    const toastContainer = document.querySelector('.toast-container');
    
    window.showToast = function(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff4d22" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            <span>${message}</span>
        `;
        toastContainer.appendChild(toast);
        
        // Auto remove after animation completes
        setTimeout(() => {
            toast.remove();
        }, 4000);
    };


    // --- CART STATE MANAGEMENT ---
    let cart = [];
    const cartBadge = document.querySelector('.cart-badge');
    const cartDrawer = document.querySelector('.cart-drawer');
    const cartOverlay = document.querySelector('.cart-drawer-overlay');
    const cartToggle = document.querySelector('.cart-toggle');
    const cartClose = document.querySelector('.cart-close-btn');
    const cartCloseLink = document.querySelector('.cart-close-btn-link');
    const cartItemsWrapper = document.querySelector('.cart-items-container');
    const cartSubtotalText = document.querySelector('.cart-subtotal-val');
    const checkoutBtn = document.querySelector('.checkout-btn');

    // Toggle drawer functions
    function openCart() {
        cartDrawer.classList.add('open');
        cartOverlay.classList.add('open');
    }

    function closeCart() {
        cartDrawer.classList.remove('open');
        cartOverlay.classList.remove('open');
    }

    if (cartToggle) cartToggle.addEventListener('click', openCart);
    if (cartClose) cartClose.addEventListener('click', closeCart);
    if (cartCloseLink) cartCloseLink.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

    // Add item to cart logic
    window.addToCart = function(prodId, size) {
        const prod = productsData[prodId];
        if (!prod) return;

        // Check if item of same ID and size exists
        const existingIndex = cart.findIndex(item => item.id === prodId && item.size === size);
        
        if (existingIndex > -1) {
            cart[existingIndex].quantity += 1;
        } else {
            cart.push({
                id: prodId,
                name: prod.name,
                price: prod.priceNum,
                image: prod.image,
                hueClass: prod.hueClass || '',
                size: size,
                quantity: 1
            });
        }
        
        showToast(`${prod.name} (Size ${size}) added to bag!`);
        updateCartUI();
        openCart();
    };

    // Remove item from cart
    window.removeFromCart = function(index) {
        const item = cart[index];
        cart.splice(index, 1);
        showToast(`${item.name} removed from bag.`);
        updateCartUI();
    };

    // Update Cart HTML and Badge
    function updateCartUI() {
        // Update badge total quantity
        const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartBadge.textContent = totalQty;

        // Render list
        if (cart.length === 0) {
            cartItemsWrapper.innerHTML = `
                <div class="empty-cart-message">
                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="20.5" r="1"></circle><circle cx="18" cy="20.5" r="1"></circle><path d="M2.5 2.5h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6l1.6-8.4H7.1"></path></svg>
                    <p>Your shopping bag is empty.</p>
                    <button class="btn-primary-sm" onclick="document.querySelector('.cart-close-btn').click();"><span>Continue Shopping</span></button>
                </div>
            `;
            cartSubtotalText.textContent = "$0.00";
        } else {
            let html = '';
            let subtotal = 0;
            
            cart.forEach((item, index) => {
                const totalItemPrice = item.price * item.quantity;
                subtotal += totalItemPrice;
                
                html += `
                    <div class="cart-item">
                        <div class="cart-item-img-wrap">
                            <img src="${item.image}" alt="${item.name}" class="cart-item-img ${item.hueClass}">
                        </div>
                        <div class="cart-item-details">
                            <div>
                                <h4 class="cart-item-name">${item.name}</h4>
                                <p class="cart-item-meta">Size: ${item.size} | Qty: ${item.quantity}</p>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <span class="cart-item-price">$${totalItemPrice.toFixed(2)}</span>
                                <button class="cart-item-remove-btn" onclick="removeFromCart(${index})">Remove</button>
                            </div>
                        </div>
                    </div>
                `;
            });
            
            cartItemsWrapper.innerHTML = html;
            cartSubtotalText.textContent = `$${subtotal.toFixed(2)}`;
        }
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showToast("Please add items to your bag before checking out.");
            } else {
                showToast("Thank you for your order! Checkout simulation successful.");
                cart = [];
                updateCartUI();
                closeCart();
            }
        });
    }


    // --- MODERN STICKY HEADER ---
    const mainHeader = document.querySelector('.main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            mainHeader.classList.add('scrolled');
        } else {
            mainHeader.classList.remove('scrolled');
        }
    });


    // --- MOBILE DRAWER NAVIGATION ---
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileDrawer = document.querySelector('.mobile-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('open');
            mobileDrawer.classList.toggle('open');
        });
    }

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('open');
            mobileDrawer.classList.remove('open');
        });
    });


    // --- LIQUID SLIDING INDICATOR UTILITY ---
    // Works generically for nav link indicator and product filter tab indicator
    function initLiquidIndicator(containerSelector, itemSelector, indicatorSelector, triggerType = 'click') {
        const container = document.querySelector(containerSelector);
        const indicator = document.querySelector(indicatorSelector);
        const items = document.querySelectorAll(itemSelector);

        if (!container || !indicator || items.length === 0) return;

        function updatePosition(activeItem) {
            // Find sizes and positions relative to container
            const containerRect = container.getBoundingClientRect();
            const activeRect = activeItem.getBoundingClientRect();
            
            const offsetLeft = activeRect.left - containerRect.left;
            const width = activeRect.width;

            // Apply styles
            indicator.style.left = `${offsetLeft}px`;
            indicator.style.width = `${width}px`;
        }

        // Initialize position on active element
        const initialActive = container.querySelector('.active') || items[0];
        if (initialActive) {
            // Delay slightly to ensure page layout calculations are complete
            setTimeout(() => updatePosition(initialActive), 100);
        }

        // Add events
        items.forEach(item => {
            item.addEventListener(triggerType, (e) => {
                // Remove active from peers
                items.forEach(peer => peer.classList.remove('active'));
                
                // Add active to selected
                item.classList.add('active');
                
                // Update slider location
                updatePosition(item);
            });
        });

        // Recalculate on window resize
        window.addEventListener('resize', () => {
            const currentActive = container.querySelector('.active');
            if (currentActive) updatePosition(currentActive);
        });
    }

    // Nav Bar Liquid Selector
    initLiquidIndicator('.nav-links', '.nav-item', '.nav-indicator');

    // Product Category Liquid Selector
    initLiquidIndicator('.tabs-container', '.tab-btn', '.tab-indicator');


    // --- HERO SLIDER SHOWCASE ---
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.slider-control.prev');
    const nextBtn = document.querySelector('.slider-control.next');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        // Reset intervals to prevent jumping right after manual click
        resetSlideTimer();

        // Bounds check
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }

        // Update slides classes
        slides.forEach((slide, i) => {
            if (i === currentSlide) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });

        // Update dots classes
        dots.forEach((dot, i) => {
            if (i === currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    function resetSlideTimer() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 7000); // Progress every 7 seconds
    }

    // Bind slider arrow actions
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    // Bind dots clicks
    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            showSlide(i);
        });
    });

    // Start auto slide
    resetSlideTimer();


    // --- PRODUCT FILTER CATEGORIES ---
    const filterButtons = document.querySelectorAll('.tab-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const category = button.getAttribute('data-category');

            productCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');

                if (category === 'all' || cardCategory === category) {
                    // Show item: Fade in scale
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    // Hide item: Fade out scale
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.92)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 350);
                }
            });
        });
    });


    // --- SIZE SELECTORS LOGIC ---
    // Cards Sizing Button trigger
    const productGrid = document.getElementById('product-grid');
    if (productGrid) {
        productGrid.addEventListener('click', (e) => {
            const sizeBtn = e.target.closest('.size-option');
            if (sizeBtn) {
                const parent = sizeBtn.parentElement;
                // Deactivate all sibling buttons
                parent.querySelectorAll('.size-option').forEach(btn => btn.classList.remove('active'));
                // Activate clicked size
                sizeBtn.classList.add('active');
            }
            
            // Add to bag button trigger
            const addToBagBtn = e.target.closest('.add-to-cart-btn');
            if (addToBagBtn) {
                const card = addToBagBtn.closest('.product-card');
                const prodId = card.getAttribute('data-id');
                const selectedSizeElement = card.querySelector('.size-option.active');
                
                if (!selectedSizeElement) {
                    showToast("Please choose a size first.");
                    return;
                }
                
                const size = selectedSizeElement.getAttribute('data-size');
                addToCart(prodId, size);
            }
        });
    }

    // Modal Sizing Button trigger
    const modalSizeOptions = document.querySelector('.modal-size-options');
    if (modalSizeOptions) {
        modalSizeOptions.addEventListener('click', (e) => {
            const sizeBtn = e.target.closest('.modal-size-option');
            if (sizeBtn) {
                modalSizeOptions.querySelectorAll('.modal-size-option').forEach(btn => btn.classList.remove('active'));
                sizeBtn.classList.add('active');
            }
        });
    }


    // --- QUICK VIEW MODAL LOGIC ---
    const modal = document.querySelector('.product-modal');
    const modalOverlay = document.querySelector('.modal-overlay');
    const modalClose = document.querySelector('.modal-close-btn');
    const modalImg = document.querySelector('.modal-main-img');
    const modalTitle = document.querySelector('.modal-title');
    const modalPrice = document.querySelector('.modal-price');
    const modalDesc = document.querySelector('.modal-desc');
    const specFit = document.querySelector('.spec-item:nth-child(1)');
    const specFabric = document.querySelector('.spec-item:nth-child(2)');
    const specDetail = document.querySelector('.spec-item:nth-child(3)');
    const modalAddBtn = document.querySelector('.modal-add-btn');
    let currentModalProductId = null;

    function openModal(prodId) {
        const prod = productsData[prodId];
        if (!prod) return;

        currentModalProductId = prodId;

        // Populate Modal Fields
        modalImg.src = prod.image;
        
        // Handle Hue Shifts
        modalImg.className = 'modal-main-img';
        if (prod.hueClass) {
            modalImg.classList.add(prod.hueClass);
        }

        modalTitle.textContent = prod.name;
        modalPrice.textContent = prod.price;
        modalDesc.textContent = prod.desc;
        
        specFit.innerHTML = `<strong>Fit:</strong> ${prod.fit}`;
        specFabric.innerHTML = `<strong>Fabric:</strong> ${prod.fabric}`;
        specDetail.innerHTML = `<strong>Detailing:</strong> ${prod.details}`;

        // Setup size options list matching category sizes (e.g. Waist sizing for jeans)
        const sizeOptionsContainer = document.querySelector('.modal-size-options');
        
        // Sizing options based on category
        let sizes = ['S', 'M', 'L', 'XL'];
        if (prod.category === 'jeans') {
            sizes = ['30', '32', '34', '36'];
        } else if (prod.category === 'formal') {
            sizes = ['48', '50', '52', '54'];
        }

        let sizesHtml = '';
        sizes.forEach((sz, idx) => {
            // Set first or second index as active by default
            const activeClass = idx === 1 ? 'active' : '';
            sizesHtml += `<button class="modal-size-option ${activeClass}" data-size="${sz}">${sz}</button>`;
        });
        sizeOptionsContainer.innerHTML = sizesHtml;

        // Show Modal
        modal.classList.add('open');
        modalOverlay.classList.add('open');
    }

    function closeModal() {
        modal.classList.remove('open');
        modalOverlay.classList.remove('open');
        currentModalProductId = null;
    }

    // Bind click events on product grid for Quick View clicks
    if (productGrid) {
        productGrid.addEventListener('click', (e) => {
            const quickBtn = e.target.closest('.quick-view-btn');
            if (quickBtn) {
                const card = quickBtn.closest('.product-card');
                const id = card.getAttribute('data-id');
                openModal(id);
            }
        });
    }

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

    // Modal Add To Bag action
    if (modalAddBtn) {
        modalAddBtn.addEventListener('click', () => {
            if (!currentModalProductId) return;
            const activeSizeElement = document.querySelector('.modal-size-option.active');
            if (!activeSizeElement) {
                showToast("Please choose a size first.");
                return;
            }
            const size = activeSizeElement.getAttribute('data-size');
            addToCart(currentModalProductId, size);
            closeModal();
        });
    }
    
    // Bind ESC key to close modal/drawer
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            closeCart();
        }
    });

});
