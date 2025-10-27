// -----------------------------------------------------------
// 1. تعريف بيانات المنتجات (الآن مع صور مناسبة لكل قسم)
// -----------------------------------------------------------
let cartItems = [];
let wishlistItems = [];
let currentLang = 'ar';

const allProducts = [
    { id: 'M001', nameAr: 'بدلة رجالية كلاسيكية', nameEn: 'Classic Men\'s Suit', price: 180, quantity: 1, category: 'men-clothing', tags: ['بدل', 'رسمي', 'ملابس'], 
      image: 'https://image.made-in-china.com/202f0j00uqGcgprRVMoP/Elegant-Suits-Custom-Men-Wedding-Suits-Slim-Formal-Business-Suits-Men-Suits.webp', 
      tagTextAr: 'رسمي', tagTextEn: 'Formal' },
      
    { id: 'M002', nameAr: 'قميص قطن أزرق', nameEn: 'Blue Cotton Shirt', price: 45, quantity: 1, category: 'men-clothing', tags: ['قمصان', 'يومي', 'ملابس'], 
      image: 'https://savilerowco.com/cdn/shop/files/blue-cotton-twill-classic-fit-striped-formal-shirt-single-cuff-1514blu_model-image-1.jpg?v=1738085215&width=1220', 
      tagTextAr: 'الأكثر مبيعًا', tagTextEn: 'Bestseller' },
      
    { id: 'M003', nameAr: 'سترة جلدية فاخرة', nameEn: 'Luxury Leather Jacket', price: 110, quantity: 1, category: 'men-clothing', tags: ['جاكيت', 'جلد', 'ملابس'], 
      image: 'https://thursdayboots.com/cdn/shop/files/1024x1024-Mens-Keanu-OldEnglish-100424-1_2b170b5d-c045-49da-a0bc-9794fd581a95_1024x1024.jpg?v=1744229846', 
      tagTextAr: 'جديد', tagTextEn: 'New' },
    
    { id: 'W001', nameAr: 'فستان صوفي طويل', nameEn: 'Long Wool Dress', price: 150, quantity: 1, category: 'women-clothing', tags: ['فساتين', 'شتاء', 'ملابس'], 
      image: 'https://xcdn.next.co.uk/Common/Items/Default/Default/ItemImages/3_4Ratio/SearchINT/Lge/F77851.jpg?im=Resize,width=450', 
      tagTextAr: 'حصري', tagTextEn: 'Exclusive' },
      
    { id: 'W002', nameAr: 'معطف نسائي أنيق', nameEn: 'Elegant Women\'s Coat', price: 220, quantity: 1, category: 'women-clothing', tags: ['معاطف', 'خارجية', 'ملابس'], 
      image: 'https://xcdn.next.co.uk/Common/Items/Default/Default/ItemImages/3_4Ratio/SearchINT/Lge/AM0080.jpg?im=Resize,width=450', 
      tagTextAr: 'الأكثر مبيعًا', tagTextEn: 'Bestseller' },
      
    { id: 'W003', nameAr: 'بلوزة حريرية مطبوعة', nameEn: 'Printed Silk Blouse', price: 65, quantity: 1, category: 'women-clothing', tags: ['بلوزة', 'صيف', 'ملابس'], 
      image: 'https://www.dhresource.com/webp/m/0x0/f2/albu/g21/M01/E0/A9/rBVaq2C6gvaANbBFAACruUtoUFs795.jpg', 
      tagTextAr: 'صفقة', tagTextEn: 'Deal' },
    
    { id: 'MS01', nameAr: 'حذاء رسمي جلد أسود', nameEn: 'Black Leather Formal Shoe', price: 89, quantity: 1, category: 'men-shoes', tags: ['أحذية', 'جلد', 'رجالي'], 
      image: 'https://cdn.accentuate.io/39804223258786/1625479025163/Albert-tassel-loafer-worn-with-socks.jpg', 
      tagTextAr: 'تخفيض', tagTextEn: 'Sale' },
      
    { id: 'MS02', nameAr: 'حذاء رياضي كلاسيكي', nameEn: 'Classic Trainers', price: 55, quantity: 1, category: 'men-shoes', tags: ['أحذية', 'رياضي', 'رجالي'], 
      image: 'https://baccabucci.com/cdn/shop/products/MG_3873.jpg?v=1618647090', 
      tagTextAr: 'يومي', tagTextEn: 'Casual' },
    
    { id: 'WS01', nameAr: 'حذاء كعب عالي كلاسيكي', nameEn: 'Classic High Heels', price: 75, quantity: 1, category: 'women-shoes', tags: ['أحذية', 'كعب', 'نسائي'], 
      image: 'https://img.kwcdn.com/product/fancy/e32afd13-bda2-4f28-82d3-6acdc26d5dbc.jpg', 
      tagTextAr: 'جديد', tagTextEn: 'New' },
      
    { id: 'WS02', nameAr: 'بوت شتوي نسائي', nameEn: 'Women\'s Winter Boots', price: 130, quantity: 1, category: 'women-shoes', tags: ['أحذية', 'بوت', 'نسائي'], 
      image: 'https://hoegl.com/media/wysiwyg/2ANNA0046-AnnaSalynskaya_1000x1000px.png', 
      tagTextAr: 'شتاء', tagTextEn: 'Winter' },
    
    { id: 'A001', nameAr: 'ساعة يد جلدية', nameEn: 'Leather Wrist Watch', price: 95, quantity: 1, category: 'accessories', tags: ['ساعات', 'اكسسوارات'], 
      image: 'https://sonerwatches.com/cdn/shop/articles/The_rectangular_watch_brand_-_Soner_Watches_34_5b4a7ca9-d545-4225-bba6-cf95a0b07a38.png?v=1739572354&width=2048', 
      tagTextAr: 'محدود', tagTextEn: 'Limited' },
      
    { id: 'A002', nameAr: 'وشاح صوفي فاخر', nameEn: 'Luxury Wool Scarf', price: 30, quantity: 1, category: 'accessories', tags: ['أوشحة', 'شتاء', 'اكسسوارات'], 
      image: 'https://elizabetta.net/cdn/shop/files/mens-blue-black-paisley-reversible-silk-wool-scarf_2048x.jpg?v=1760780667', 
      tagTextAr: 'صفقة', tagTextEn: 'Deal' }
];

