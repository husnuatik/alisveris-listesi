// ===== Default Category Database =====
const DEFAULT_CATEGORIES = {
    'meyve-sebze': {
        name: 'Meyve & Sebze',
        icon: '🥬',
        color: '#4ade80',
        keywords: ['elma', 'armut', 'muz', 'portakal', 'mandalina', 'üzüm', 'çilek', 'kiraz', 'şeftali', 'erik', 'kayısı', 'karpuz', 'kavun', 'ananas', 'kivi', 'nar', 'incir', 'limon', 'greyfurt', 'avokado', 'mango', 'hindistan cevizi', 'domates', 'salatalık', 'biber', 'patlıcan', 'kabak', 'havuç', 'patates', 'soğan', 'sarımsak', 'marul', 'ıspanak', 'lahana', 'brokoli', 'karnabahar', 'pırasa', 'kereviz', 'turp', 'pancar', 'enginar', 'bamya', 'fasulye', 'bezelye', 'mısır', 'mantar', 'roka', 'maydanoz', 'dereotu', 'nane', 'fesleğen', 'taze soğan', 'yeşillik', 'zeytin', 'sivri biber', 'dolmalık biber', 'çarliston', 'kapya', 'acı biber', 'kırmızı biber', 'yeşil biber', 'taze fasulye', 'börülce', 'kabak', 'balkabağı', 'kestane', 'ceviz', 'fındık', 'badem', 'antep fıstığı', 'ayçekirdeği', 'kabak çekirdeği']
    },
    'sut-urunleri': {
        name: 'Süt Ürünleri',
        icon: '🥛',
        color: '#60a5fa',
        keywords: ['süt', 'yoğurt', 'peynir', 'beyaz peynir', 'kaşar', 'kaşar peyniri', 'lor', 'tulum', 'çökelek', 'labne', 'krem peynir', 'mozarella', 'parmesan', 'tereyağı', 'tereyağ', 'margarin', 'krema', 'sıvı krema', 'krema', 'ayran', 'kefir', 'cacık', 'sütlaç', 'puding', 'kazandibi', 'muhallebi']
    },
    'et-tavuk-balik': {
        name: 'Et & Tavuk & Balık',
        icon: '🥩',
        color: '#f87171',
        keywords: ['et', 'kıyma', 'dana', 'kuzu', 'tavuk', 'but', 'göğüs', 'kanat', 'pirzola', 'biftek', 'antrikot', 'bonfile', 'kuşbaşı', 'sucuk', 'sosis', 'salam', 'pastırma', 'jambon', 'füme', 'hindi', 'balık', 'levrek', 'çipura', 'somon', 'hamsi', 'sardalya', 'ton balığı', 'karides', 'midye', 'kalamar', 'ahtapot', 'palamut', 'lüfer', 'mezgit', 'barbun', 'istavrit', 'uskumru', 'alabalık', 'köfte', 'ciğer', 'yumurta', 'yumurta']
    },
    'temel-gida': {
        name: 'Temel Gıda',
        icon: '🍚',
        color: '#fdba74',
        keywords: ['pirinç', 'bulgur', 'makarna', 'şehriye', 'erişte', 'kuskus', 'un', 'nişasta', 'şeker', 'tuz', 'karabiber', 'pul biber', 'kimyon', 'kekik', 'nane', 'tarçın', 'zerdeçal', 'zencefil', 'safran', 'vanilya', 'kakao', 'kabartma tozu', 'maya', 'sirke', 'salça', 'domates salçası', 'biber salçası', 'zeytinyağı', 'zeytinyağ', 'sıvıyağ', 'sıvı yağ', 'ayçiçek yağı', 'mısır yağı', 'fındık yağı', 'susam yağı', 'konserve', 'mercimek', 'nohut', 'kuru fasulye', 'barbunya', 'börülce', 'bakla', 'ketçap', 'mayonez', 'hardal', 'soya sosu', 'sos', 'baharat', 'bal', 'reçel', 'pekmez', 'tahin', 'helva', 'fıstık ezmesi', 'nutella', 'çikolata kreması']
    },
    'firin-urunleri': {
        name: 'Fırın Ürünleri',
        icon: '🍞',
        color: '#d4a574',
        keywords: ['ekmek', 'beyaz ekmek', 'tam buğday', 'çavdar', 'kepekli', 'tost ekmeği', 'sandviç ekmeği', 'bazlama', 'lavaş', 'pide', 'simit', 'poğaça', 'açma', 'çörek', 'börek', 'gözleme', 'kruvasan', 'kruasan', 'pasta', 'kek', 'kurabiye', 'bisküvi', 'kraker', 'galeta', 'tart', 'turta', 'milföy', 'baklava', 'kadayıf', 'lokma', 'tulumba', 'profiterol']
    },
    'icecekler': {
        name: 'İçecekler',
        icon: '🥤',
        color: '#22d3ee',
        keywords: ['su', 'maden suyu', 'soda', 'kola', 'fanta', 'sprite', 'gazoz', 'meşrubat', 'meyve suyu', 'portakal suyu', 'elma suyu', 'şeftali suyu', 'vişne suyu', 'nar suyu', 'limonata', 'ice tea', 'buzlu çay', 'enerji içeceği', 'redbull', 'çay', 'kahve', 'türk kahvesi', 'nescafe', 'filtre kahve', 'espresso', 'cappuccino', 'latte', 'bitki çayı', 'yeşil çay', 'papatya', 'ıhlamur', 'ada çayı', 'şalgam', 'boza', 'sahlep']
    },
    'atistirmalik': {
        name: 'Atıştırmalık',
        icon: '🍿',
        color: '#fbbf24',
        keywords: ['cips', 'çerez', 'kuruyemiş', 'leblebi', 'kuru üzüm', 'kuru kayısı', 'kuru incir', 'hurma', 'bisküvi', 'gofret', 'çikolata', 'şekerleme', 'sakız', 'lokum', 'jelibon', 'draje', 'krokan', 'mısır gevreği', 'granola', 'müsli', 'bar', 'protein bar', 'kek', 'muffin', 'brownie', 'dondurma', 'patlamış mısır', 'popcorn', 'çubuk kraker', 'tuzlu fıstık', 'kavrulmuş fındık']
    },
    'dondurulmus': {
        name: 'Dondurulmuş',
        icon: '🧊',
        color: '#818cf8',
        keywords: ['donuk', 'dondurulmuş', 'frozen', 'buzlu', 'donmuş sebze', 'bezelye', 'mısır', 'karışık sebze', 'patates kızartması', 'parmak patates', 'nugget', 'köfte', 'pizza', 'lahmacun', 'börek', 'mantı', 'ravioli', 'balık', 'karides', 'dondurma', 'mevsim dışı', 'donuk et', 'donuk tavuk']
    },
    'temizlik': {
        name: 'Temizlik',
        icon: '🧹',
        color: '#a78bfa',
        keywords: ['deterjan', 'çamaşır deterjanı', 'bulaşık deterjanı', 'elde yıkama', 'bulaşık makinesi', 'tabs', 'tablet', 'yumuşatıcı', 'çamaşır suyu', 'çamaşır soda', 'çamaşır sodası', 'leke çıkarıcı', 'ütü spreyi', 'ütü suyu', 'cam sil', 'yüzey temizleyici', 'banyo temizleyici', 'tuvalet temizleyici', 'mutfak temizleyici', 'yağ çözücü', 'kireç çözücü', 'lavabo açıcı', 'süpürge', 'paspas', 'mop', 'sünger', 'tel sünger', 'bez', 'temizlik bezi', 'microfiber', 'kova', 'fırça', 'tuvalet fırçası', 'çöp poşeti', 'poşet', 'buzdolabı poşeti', 'streç', 'folyo', 'alüminyum folyo', 'pişirme kağıdı', 'yağlı kağıt', 'bulaşık teli']
    },
    'kisisel-bakim': {
        name: 'Kişisel Bakım',
        icon: '🧴',
        color: '#fb7185',
        keywords: ['şampuan', 'saç kremi', 'saç bakım', 'saç boyası', 'saç spreyi', 'jöle', 'wax', 'sabun', 'sıvı sabun', 'duş jeli', 'banyo köpüğü', 'vücut losyonu', 'el kremi', 'yüz kremi', 'güneş kremi', 'deodorant', 'roll-on', 'parfüm', 'kolonya', 'diş macunu', 'diş fırçası', 'diş ipi', 'gargara', 'ağız bakım', 'tıraş köpüğü', 'tıraş bıçağı', 'jilet', 'tıraş jeli', 'aftershave', 'pamuk', 'kulak çubuğu', 'makyaj', 'oje', 'krem', 'losyon', 'nemlendirici', 'tuvalet kağıdı', 'kağıt havlu', 'ıslak mendil', 'bebek bezi', 'bebek maması', 'biberon', 'emzik', 'hijyenik ped', 'tampon', 'günlük ped', 'prezervatif']
    },
    'diger': {
        name: 'Diğer',
        icon: '📦',
        color: '#94a3b8',
        keywords: [],
        isDefault: true
    }
};

