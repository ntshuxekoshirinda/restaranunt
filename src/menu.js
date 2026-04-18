export function loadMenu() {
    const content = document.getElementById('content');
    content.innerHTML = ''; // Clear current content

    const headline = document.createElement('h1');
    headline.textContent = "THE HERITAGE COLLECTION";
    content.appendChild(headline);

    const menuGrid = document.createElement('div');
    menuGrid.className = 'menu-grid';

    const dishes = [
        {
            name: "Durban Bunny Chow",
            price: "R185",
            desc: "Slow-cooked prime lamb curry served in a hollowed-out artisanal loaf.",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3mpthNInHhOsmjXy6DPTzZVHLpaUiBm6I4gguluBOn0g7JKxwFm3wI3Dne2SD6Zo0nftGY2iNQxMlY1ld29ZWrQpdblqagK1FAHDgqWoM&s=10"
        },
        {
            name: "Wagyu Biltong Carpaccio",
            price: "R145",
            desc: "Cured premium beef shavings with balsamic glaze and parmesan.",
            img: "https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=600&q=80"
        },
        {
            name: "Spiced Chakalaka",
            price: "R20",
            desc: "Traditional spicy vegetable relish paired with creamy Italian burrata.",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9OSP_5k95YgIDwqU02njxTY3x3kEPpOhZUkYg2nMV6IYN1KniMj_ifWJJutltpMv---PXckbpMHMvcWL0jKS9drwtplrVKPLHzqstDLC9Qw&s=10"
        },
        {
            name: "4 Gourmet Vetkoek ",
            price: "R110",
            desc: "Golden fried dough pillows filled with savory mince and apricot chutney.",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnwjCW6fMap0lktiCHqWbcN_bdr_pzH5LPAv_BCAHOS7DbE_EGWGekdiFbBvBHkrFmdgtRQZFbVN7hB-12U6dhfmwGJ0OW4xULo88kT5e1&s=10"
        },
        {
            name: "Cape Malay Chicken Curry",
            price: "R210",
            desc: "Fragrant, mild curry with cinnamon, ginger, and dried apricots.",
            img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
        },
        {
            name: "Traditional Slow-Stewed Tripe",
            price: "R195",
            desc: "Tender Mogodu prepared with local spices and buttered soft pap.",
            img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80"
        }
    ];

    dishes.forEach(dish => {
        const item = document.createElement('div');
        item.className = 'menu-card';
        item.innerHTML = `
            <div class="menu-img" style="background-image: url('${dish.img}')"></div>
            <div class="menu-info">
                <div class="menu-header">
                    <h3>${dish.name}</h3>
                    <span class="price">${dish.price}</span>
                </div>
                <p>${dish.desc}</p>
            </div>
        `;
        menuGrid.appendChild(item);
    });

    content.appendChild(menuGrid);
}