// -----------------------------------------------------------
// 2. الدوال المساعدة للواجهة (UI Helpers)
// -----------------------------------------------------------

/** دالة بناء بطاقة المنتج **/
function createProductCard(product) {
    const name = currentLang === 'ar' ? product.nameAr : product.nameEn;
    const tagText = currentLang === 'ar' ? product.tagTextAr : product.tagTextEn;
    const desc = currentLang === 'ar' 
                 ? (product.tags.includes('ملابس') ? 'خياطة فاخرة وقَصَّات كلاسيكية.' : 'جودة عالية وتصميم عصري.') 
                 : (product.tags.includes('ملابس') ? 'Luxury tailoring and classic cuts.' : 'High quality and modern design.');

    const cartText = currentLang === 'ar' ? 'أضف للسلة' : 'Add to Cart';
    const isWishlisted = wishlistItems.some(item => item.id === product.id);
    const heartClass = isWishlisted ? 'fas wishlist-active' : 'far';

    const card = document.createElement('article');
    card.className = 'card product-card';
    card.setAttribute('data-id', product.id);
    card.setAttribute('data-category', product.category);
    card.setAttribute('data-tags', product.tags.join(',')); 

    card.innerHTML = `
        <img src="${product.image}" alt="${name}">
        <div class="card-body">
            <div class="product-title">${name}</div>
            <div class="product-desc">${desc}</div>
            <div class="price-row">
                <div class="price">${product.price.toFixed(2)} د.إ</div>
                <div class="tag">${tagText}</div>
            </div>
            <div class="product-actions">
                <button class="add-to-cart btn primary" data-id="${product.id}">${cartText}</button>
                <button class="add-to-wishlist btn" data-id="${product.id}"><i class="${heartClass} fa-heart"></i></button>
            </div>
        </div>
    `;
    return card;
}