// Load categories from localStorage or use defaults
let CATEGORIES = loadCategories();
let categoryOrder = loadCategoryOrder();

function loadCategories() {
    const saved = localStorage.getItem('shoppingCategories');
    if (saved) {
        try {
            return JSON.parse(saved);
        } catch (e) {
            return { ...DEFAULT_CATEGORIES };
        }
    }
    return { ...DEFAULT_CATEGORIES };
}

function saveCategories() {
    localStorage.setItem('shoppingCategories', JSON.stringify(CATEGORIES));
}

function loadCategoryOrder() {
    const saved = localStorage.getItem('categoryOrder');
    if (saved) {
        try {
            const order = JSON.parse(saved);
            // Ensure all categories are in the order array
            const allCats = Object.keys(CATEGORIES);
            const validOrder = order.filter(id => allCats.includes(id));
            const missing = allCats.filter(id => !validOrder.includes(id));
            return [...validOrder, ...missing];
        } catch (e) {
            return Object.keys(DEFAULT_CATEGORIES);
        }
    }
    return Object.keys(DEFAULT_CATEGORIES);
}

function saveCategoryOrder() {
    localStorage.setItem('categoryOrder', JSON.stringify(categoryOrder));
}

// ===== App State =====
let items = JSON.parse(localStorage.getItem('shoppingItems')) || [];
let deferredPrompt = null;

// ===== DOM Elements =====
const itemInput = document.getElementById('itemInput');
const addBtn = document.getElementById('addBtn');
const listContainer = document.getElementById('listContainer');
const emptyState = document.getElementById('emptyState');
const totalItems = document.getElementById('totalItems');
const completedItems = document.getElementById('completedItems');
const remainingItems = document.getElementById('remainingItems');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const clearCompleted = document.getElementById('clearCompleted');
const clearAll = document.getElementById('clearAll');
const installPrompt = document.getElementById('installPrompt');
const installBtn = document.getElementById('installBtn');
const dismissInstall = document.getElementById('dismissInstall');
const toast = document.getElementById('toast');
const exportBtn = document.getElementById('exportBtn');
const importBtn = document.getElementById('importBtn');
const fileInput = document.getElementById('fileInput');
const shareBtn = document.getElementById('shareBtn');
const menuToggle = document.getElementById('menuToggle');
const headerMenu = document.getElementById('headerMenu');

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', () => {
    loadFromURL(); // Check for shared list in URL
    renderList();
    updateStats();
    setupEventListeners();
    registerServiceWorker();
});

// ===== Event Listeners =====
function setupEventListeners() {
    itemInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addItem();
    });

    addBtn.addEventListener('click', addItem);
    clearCompleted.addEventListener('click', handleClearCompleted);
    clearAll.addEventListener('click', handleClearAll);
    installBtn.addEventListener('click', handleInstall);
    dismissInstall.addEventListener('click', () => {
        installPrompt.classList.remove('show');
        localStorage.setItem('installDismissed', 'true');
    });

    // Export/Import listeners
    exportBtn.addEventListener('click', handleExport);
    importBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', handleImport);

    // Share button
    shareBtn.addEventListener('click', openShareMenu);

    // Mobile menu toggle
    menuToggle.addEventListener('click', toggleMobileMenu);

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.header-actions') && headerMenu.classList.contains('show')) {
            headerMenu.classList.remove('show');
        }
    });
}

