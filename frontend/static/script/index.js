// ==============================
// PROPERTY DATA
// ==============================
const properties = [
    {
        id: 1,
        title: "Modern Glass Villa",
        location: "Beverly Hills, CA",
        price: 4500000,
        type: "sale",
        beds: 5,
        baths: 4,
        sqft: 4200,
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
        featured: true,
        badge: "Featured"
    },
    {
        id: 2,
        title: "Luxury Penthouse Suite",
        location: "Manhattan, NY",
        price: 8500000,
        type: "sale",
        beds: 3,
        baths: 3,
        sqft: 3500,
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
        featured: true,
        badge: "Hot"
    },
    {
        id: 3,
        title: "Seaside Mediterranean Estate",
        location: "Malibu, CA",
        price: 12000000,
        type: "sale",
        beds: 6,
        baths: 5,
        sqft: 6800,
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
        featured: true,
        badge: "Exclusive"
    },
    {
        id: 4,
        title: "Downtown Loft Apartment",
        location: "Miami, FL",
        price: 8500,
        type: "rent",
        beds: 2,
        baths: 2,
        sqft: 1800,
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
        featured: false,
        badge: "New"
    },
    {
        id: 5,
        title: "Contemporary Mountain Retreat",
        location: "Aspen, CO",
        price: 6500000,
        type: "sale",
        beds: 4,
        baths: 4,
        sqft: 5200,
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
        featured: false,
        badge: null
    },
    {
        id: 6,
        title: "Waterfront Condo",
        location: "Seattle, WA",
        price: 12000,
        type: "rent",
        beds: 3,
        baths: 2,
        sqft: 2100,
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
        featured: false,
        badge: "Furnished"
    }
];

// ==============================
// FORMAT PRICE
// ==============================
function formatPrice(price, type) {
    if (type === 'rent') {
        return `$${price.toLocaleString()}/mo`;
    }
    if (price >= 1000000) {
        return `$${(price / 1000000).toFixed(1)}M`;
    }
    return `$${(price / 1000).toFixed(0)}k`;
}

// ==============================
// CREATE PROPERTY CARD
// ==============================
function createPropertyCard(property) {
    const priceDisplay = formatPrice(property.price, property.type);
    const badge = property.badge 
        ? `<span class="absolute top-4 left-4 bg-luxury-800 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">${property.badge}</span>` 
        : '';

    const typeLabel = property.type === 'sale' ? 'For Sale' : 'For Rent';

    return `
        <div class="property-card bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer" onclick="viewProperty(${property.id})">
            <div class="relative overflow-hidden aspect-[4/3]">
                <img src="${property.image}" alt="${property.title}" class="property-image w-full h-full object-cover">
                ${badge}
                <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <span class="text-white text-sm font-medium bg-luxury-600 px-3 py-1 rounded-full">${typeLabel}</span>
                </div>
            </div>

            <div class="p-6">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="font-serif text-xl font-bold text-luxury-900">${property.title}</h3>
                    <span class="text-luxury-700 font-bold text-lg">${priceDisplay}</span>
                </div>

                <p class="text-gray-500 text-sm mb-4">${property.location}</p>

                <div class="flex justify-between text-sm text-gray-600">
                    <span>${property.beds} Beds</span>
                    <span>${property.baths} Baths</span>
                    <span>${property.sqft} sqft</span>
                </div>
            </div>
        </div>
    `;
}

// ==============================
// RENDER FEATURED
// ==============================
function renderFeatured() {
    const container = document.getElementById('featuredGrid');
    if (!container) return;

    const featured = properties.filter(p => p.featured);
    container.innerHTML = featured.map(createPropertyCard).join('');
}

// ==============================
// RENDER LISTINGS
// ==============================
function renderListings(filter = 'all') {
    const container = document.getElementById('listingsGrid');
    if (!container) return;

    let filtered = properties;

    if (filter !== 'all') {
        filtered = properties.filter(p => p.type === filter);
    }

    container.innerHTML = filtered.map(createPropertyCard).join('');
}

// ==============================
// FILTER
// ==============================
function filterProperties(type) {
    renderListings(type);
}

// ==============================
// VIEW PROPERTY (OPTIONAL IMPROVEMENT)
// ==============================
function viewProperty(id) {
    // Redirect to Flask route (recommended)
    window.location.href = `/property/${id}`;
}

// ==============================
// MOBILE MENU
// ==============================
function toggleMobileMenu() {
    const menu = document.getElementById("mobileMenu");
    if (menu) {
        menu.classList.toggle("hidden");
    }
}

// ==============================
// INIT
// ==============================
document.addEventListener('DOMContentLoaded', () => {
    renderFeatured();
    renderListings();
});