/** دالة عرض المنتجات في الأقسام المخصصة **/
function renderProducts() {
    // تحديد الأقسام
    const sections = {
        'men-clothing': document.getElementById('men-clothing-grid'),
        'women-clothing': document.getElementById('women-clothing-grid'),
        'men-shoes': document.getElementById('men-shoes-grid'),
        'women-shoes': document.getElementById('women-shoes-grid'),
        'accessories': document.getElementById('accessories-grid'),
    };

    // تفريغ الأقسام قبل البدء
    Object.values(sections).forEach(grid => grid ? grid.innerHTML = '' : null);
    
    // عرض المنتجات في الأقسام المناسبة
    allProducts.forEach(product => {
        const card = createProductCard(product);
        
        // تحديد القسم الصحيح لإضافة المنتج
        let targetSectionId;
        if (product.category === 'men-shoes') {
            targetSectionId = 'men-shoes-grid';
        } else if (product.category === 'women-shoes') {
            targetSectionId = 'women-shoes-grid';
        } else {
            targetSectionId = `${product.category}-grid`;
        }

        if (document.getElementById(targetSectionId)) {
            document.getElementById(targetSectionId).appendChild(card);
        }
    });
    
    // إعادة إعداد مستمعي الأحداث بعد إعادة بناء البطاقات
    setupProductEventListeners();
    setupScrollAnimations();
}

/** إعداد مستمعي أحداث السلة والمفضلة لكل البطاقات المضافة حديثاً **/
function setupProductEventListeners() {
    // 1. إضافة إلى السلة
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.onclick = function() {
            const productId = this.getAttribute('data-id');
            const product = allProducts.find(p => p.id === productId);
            if (product) {
                const existingItem = cartItems.find(item => item.id === productId);
                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    cartItems.push({...product, quantity: 1});
                }
                updateCartUI();
            }
        };
    });

    // 2. إضافة إلى المفضلة
    document.querySelectorAll('.add-to-wishlist').forEach(button => {
        button.onclick = function() {
            const productId = this.getAttribute('data-id');
            const index = wishlistItems.findIndex(item => item.id === productId);
            
            if (index > -1) {
                // إزالة
                wishlistItems.splice(index, 1);
                this.querySelector('i').className = 'far fa-heart'; // تغيير الأيقونة
            } else {
                // إضافة
                const product = allProducts.find(p => p.id === productId);
                if (product) {
                    wishlistItems.push(product);
                    this.querySelector('i').className = 'fas fa-heart wishlist-active'; // تغيير الأيقونة
                }
            }
            updateWishlistUI();
        };
    });
}

// -----------------------------------------------------------
// 3. منطق السلة والمفضلة (Cart & Wishlist Logic)
// -----------------------------------------------------------

function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartList = document.getElementById('cart-list');
    const cartTotal = document.getElementById('cart-total');
    let total = 0;

    if (!cartCount || !cartList || !cartTotal) return;

    // تحديث العدد في الأيقونة
    cartCount.textContent = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    // تحديث قائمة السلة
    cartList.innerHTML = '';
    
    if (cartItems.length === 0) {
        cartList.innerHTML = `<li style="justify-content:center;color:var(--muted)">${currentLang === 'ar' ? 'السلة فارغة.' : 'Cart is empty.'}</li>`;
    } else {
        cartItems.forEach(item => {
            const name = currentLang === 'ar' ? item.nameAr : item.nameEn;
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            const listItem = document.createElement('li');
            listItem.innerHTML = `
                <span>${name} (${item.quantity}x)</span>
                <strong>${itemTotal.toFixed(2)} د.إ</strong>
            `;
            cartList.appendChild(listItem);
        });
    }

    // تحديث الإجمالي
    const totalText = currentLang === 'ar' ? 'الإجمالي' : 'Total';
    cartTotal.innerHTML = `<strong>${totalText}: ${total.toFixed(2)} د.إ</strong>`;
}