// ===== Mobile Menu =====
function toggleMobileMenu() {
    headerMenu.classList.toggle('show');
}

// ===== URL Sharing =====
function generateShareURL() {
    if (items.length === 0) return null;

    const shareData = items.map(item => ({
        n: item.name,
        c: item.category,
        d: item.completed ? 1 : 0
    }));

    const compressed = btoa(encodeURIComponent(JSON.stringify(shareData)));
    const baseURL = window.location.origin + window.location.pathname;
    return `${baseURL}?list=${compressed}`;
}

function loadFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const listData = urlParams.get('list');

    if (listData) {
        try {
            const decoded = JSON.parse(decodeURIComponent(atob(listData)));

            if (Array.isArray(decoded) && decoded.length > 0) {
                const newItems = decoded.map((item, index) => ({
                    id: Date.now() + index,
                    name: item.n,
                    category: item.c || 'diger',
                    completed: item.d === 1,
                    createdAt: new Date().toISOString()
                }));

                if (items.length > 0) {
                    const choice = confirm(
                        `Paylaşılan listede ${newItems.length} ürün var.\n\n` +
                        `• Tamam = Mevcut listeye EKLE\n` +
                        `• İptal = Mevcut listeyi DEĞİŞTİR`
                    );

                    if (choice) {
                        const existingNames = items.map(i => i.name.toLowerCase());
                        const uniqueItems = newItems.filter(item =>
                            !existingNames.includes(item.name.toLowerCase())
                        );
                        items = [...items, ...uniqueItems];
                        showToast(`📥 ${uniqueItems.length} yeni ürün eklendi!`);
                    } else {
                        items = newItems;
                        showToast(`📥 ${newItems.length} ürün yüklendi!`);
                    }
                } else {
                    items = newItems;
                    showToast(`📥 Paylaşılan liste yüklendi! (${newItems.length} ürün)`);
                }

                saveItems();

                // Clean URL without reloading
                window.history.replaceState({}, document.title, window.location.pathname);
            }
        } catch (error) {
            console.error('URL parse error:', error);
            showToast('❌ Paylaşılan liste okunamadı');
        }
    }
}

// ===== Category Detection =====
function detectCategory(itemName) {
    const lowerName = itemName.toLowerCase().trim();

    // Priority order for checking (most specific first)
    const priorityOrder = [
        'temizlik',
        'kisisel-bakim',
        'sut-urunleri',
        'et-tavuk-balik',
        'firin-urunleri',
        'icecekler',
        'atistirmalik',
        'dondurulmus',
        'temel-gida',
        'meyve-sebze'
    ];

    // First pass: exact match
    for (const categoryId of priorityOrder) {
        const category = CATEGORIES[categoryId];
        for (const keyword of category.keywords) {
            if (lowerName === keyword) {
                return categoryId;
            }
        }
    }

    // Second pass: item contains keyword (for compound items like "tam yağlı süt")
    for (const categoryId of priorityOrder) {
        const category = CATEGORIES[categoryId];
        for (const keyword of category.keywords) {
            if (keyword.length >= 3 && lowerName.includes(keyword)) {
                return categoryId;
            }
        }
    }

    // Third pass: keyword contains item (for partial inputs like "det" for "deterjan")
    for (const categoryId of priorityOrder) {
        const category = CATEGORIES[categoryId];
        for (const keyword of category.keywords) {
            if (lowerName.length >= 3 && keyword.includes(lowerName)) {
                return categoryId;
            }
        }
    }

    return 'diger';
}

// ===== Add Item =====
function addItem() {
    const value = itemInput.value.trim();
    if (!value) return;

    // Check for duplicates
    const exists = items.some(item => item.name.toLowerCase() === value.toLowerCase());
    if (exists) {
        showToast('Bu ürün zaten listede! 🔄');
        itemInput.value = '';
        return;
    }

    const category = detectCategory(value);
    const categoryData = CATEGORIES[category];

    const newItem = {
        id: Date.now(),
        name: value.charAt(0).toUpperCase() + value.slice(1),
        category: category,
        completed: false,
        createdAt: new Date().toISOString(),
        isNew: true // Mark as new for animation
    };

    items.push(newItem);
    saveItems();
    renderList();
    updateStats();

    // Remove new flag after animation
    setTimeout(() => {
        newItem.isNew = false;
    }, 500);

    showToast(`${categoryData.icon} ${categoryData.name} kategorisine eklendi`);

    itemInput.value = '';
    itemInput.focus();
}

// ===== Toggle Item =====
function toggleItem(id) {
    const item = items.find(i => i.id === id);
    if (item) {
        item.completed = !item.completed;
        saveItems();
        renderList();
        updateStats();
    }
}

// ===== Delete Item with Undo =====
let lastDeletedItem = null;
let undoTimeout = null;

function deleteItem(id, element) {
    const item = items.find(i => i.id === id);
    if (!item) return;

    // Store for undo
    lastDeletedItem = { ...item, index: items.indexOf(item) };

    // Clear previous undo timeout
    if (undoTimeout) {
        clearTimeout(undoTimeout);
    }

    // Remove item
    items = items.filter(i => i.id !== id);
    saveItems();
    renderList();
    updateStats();

    // Show toast with undo option
    showUndoToast(`🗑️ "${item.name}" silindi`);
}

function showUndoToast(message) {
    const toast = document.getElementById('toast');
    toast.innerHTML = `
        <span>${message}</span>
        <button class="undo-btn" onclick="undoDelete()">Geri Al</button>
    `;
    toast.classList.add('show');
    toast.classList.add('has-undo');

    // Auto-hide after 5 seconds
    undoTimeout = setTimeout(() => {
        toast.classList.remove('show');
        toast.classList.remove('has-undo');
        lastDeletedItem = null;
    }, 5000);
}

