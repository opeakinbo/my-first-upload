/* script.js */
const fruits = [
    {
        name: 'Apple',
        vitamins: 'Vitamin C, Vitamin K, Potassium',
        benefits: 'Promotes heart health and digestion. Rich in antioxidants and fiber.',
        fact: 'Apples float in water because they are 25% air!',
        image: 'assets/apple.svg'
    },
    {
        name: 'Banana',
        vitamins: 'Vitamin B6, Vitamin C, Potassium',
        benefits: 'Excellent source of energy, supports heart health and regular bowel movements.',
        fact: 'Botanically speaking, bananas are berries, while strawberries are not!',
        image: 'assets/banana.png'
    },
    {
        name: 'Orange',
        vitamins: 'Vitamin C, Folate, Thiamine',
        benefits: 'Boosts the immune system, promotes healthy skin, and improves iron absorption.',
        fact: 'Navel oranges are named so because of the belly-button formation opposite the stem end.',
        image: 'assets/orange.png'
    },
    {
        name: 'Strawberry',
        vitamins: 'Vitamin C, Manganese, Folate',
        benefits: 'Improves heart health, lowers blood sugar, and provides potent antioxidants.',
        fact: 'Strawberries are the only fruit that bear their seeds on the outside (about 200 of them!).',
        image: 'assets/strawberry.png'
    },
    {
        name: 'Mango',
        vitamins: 'Vitamin A, Vitamin C, Vitamin E',
        benefits: 'Supports eye health, boosts immunity, and promotes a healthy gut.',
        fact: 'The mango is known as the "king of fruits" in many parts of the world.',
        image: 'assets/mango.png'
    },
    {
        name: 'Watermelon',
        vitamins: 'Vitamin A, Vitamin C, Magnesium',
        benefits: 'Keeps you hydrated, may lower inflammation, and relieves muscle soreness.',
        fact: 'Watermelons are 92% water, making them a perfect refreshing summer treat.',
        image: 'assets/watermelon.png'
    },
    {
        name: 'Pineapple',
        vitamins: 'Vitamin C, Manganese, Vitamin B6',
        benefits: 'Aids digestion via the enzyme bromelain, reduces inflammation and speeds up recovery.',
        fact: 'A pineapple is actually not a single fruit, but a cluster of hundreds of individual berries fused together.',
        image: 'assets/pineapple.svg'
    },
    {
        name: 'Kiwi',
        vitamins: 'Vitamin C, Vitamin K, Vitamin E',
        benefits: 'Supports immune function, helps manage blood pressure, and promotes healthy skin.',
        fact: 'Kiwifruit was originally known as the Chinese gooseberry before being rebranded by New Zealand.',
        image: 'assets/kiwi.svg'
    },
    {
        name: 'Grapes',
        vitamins: 'Vitamin C, Vitamin K',
        benefits: 'Packed with antioxidants, notably resveratrol, which is linked to heart health and longevity.',
        fact: 'Grapes have been grown for over 8,000 years and there are over 8,000 varieties of them worldwide.',
        image: 'assets/grapes.svg'
    },
    {
        name: 'Blueberry',
        vitamins: 'Vitamin C, Vitamin K, Manganese',
        benefits: 'Protect against aging and cancer, and maintain brain function and improve memory.',
        fact: 'Blueberries are one of the only naturally blue foods in nature.',
        image: 'assets/blueberry.svg'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('fruit-grid');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const modalContent = document.getElementById('modal-content');

    // Render cards
    fruits.forEach((fruit, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${fruit.image}" alt="${fruit.name}" class="card-image">
            <h2>${fruit.name}</h2>
        `;
        // Pass index to modal opener
        card.addEventListener('click', () => openModal(index));
        grid.appendChild(card);
    });

    function openModal(index) {
        const fruit = fruits[index];
        modalContent.innerHTML = `
            <div class="modal-image-container">
                <img src="${fruit.image}" alt="${fruit.name}" class="modal-image">
            </div>
            <div class="modal-content-inner">
                <h2>${fruit.name}</h2>
                <div class="info-section">
                    <h3>Vitamins</h3>
                    <p>${fruit.vitamins}</p>
                </div>
                <div class="info-section">
                    <h3>Health Benefits</h3>
                    <p>${fruit.benefits}</p>
                </div>
                <div class="fun-fact">
                    <h3>Fun Fact</h3>
                    <p>${fruit.fact}</p>
                </div>
            </div>
        `;
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // prevent background scroll
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });
});