function updateWishlistUI() {
    const wishlistCount = document.getElementById('wishlist-count');
    const wishlistList = document.getElementById('wishlist-list');

    if (!wishlistCount || !wishlistList) return;
    
    // تحديث العدد في الأيقونة
    wishlistCount.textContent = wishlistItems.length;

    // تحديث قائمة المفضلة
    wishlistList.innerHTML = '';
    
    if (wishlistItems.length === 0) {
        wishlistList.innerHTML = `<li style="justify-content:center;color:var(--muted)">${currentLang === 'ar' ? 'قائمة المفضلة فارغة.' : 'Wishlist is empty.'}</li>`;
    } else {
        wishlistItems.forEach(item => {
            const name = currentLang === 'ar' ? item.nameAr : item.nameEn;

            const listItem = document.createElement('li');
            listItem.innerHTML = `
                <span>${name}</span>
                <button class="add-to-cart btn primary small" data-id="${item.id}" style="padding: 6px 10px;font-size:13px">${currentLang === 'ar' ? 'أضف للسلة' : 'Add to Cart'}</button>
            `;
            wishlistList.appendChild(listItem);
        });
    }

    // يجب إعادة إعداد مستمعي حدث السلة للأزرار الجديدة في قائمة المفضلة
    setupProductEventListeners();
}

// -----------------------------------------------------------
// 4. منطق المودالات (Modals Logic)
// -----------------------------------------------------------

function setupModals() {
    const cartModal = document.getElementById('cart-modal');
    const wishlistModal = document.getElementById('wishlist-modal');
    const cartBtn = document.getElementById('cart-btn');
    const wishlistBtn = document.getElementById('wishlist-btn');
    const closeBtns = document.querySelectorAll('.modal .close-btn');

    if (cartModal) {
        cartBtn.onclick = () => {
            cartModal.style.display = 'flex';
            updateCartUI();
        };
    }
    
    if (wishlistModal) {
        wishlistBtn.onclick = () => {
            wishlistModal.style.display = 'flex';
            updateWishlistUI();
        };
    }
    
    closeBtns.forEach(btn => {
        btn.onclick = () => {
            btn.closest('.modal').style.display = 'none';
        };
    });

    window.onclick = (event) => {
        if (event.target === cartModal) {
            cartModal.style.display = 'none';
        }
        if (event.target === wishlistModal) {
            wishlistModal.style.display = 'none';
        }
    };
}

// -----------------------------------------------------------
// 5. منطق تغيير الثيم (Theme Toggle)
// -----------------------------------------------------------

function setupThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;

    themeToggle.onclick = () => {
        document.body.classList.toggle('dark-mode');
        const isDarkMode = document.body.classList.contains('dark-mode');
        // تحديث الأيقونة
        themeToggle.querySelector('i').className = isDarkMode ? 'fas fa-sun' : 'fas fa-moon';
    };
}

// -----------------------------------------------------------
// 6. منطق تغيير اللغة (Language Toggle)
// -----------------------------------------------------------

function updateLanguage(newLang) {
    currentLang = newLang;
    const isRtl = newLang === 'ar';
    document.getElementById('html-tag').setAttribute('lang', newLang);
    document.getElementById('html-tag').setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    document.getElementById('body').setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    document.getElementById('lang-toggle').setAttribute('data-lang', newLang);

    // تحديث نص زر التبديل
    document.getElementById('lang-text').textContent = isRtl ? 'English' : 'العربية';

    // تحديث العناوين ونصوص الأزرار باستخدام data-lang attributes
    document.querySelectorAll('[data-lang-key]').forEach(element => {
        const key = element.getAttribute('data-lang-key');
        const langText = element.getAttribute(`data-lang-${newLang}`) || element.getAttribute('data-lang-text');
        if (langText) {
            element.textContent = langText;
        }
    });

    // تحديث عناوين الصفحات
    document.title = document.querySelector('title').getAttribute(`data-lang-${newLang}`) || document.title;
    
    // تحديث الـ placeholders
    document.querySelectorAll('[data-lang-ar-ph]').forEach(input => {
        const phText = input.getAttribute(`data-lang-${newLang}-ph`);
        if (phText) {
            input.setAttribute('placeholder', phText);
        }
    });

    // إعادة عرض المنتجات لتحديث النصوص داخل البطاقات
    renderProducts();
    // تحديث محتوى السلة والمفضلة في حالة كانت المودالات مفتوحة
    updateCartUI();
    updateWishlistUI();
}