function undoDelete() {
    if (!lastDeletedItem) return;

    // Clear timeout
    if (undoTimeout) {
        clearTimeout(undoTimeout);
    }

    // Restore item at original position
    items.splice(lastDeletedItem.index, 0, {
        id: lastDeletedItem.id,
        name: lastDeletedItem.name,
        category: lastDeletedItem.category,
        completed: lastDeletedItem.completed,
        createdAt: lastDeletedItem.createdAt
    });

    saveItems();
    renderList();
    updateStats();

    // Hide toast
    const toast = document.getElementById('toast');
    toast.classList.remove('show');
    toast.classList.remove('has-undo');

    showToast(`↩️ "${lastDeletedItem.name}" geri alındı`);
    lastDeletedItem = null;
}

// ===== Clear Functions =====
function handleClearCompleted() {
    const completedCount = items.filter(i => i.completed).length;
    if (completedCount === 0) {
        showToast('Alınmış ürün yok 🤷');
        return;
    }

    items = items.filter(i => !i.completed);
    saveItems();
    renderList();
    updateStats();
    showToast(`${completedCount} ürün temizlendi ✨`);
}

function handleClearAll() {
    if (items.length === 0) {
        showToast('Liste zaten boş 📭');
        return;
    }

    if (confirm('Tüm liste silinecek. Emin misiniz?')) {
        items = [];
        saveItems();
        renderList();
        updateStats();
        showToast('Liste temizlendi 🗑️');
    }
}

// ===== Render List =====
function renderList() {
    // Group items by category
    const grouped = {};

    items.forEach(item => {
        if (!grouped[item.category]) {
            grouped[item.category] = [];
        }
        grouped[item.category].push(item);
    });

    // Use categoryOrder for sorting, filter to only non-empty categories
    const sortedCategories = categoryOrder.filter(cat => grouped[cat]?.length > 0);

    // Add any categories not in categoryOrder
    Object.keys(CATEGORIES).forEach(cat => {
        if (grouped[cat]?.length > 0 && !sortedCategories.includes(cat)) {
            sortedCategories.push(cat);
        }
    });

    if (sortedCategories.length === 0) {
        emptyState.classList.remove('hidden');
        listContainer.innerHTML = '';
        listContainer.appendChild(emptyState);
        return;
    }

    emptyState.classList.add('hidden');
    listContainer.innerHTML = '';

    sortedCategories.forEach(categoryId => {
        const category = CATEGORIES[categoryId];
        const categoryItems = grouped[categoryId];

        // Keep user's item order (don't auto-sort by completed status)
        // They are in the order they were added or manually sorted

        const section = document.createElement('div');
        section.className = `category-section category-${categoryId}`;
        section.dataset.category = categoryId;

        const completedInCategory = categoryItems.filter(i => i.completed).length;

        section.innerHTML = `
            <div class="category-header">
                <div class="category-icon">${category.icon}</div>
                <span class="category-name">${category.name}</span>
                <span class="category-count">${completedInCategory}/${categoryItems.length}</span>
            </div>
            <div class="category-items" data-category="${categoryId}">
                ${categoryItems.map(item => createItemHTML(item)).join('')}
            </div>
        `;

        listContainer.appendChild(section);
    });

    // Add event listeners to items
    document.querySelectorAll('.shopping-item').forEach(el => {
        const id = parseInt(el.dataset.id);

        // Make items draggable
        el.setAttribute('draggable', 'true');

        el.addEventListener('dragstart', (e) => handleItemDragStart(e, el));
        el.addEventListener('dragend', (e) => handleItemDragEnd(e, el));
        el.addEventListener('dragover', (e) => handleItemDragOver(e, el));
        el.addEventListener('drop', (e) => handleItemDrop(e, el));

        el.addEventListener('click', (e) => {
            if (!e.target.closest('.item-delete') && !e.target.closest('.item-edit') && !e.target.closest('.item-name-edit') && !e.target.closest('.item-name') && !e.target.closest('.item-drag-handle')) {
                toggleItem(id);
            }
        });

        el.querySelector('.item-delete').addEventListener('click', (e) => {
            e.stopPropagation();
            deleteItem(id, el);
        });

        el.querySelector('.item-edit').addEventListener('click', (e) => {
            e.stopPropagation();
            openCategoryModal(id);
        });

        // Double-click to edit item name
        el.querySelector('.item-name').addEventListener('dblclick', (e) => {
            e.stopPropagation();
            startEditItemName(id, el);
        });
    });
}

// ===== Item Drag & Drop =====
let draggedItem = null;

function handleItemDragStart(e, el) {
    draggedItem = el;
    el.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', el.dataset.id);
}

function handleItemDragEnd(e, el) {
    el.classList.remove('dragging');
    document.querySelectorAll('.shopping-item').forEach(item => {
        item.classList.remove('drag-over');
    });
    draggedItem = null;
}

function handleItemDragOver(e, el) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';

    if (draggedItem && draggedItem !== el) {
        // Only allow reorder within same category
        const draggedCategory = draggedItem.closest('.category-items').dataset.category;
        const targetCategory = el.closest('.category-items').dataset.category;

        if (draggedCategory === targetCategory) {
            el.classList.add('drag-over');
        }
    }
}

function handleItemDrop(e, el) {
    e.preventDefault();
    el.classList.remove('drag-over');

    if (!draggedItem || draggedItem === el) return;

    const draggedId = parseInt(draggedItem.dataset.id);
    const targetId = parseInt(el.dataset.id);

    const draggedCategory = draggedItem.closest('.category-items').dataset.category;
    const targetCategory = el.closest('.category-items').dataset.category;

    // Only reorder within same category
    if (draggedCategory !== targetCategory) return;

    // Reorder items in the items array
    const draggedIndex = items.findIndex(i => i.id === draggedId);
    const targetIndex = items.findIndex(i => i.id === targetId);

    if (draggedIndex === -1 || targetIndex === -1) return;

    // Remove dragged item and insert at target position
    const [removed] = items.splice(draggedIndex, 1);
    items.splice(targetIndex, 0, removed);

    saveItems();
    renderList();
}

