const grid = document.getElementById("productsGrid");
const imageMap = {
    "GAS CLEAR - Y": "gas-clear-y.jpg",
    "BENZAL - 80%": "benzal-80.jpg",
    "GUT CURE-S": "gut-cure-s.jpg",
    "C-VIT+": "c-vit-plus.jpg",
    "PRO - 16": "pro-16.jpg",
    "G-VIB CLEAR": "g-vib-clear.jpg",
    "OXY SAFE": "oxy-safe.jpg",
    "PURE - PS": "pure-ps.jpg",
    "PRO-GEL": "pro-gel.jpg",
    "TOPMIN+": "topmin-plus.jpg",
    "SURAKSHA-WS": "suraksha-ws.jpg",
    "SOFTNESS": "softness.jpg",
    "S-YEAST": "s-yeast.jpg",
    "VANNAMIN-PLUS": "vannamin-plus.jpg",
    "ENCOUNTER": "encounter.jpg",
    "ZEO PRO - DS": "zeo-pro-ds.jpg",
    "TOXY CLEAR": "toxy-clear.jpg",
    "POND CARE PRO": "pond-care-pro.jpg",
    "S-TAIN": "s-tain.jpg",
    "S-ZYME": "s-zyme.jpg"
};

products.forEach((product,index) => {

    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
        <div class="product-image">
            <img src="siva_aqua_images/${imageMap[product.name]}"
                 alt="${product.name}">
        </div>

        <div class="product-info">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <p><b>Pack Size:</b> ${product.weight}</p>

            <button onclick="toggleDetails(${index},this)">
                Know More
            </button>

            <div class="details">
                <h4>Composition</h4>
                <p>${product.composition}</p>

                <h4>Benefits</h4>
                <p>${product.benefits}</p>

                <h4>Dosage</h4>
                <p>${product.dosage}</p>

                <h4>Usage</h4>
                <p>${product.usage}</p>
            </div>
        </div>
    `;

    grid.appendChild(card);
});