function setupLangToggle() {
    const langToggle = document.getElementById('lang-toggle');
    if (!langToggle) return;

    langToggle.onclick = () => {
        const newLang = currentLang === 'ar' ? 'en' : 'ar';
        updateLanguage(newLang);
    };
}

// -----------------------------------------------------------
// 7. منطق إرسال نموذج الاتصال (Contact Form)
// -----------------------------------------------------------

function setupContactForm() {
    const form = document.getElementById('contact-form');
    const messageDiv = document.getElementById('contact-message');

    if (!form || !messageDiv) return;

    form.onsubmit = function(event) {
        event.preventDefault();
        
        // إظهار رسالة النجاح
        messageDiv.style.display = 'block';
        messageDiv.style.color = 'var(--accent)';
        messageDiv.textContent = currentLang === 'ar' ? 'تم إرسال رسالتك بنجاح! شكراً لك.' : 'Your message has been sent successfully! Thank you.';

        // إخفاء الرسالة بعد 3 ثوانٍ
        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 3000);

        // تفريغ الحقول
        form.reset();
    };
}

// -----------------------------------------------------------
// 8. منطق حركة ظهور البطاقات عند التمرير (Scroll Animations)
// -----------------------------------------------------------

function setupScrollAnimations() {
    const cards = document.querySelectorAll('.product-card');
    if (cards.length === 0) return;

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1, // يبدأ الظهور عندما تكون 10% من البطاقة مرئية
        rootMargin: '0px 0px -50px 0px' // يبدأ الظهور قبل الوصول للجزء السفلي بـ 50 بكسل
    });

    cards.forEach(card => {
        card.classList.remove('visible'); // إزالة فئة الظهور قبل المراقبة
        observer.observe(card);
    });
}

// -----------------------------------------------------------
// 9. وظيفة شريط عرض الشرائح (Hero Carousel)
// -----------------------------------------------------------
let currentSlide = 0;
let slideInterval;
const SLIDE_DURATION = 5000; // 5 ثواني للتبديل التلقائي

function showSlide(index) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    if (slides.length === 0 || dots.length === 0) return;

    // إخفاء الكل
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    // ضمان أن يكون المؤشر ضمن النطاق
    if (index >= slides.length) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = slides.length - 1;
    } else {
        currentSlide = index;
    }

    // إظهار الشريحة والنقطة النشطة
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function startCarousel() {
    // البدء بعرض الشريحة الأولى
    showSlide(currentSlide);
    // إعداد التبديل التلقائي
    slideInterval = setInterval(nextSlide, SLIDE_DURATION);
}

function setupCarouselControls() {
    document.querySelectorAll('.dot').forEach(dot => {
        dot.addEventListener('click', function() {
            // إيقاف التبديل التلقائي عند التفاعل اليدوي
            clearInterval(slideInterval);
            // الانتقال للشريحة المحددة
            const slideIndex = parseInt(this.getAttribute('data-slide'));
            showSlide(slideIndex);
            // إعادة تشغيل التبديل التلقائي
            slideInterval = setInterval(nextSlide, SLIDE_DURATION);
        });
    });
}


// -----------------------------------------------------------
// 10. إعداد المستمعات للأحداث (Event Listeners) - يتم تنفيذه عند تحميل الصفحة
// -----------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
    // إعداد اللغة الافتراضية (العربية)
    updateLanguage('ar'); 
    
    // إعداد وتحديث المنتجات
    renderProducts();
    
    // إعداد وظائف الواجهة
    setupModals();
    setupThemeToggle();
    setupLangToggle();
    setupContactForm();
    
    // تشغيل شريط عرض الشرائح
    startCarousel();        
    setupCarouselControls(); 
});