// ===== Create Item HTML =====
function createItemHTML(item) {
    const category = CATEGORIES[item.category] || CATEGORIES['diger'];
    const classes = ['shopping-item'];
    if (item.completed) classes.push('completed');
    if (item.isNew) classes.push('new-item');

    return `
        <div class="${classes.join(' ')}" data-id="${item.id}" style="--category-color: ${category.color}">
            <div class="item-checkbox">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
            </div>
            <span class="item-name" title="Düzenlemek için çift tıklayın">${item.name}</span>
            <button class="item-edit" title="Kategori Değiştir">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
            </button>
            <button class="item-delete" title="Sil">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        </div>
    `;
}

// ===== Edit Item Name =====
function startEditItemName(id, element) {
    const item = items.find(i => i.id === id);
    if (!item) return;

    const nameSpan = element.querySelector('.item-name');
    const currentName = item.name;

    // Create input field
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'item-name-edit';
    input.value = currentName;

    nameSpan.replaceWith(input);
    input.focus();
    input.select();

    const saveEdit = () => {
        const newName = input.value.trim();
        if (newName && newName !== currentName) {
            item.name = newName.charAt(0).toUpperCase() + newName.slice(1);
            saveItems();
            showToast(`✏️ "${currentName}" → "${item.name}"`);
        }
        renderList();
    };

    input.addEventListener('blur', saveEdit);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            input.blur();
        }
    });
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            input.value = currentName;
            input.blur();
        }
    });
}

// ===== Share List =====
function generateShareText() {
    if (items.length === 0) return '';

    const grouped = {};
    items.forEach(item => {
        if (!grouped[item.category]) {
            grouped[item.category] = [];
        }
        grouped[item.category].push(item);
    });

    let text = '🛒 Alışveriş Listem\n';
    text += '─'.repeat(20) + '\n\n';

    const sortedCategories = Object.keys(CATEGORIES).filter(cat => grouped[cat]?.length > 0);

    sortedCategories.forEach(categoryId => {
        const category = CATEGORIES[categoryId];
        const categoryItems = grouped[categoryId];

        text += `${category.icon} ${category.name}:\n`;
        categoryItems.forEach(item => {
            const checkbox = item.completed ? '✅' : '⬜';
            text += `  ${checkbox} ${item.name}\n`;
        });
        text += '\n';
    });

    const completed = items.filter(i => i.completed).length;
    text += `─`.repeat(20) + '\n';
    text += `📊 ${completed}/${items.length} tamamlandı`;

    return text;
}

// ===== Share Menu =====
function openShareMenu() {
    if (items.length === 0) {
        showToast('Liste boş, paylaşılacak bir şey yok 📭');
        return;
    }

    const shareModal = document.getElementById('shareModal');
    if (shareModal) {
        shareModal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeShareModal() {
    const shareModal = document.getElementById('shareModal');
    if (shareModal) {
        shareModal.classList.remove('show');
        document.body.style.overflow = '';
    }
}

async function handleShareText() {
    const shareText = generateShareText();

    // Try native share API first (mobile)
    if (navigator.share) {
        try {
            await navigator.share({
                title: 'Alışveriş Listem',
                text: shareText
            });
            showToast('📤 Liste paylaşıldı!');
            closeShareModal();
            return;
        } catch (err) {
            if (err.name === 'AbortError') return;
        }
    }

    // Fallback: copy to clipboard
    try {
        await navigator.clipboard.writeText(shareText);
        showToast('📋 Liste panoya kopyalandı!');
        closeShareModal();
    } catch (err) {
        showToast('❌ Kopyalama başarısız');
    }
}

async function handleShareLink() {
    const shareURL = generateShareURL();

    if (!shareURL) {
        showToast('❌ Link oluşturulamadı');
        return;
    }

    // Try native share API first (mobile)
    if (navigator.share) {
        try {
            await navigator.share({
                title: 'Alışveriş Listem',
                text: '🛒 Alışveriş listemi seninle paylaşıyorum:',
                url: shareURL
            });
            showToast('🔗 Link paylaşıldı!');
            closeShareModal();
            return;
        } catch (err) {
            if (err.name === 'AbortError') return;
        }
    }

    // Fallback: copy to clipboard
    try {
        await navigator.clipboard.writeText(shareURL);
        showToast('� Link panoya kopyalandı!');
        closeShareModal();
    } catch (err) {
        showToast('❌ Kopyalama başarısız');
    }
}

// Initialize share modal
document.addEventListener('DOMContentLoaded', () => {
    const shareModalClose = document.getElementById('shareModalClose');
    const shareTextBtn = document.getElementById('shareTextBtn');
    const shareLinkBtn = document.getElementById('shareLinkBtn');
    const shareModal = document.getElementById('shareModal');

    if (shareModalClose) {
        shareModalClose.addEventListener('click', closeShareModal);
    }
    if (shareTextBtn) {
        shareTextBtn.addEventListener('click', handleShareText);
    }
    if (shareLinkBtn) {
        shareLinkBtn.addEventListener('click', handleShareLink);
    }
    if (shareModal) {
        shareModal.addEventListener('click', (e) => {
            if (e.target === shareModal) closeShareModal();
        });
    }
});


// ===== Update Stats =====
function updateStats() {
    const total = items.length;
    const completed = items.filter(i => i.completed).length;
    const remaining = total - completed;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    totalItems.textContent = total;
    completedItems.textContent = completed;
    remainingItems.textContent = remaining;
    progressText.textContent = `${percentage}%`;
    progressBar.setAttribute('stroke-dasharray', `${percentage}, 100`);
}

// ===== Save Items =====
function saveItems() {
    localStorage.setItem('shoppingItems', JSON.stringify(items));
}

// ===== Show Toast =====
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// ===== Service Worker & PWA =====
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then(() => console.log('SW registered'))
            .catch(err => console.log('SW error:', err));
    }

    // Listen for install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;

        if (!localStorage.getItem('installDismissed')) {
            setTimeout(() => {
                installPrompt.classList.add('show');
            }, 3000);
        }
    });
}

function handleInstall() {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    deferredPrompt.userChoice.then((choice) => {
        if (choice.outcome === 'accepted') {
            showToast('Uygulama yüklendi! 🎉');
        }
        deferredPrompt = null;
        installPrompt.classList.remove('show');
    });
}

// ===== Export Function =====
function handleExport() {
    if (items.length === 0) {
        showToast('Liste boş, kaydedilecek bir şey yok 📭');
        return;
    }

    // Show export options modal
    const choice = confirm(
        '📁 Dosya Formatı Seçin:\n\n' +
        '• Tamam = Excel/CSV formatı (tüm cihazlarda açılır)\n' +
        '• İptal = JSON formatı (uygulama yedekleme)'
    );

    if (choice) {
        exportAsCSV();
    } else {
        exportAsJSON();
    }
}

function exportAsJSON() {
    const exportData = {
        version: 1,
        exportDate: new Date().toISOString(),
        items: items
    };

    const dataStr = JSON.stringify(exportData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    downloadFile(blob, 'alisveris-listesi', 'json');
    showToast(`📥 ${items.length} ürün JSON olarak kaydedildi!`);
}

function exportAsCSV() {
    // BOM for UTF-8 Excel compatibility
    const BOM = '\uFEFF';

    // CSV Header
    let csv = BOM + 'Ürün Adı;Kategori;Alındı mı;Kategori Kodu\n';

    // Group by category for better organization
    const grouped = {};
    items.forEach(item => {
        if (!grouped[item.category]) {
            grouped[item.category] = [];
        }
        grouped[item.category].push(item);
    });

    // Add items by category
    Object.keys(CATEGORIES).forEach(categoryId => {
        if (grouped[categoryId]) {
            grouped[categoryId].forEach(item => {
                const category = CATEGORIES[item.category] || CATEGORIES['diger'];
                const completed = item.completed ? 'Evet' : 'Hayır';
                // Escape quotes in name
                const name = item.name.replace(/"/g, '""');
                csv += `"${name}";"${category.icon} ${category.name}";${completed};${item.category}\n`;
            });
        }
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    downloadFile(blob, 'alisveris-listesi', 'csv');
    showToast(`📊 ${items.length} ürün Excel/CSV olarak kaydedildi!`);
}

function downloadFile(blob, baseName, extension) {
    const date = new Date();
    const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    const filename = `${baseName}-${dateStr}.${extension}`;

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// ===== Import Function =====
function handleImport(e) {
    const file = e.target.files[0];
    if (!file) return;

    const fileName = file.name.toLowerCase();
    const reader = new FileReader();

    reader.onload = (event) => {
        try {
            let validItems = [];

            if (fileName.endsWith('.csv')) {
                validItems = parseCSV(event.target.result);
            } else if (fileName.endsWith('.json')) {
                validItems = parseJSON(event.target.result);
            } else {
                throw new Error('Desteklenmeyen dosya formatı. JSON veya CSV kullanın.');
            }

            if (validItems.length === 0) {
                throw new Error('Dosyada geçerli ürün bulunamadı');
            }

            // Ask user how to handle existing items
            if (items.length > 0) {
                const choice = confirm(
                    `Mevcut listede ${items.length} ürün var.\n\n` +
                    `• Tamam = Mevcut listeye EKLE\n` +
                    `• İptal = Mevcut listeyi DEĞİŞTİR`
                );

                if (choice) {
                    // Merge: add only new items
                    const existingNames = items.map(i => i.name.toLowerCase());
                    const newItems = validItems.filter(item =>
                        !existingNames.includes(item.name.toLowerCase())
                    );
                    items = [...items, ...newItems];
                    showToast(`📤 ${newItems.length} yeni ürün eklendi!`);
                } else {
                    // Replace
                    items = validItems;
                    showToast(`📤 ${validItems.length} ürün yüklendi!`);
                }
            } else {
                items = validItems;
                showToast(`📤 ${validItems.length} ürün yüklendi!`);
            }

            saveItems();
            renderList();
            updateStats();

        } catch (error) {
            showToast('❌ Dosya okunamadı: ' + error.message);
        }
    };

    reader.onerror = () => {
        showToast('❌ Dosya okuma hatası');
    };

    reader.readAsText(file);

    // Reset file input so same file can be selected again
    e.target.value = '';
}

function parseJSON(content) {
    const data = JSON.parse(content);

    // Validate data structure
    if (!data.items || !Array.isArray(data.items)) {
        throw new Error('Geçersiz JSON formatı');
    }

    // Validate each item
    return data.items.filter(item =>
        item.id && item.name && item.category
    );
}

function parseCSV(content) {
    const lines = content.split('\n').filter(line => line.trim());
    const validItems = [];

    // Skip header row
    for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        // Parse CSV with semicolon delimiter (Excel Turkish format)
        // Also support comma delimiter
        const delimiter = line.includes(';') ? ';' : ',';
        const parts = parseCSVLine(line, delimiter);

        if (parts.length >= 1 && parts[0]) {
            const name = parts[0].replace(/^"|"$/g, '').replace(/""/g, '"').trim();
            let category = 'diger';
            let completed = false;

            // Check for category code (4th column) or detect from name
            if (parts.length >= 4 && parts[3]) {
                const catCode = parts[3].trim();
                if (CATEGORIES[catCode]) {
                    category = catCode;
                }
            } else {
                // Auto-detect category
                category = detectCategory(name);
            }

            // Check completed status (3rd column)
            if (parts.length >= 3) {
                const status = parts[2].toLowerCase().trim();
                completed = status === 'evet' || status === 'yes' || status === '1' || status === 'true';
            }

            if (name) {
                validItems.push({
                    id: Date.now() + i,
                    name: name.charAt(0).toUpperCase() + name.slice(1),
                    category: category,
                    completed: completed,
                    createdAt: new Date().toISOString()
                });
            }
        }
    }

    return validItems;
}

function parseCSVLine(line, delimiter) {
    const result = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
        const char = line[i];

        if (char === '"') {
            if (inQuotes && line[i + 1] === '"') {
                current += '"';
                i++;
            } else {
                inQuotes = !inQuotes;
            }
        } else if (char === delimiter && !inQuotes) {
            result.push(current);
            current = '';
        } else {
            current += char;
        }
    }
    result.push(current);

    return result;
}

// ===== Category Modal =====
const categoryModal = document.getElementById('categoryModal');
const categoryGrid = document.getElementById('categoryGrid');
const modalItemName = document.getElementById('modalItemName');
const modalClose = document.getElementById('modalClose');

let currentEditingItemId = null;

// Initialize modal
function initCategoryModal() {
    // Build category grid
    let gridHTML = '';
    for (const [categoryId, category] of Object.entries(CATEGORIES)) {
        gridHTML += `
            <div class="category-option" data-category="${categoryId}">
                <span class="category-option-icon">${category.icon}</span>
                <span class="category-option-name">${category.name}</span>
            </div>
        `;
    }
    categoryGrid.innerHTML = gridHTML;

    // Add click listeners to category options
    categoryGrid.querySelectorAll('.category-option').forEach(option => {
        option.addEventListener('click', () => {
            const newCategory = option.dataset.category;
            changeItemCategory(currentEditingItemId, newCategory);
            closeCategoryModal();
        });
    });

    // Close modal events
    modalClose.addEventListener('click', closeCategoryModal);
    categoryModal.addEventListener('click', (e) => {
        if (e.target === categoryModal) {
            closeCategoryModal();
        }
    });
}

function openCategoryModal(itemId) {
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    currentEditingItemId = itemId;
    modalItemName.textContent = `"${item.name}" için kategori seçin:`;

    // Highlight current category
    categoryGrid.querySelectorAll('.category-option').forEach(option => {
        option.classList.remove('selected');
        if (option.dataset.category === item.category) {
            option.classList.add('selected');
        }
    });

    categoryModal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeCategoryModal() {
    categoryModal.classList.remove('show');
    document.body.style.overflow = '';
    currentEditingItemId = null;
}

function changeItemCategory(itemId, newCategory) {
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    const oldCategory = CATEGORIES[item.category].name;
    const newCategoryData = CATEGORIES[newCategory];

    item.category = newCategory;
    saveItems();
    renderList();

    showToast(`${newCategoryData.icon} "${item.name}" → ${newCategoryData.name}`);
}

// Initialize modal on page load
document.addEventListener('DOMContentLoaded', initCategoryModal);

// ===== Category Management Modal =====
const categoryManagerModal = document.getElementById('categoryManagerModal');
const categoryManagerBtn = document.getElementById('categoryManagerBtn');
const categoryManagerClose = document.getElementById('categoryManagerClose');
const categoryList = document.getElementById('categoryList');
const addCategoryBtn = document.getElementById('addCategoryBtn');
const resetCategoriesBtn = document.getElementById('resetCategoriesBtn');

// Category Edit Modal
const categoryEditModal = document.getElementById('categoryEditModal');
const categoryEditClose = document.getElementById('categoryEditClose');
const categoryEditForm = document.getElementById('categoryEditForm');
const categoryEditTitle = document.getElementById('categoryEditTitle');
const categoryEditId = document.getElementById('categoryEditId');
const categoryEditName = document.getElementById('categoryEditName');
const categoryEditIcon = document.getElementById('categoryEditIcon');
const categoryEditColor = document.getElementById('categoryEditColor');
const categoryEditKeywords = document.getElementById('categoryEditKeywords');
const deleteCategoryBtn = document.getElementById('deleteCategoryBtn');

// Common emoji list for quick selection
const COMMON_EMOJIS = ['🥬', '🥛', '🥩', '🍚', '🍞', '🥤', '🍿', '🧊', '🧹', '🧴', '📦', '🍕', '🍔', '🍰', '☕', '🧀', '🥚', '🧈', '🌶️', '🧄', '🧅', '🥕', '🥒', '🍎', '🍊', '🍋', '🍇', '🍓', '🥝', '🍌'];

function initCategoryManager() {
    if (!categoryManagerBtn) return;

    categoryManagerBtn.addEventListener('click', openCategoryManager);
    categoryManagerClose.addEventListener('click', closeCategoryManager);
    categoryManagerModal.addEventListener('click', (e) => {
        if (e.target === categoryManagerModal) closeCategoryManager();
    });

    addCategoryBtn.addEventListener('click', () => openCategoryEdit(null));
    resetCategoriesBtn.addEventListener('click', resetToDefaultCategories);

    // Edit modal events
    categoryEditClose.addEventListener('click', closeCategoryEdit);
    categoryEditModal.addEventListener('click', (e) => {
        if (e.target === categoryEditModal) closeCategoryEdit();
    });
    categoryEditForm.addEventListener('submit', saveCategoryEdit);
    deleteCategoryBtn.addEventListener('click', deleteCurrentCategory);

    // Emoji picker
    initEmojiPicker();
}

function initEmojiPicker() {
    const emojiPicker = document.getElementById('emojiPicker');
    if (!emojiPicker) return;

    emojiPicker.innerHTML = COMMON_EMOJIS.map(emoji =>
        `<span class="emoji-option" data-emoji="${emoji}">${emoji}</span>`
    ).join('');

    emojiPicker.addEventListener('click', (e) => {
        if (e.target.classList.contains('emoji-option')) {
            categoryEditIcon.value = e.target.dataset.emoji;
            document.querySelectorAll('.emoji-option').forEach(el => el.classList.remove('selected'));
            e.target.classList.add('selected');
        }
    });
}

function openCategoryManager() {
    renderCategoryList();
    categoryManagerModal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeCategoryManager() {
    categoryManagerModal.classList.remove('show');
    document.body.style.overflow = '';
}

function renderCategoryList() {
    let html = '';

    // Use categoryOrder for rendering
    categoryOrder.forEach(id => {
        const cat = CATEGORIES[id];
        if (!cat) return;

        html += `
            <div class="category-manager-item" data-id="${id}" draggable="true">
                <div class="category-drag-handle" title="Sürükleyerek sırala">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="8" y1="6" x2="16" y2="6"></line>
                        <line x1="8" y1="12" x2="16" y2="12"></line>
                        <line x1="8" y1="18" x2="16" y2="18"></line>
                    </svg>
                </div>
                <div class="category-manager-icon" style="background: ${cat.color}20; color: ${cat.color}">
                    ${cat.icon}
                </div>
                <div class="category-manager-info">
                    <span class="category-manager-name">${cat.name}</span>
                    <span class="category-manager-keywords">${cat.keywords.slice(0, 3).join(', ')}${cat.keywords.length > 3 ? '...' : ''}</span>
                </div>
                <button class="category-manager-edit" title="Düzenle">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                </button>
            </div>
        `;
    });

    categoryList.innerHTML = html;

    // Add edit and drag listeners
    categoryList.querySelectorAll('.category-manager-item').forEach(item => {
        const id = item.dataset.id;

        // Edit button
        item.querySelector('.category-manager-edit').addEventListener('click', (e) => {
            e.stopPropagation();
            openCategoryEdit(id);
        });

        // Drag events
        item.addEventListener('dragstart', handleCategoryDragStart);
        item.addEventListener('dragend', handleCategoryDragEnd);
        item.addEventListener('dragover', handleCategoryDragOver);
        item.addEventListener('drop', handleCategoryDrop);
    });
}

// ===== Category Drag & Drop =====
let draggedCategory = null;

function handleCategoryDragStart(e) {
    draggedCategory = e.currentTarget;
    e.currentTarget.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', e.currentTarget.dataset.id);
}

function handleCategoryDragEnd(e) {
    e.currentTarget.classList.remove('dragging');
    document.querySelectorAll('.category-manager-item').forEach(item => {
        item.classList.remove('drag-over');
    });
    draggedCategory = null;
}

function handleCategoryDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';

    if (draggedCategory && draggedCategory !== e.currentTarget) {
        e.currentTarget.classList.add('drag-over');
    }
}

function handleCategoryDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');

    if (!draggedCategory || draggedCategory === e.currentTarget) return;

    const draggedId = draggedCategory.dataset.id;
    const targetId = e.currentTarget.dataset.id;

    const draggedIndex = categoryOrder.indexOf(draggedId);
    const targetIndex = categoryOrder.indexOf(targetId);

    if (draggedIndex === -1 || targetIndex === -1) return;

    // Remove dragged category and insert at target position
    categoryOrder.splice(draggedIndex, 1);
    categoryOrder.splice(targetIndex, 0, draggedId);

    saveCategoryOrder();
    renderCategoryList();
    renderList(); // Update main list with new order

    showToast('📂 Kategori sırası güncellendi');
}

function openCategoryEdit(categoryId) {
    const isNew = categoryId === null;
    categoryEditTitle.textContent = isNew ? '➕ Yeni Kategori' : '✏️ Kategori Düzenle';
    deleteCategoryBtn.style.display = isNew ? 'none' : 'block';

    if (isNew) {
        categoryEditId.value = '';
        categoryEditName.value = '';
        categoryEditIcon.value = '📦';
        categoryEditColor.value = '#6c63ff';
        categoryEditKeywords.value = '';
    } else {
        const cat = CATEGORIES[categoryId];
        categoryEditId.value = categoryId;
        categoryEditName.value = cat.name;
        categoryEditIcon.value = cat.icon;
        categoryEditColor.value = cat.color;
        categoryEditKeywords.value = cat.keywords.join(', ');
    }

    // Highlight selected emoji
    document.querySelectorAll('.emoji-option').forEach(el => {
        el.classList.toggle('selected', el.dataset.emoji === categoryEditIcon.value);
    });

    categoryEditModal.classList.add('show');
}

function closeCategoryEdit() {
    categoryEditModal.classList.remove('show');
}

function saveCategoryEdit(e) {
    e.preventDefault();

    const id = categoryEditId.value || generateCategoryId(categoryEditName.value);
    const name = categoryEditName.value.trim();
    const icon = categoryEditIcon.value.trim() || '📦';
    const color = categoryEditColor.value;
    const keywords = categoryEditKeywords.value
        .split(',')
        .map(k => k.trim().toLowerCase())
        .filter(k => k.length > 0);

    if (!name) {
        showToast('❌ Kategori adı gerekli!');
        return;
    }

    CATEGORIES[id] = {
        name,
        icon,
        color,
        keywords
    };

    saveCategories();
    renderCategoryList();
    initCategoryModal(); // Refresh the item category modal
    renderList(); // Refresh the shopping list
    closeCategoryEdit();

    showToast(`${icon} "${name}" kaydedildi!`);
}

function generateCategoryId(name) {
    return name
        .toLowerCase()
        .replace(/ş/g, 's')
        .replace(/ğ/g, 'g')
        .replace(/ü/g, 'u')
        .replace(/ö/g, 'o')
        .replace(/ç/g, 'c')
        .replace(/ı/g, 'i')
        .replace(/[^a-z0-9]/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '') + '-' + Date.now().toString(36);
}

function deleteCurrentCategory() {
    const id = categoryEditId.value;
    if (!id) return;

    const cat = CATEGORIES[id];

    if (id === 'diger') {
        showToast('❌ "Diğer" kategorisi silinemez!');
        return;
    }

    if (confirm(`"${cat.name}" kategorisini silmek istediğinize emin misiniz?\n\nBu kategorideki ürünler "Diğer"e taşınacak.`)) {
        // Move items to "diger" category
        items.forEach(item => {
            if (item.category === id) {
                item.category = 'diger';
            }
        });
        saveItems();

        delete CATEGORIES[id];
        saveCategories();

        renderCategoryList();
        initCategoryModal();
        renderList();
        closeCategoryEdit();

        showToast(`🗑️ "${cat.name}" silindi`);
    }
}

function resetToDefaultCategories() {
    if (confirm('Tüm kategoriler varsayılanlara sıfırlanacak.\n\nÖzel kategorileriniz silinecek ama ürünleriniz korunacak.\n\nDevam etmek istiyor musunuz?')) {
        // Reset categories
        CATEGORIES = JSON.parse(JSON.stringify(DEFAULT_CATEGORIES));
        saveCategories();

        // Re-categorize items
        items.forEach(item => {
            if (!CATEGORIES[item.category]) {
                item.category = 'diger';
            }
        });
        saveItems();

        renderCategoryList();
        initCategoryModal();
        renderList();

        showToast('🔄 Kategoriler sıfırlandı');
    }
}

// Initialize category manager on load
document.addEventListener('DOMContentLoaded', initCategoryManager);

