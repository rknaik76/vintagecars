const cars = [
    { year: 1886, name: "Benz Patent-Motorwagen", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Benz-Patent-Motorwagen_1886.jpg/800px-Benz-Patent-Motorwagen_1886.jpg", desc: "The world's first automobile. Invented by Karl Benz in 1886." },
    { year: 1892, name: "Peugeot Type 3", img: "https://upload.wikimedia.org/wikipedia/commons/3/39/1893_Peugeot_Type_3.jpg", desc: "One of the earliest mass-produced petrol cars in France." },
    { year: 1894, name: "Ford Quadricycle", img: "https://upload.wikimedia.org/wikipedia/commons/e/e7/Ford_Quadricycle_Runabout.jpg", desc: "Henry Ford’s first gasoline-powered automobile." },
    { year: 1896, name: "Duryea Motor Wagon", img: "https://upload.wikimedia.org/wikipedia/commons/7/7f/Duryea_Wagon.jpg", desc: "America’s first gasoline car manufacturer." },
    { year: 1898, name: "Panhard et Levassor", img: "https://upload.wikimedia.org/wikipedia/commons/9/90/1898_Panhard_et_Levassor.jpg", desc: "French design that influenced modern engine placement." },
    { year: 1901, name: "Oldsmobile Model R Curved Dash", img: "https://upload.wikimedia.org/wikipedia/commons/4/49/1901_Oldsmobile_Model_R.jpg", desc: "The first mass-produced American car." },
    { year: 1903, name: "Cadillac Runabout", img: "https://upload.wikimedia.org/wikipedia/commons/4/44/Cadillac_Model_A_Runabout_1903.jpg", desc: "Known for innovation and luxury." },
    { year: 1904, name: "Mercedes Simplex", img: "https://upload.wikimedia.org/wikipedia/commons/8/83/Mercedes-Simplex-1904.jpg", desc: "Powerful engine and modern layout design." },
    { year: 1905, name: "Rolls-Royce 10 HP", img: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Rolls-Royce_10hp_1905.jpg", desc: "Beginning of the luxury Rolls-Royce era." },
    { year: 1906, name: "Stanley Model H", img: "https://upload.wikimedia.org/wikipedia/commons/8/8d/1906_Stanley_Model_H.jpg", desc: "Steam-powered engineering marvel." },
    { year: 1907, name: "Ford Model K", img: "https://upload.wikimedia.org/wikipedia/commons/4/44/Ford_Model_K_1907.jpg", desc: "Luxury 6-cylinder high-power Ford tourer." },
    { year: 1908, name: "Ford Model T", img: "https://upload.wikimedia.org/wikipedia/commons/3/3d/1910Ford-T.jpg", desc: "The most influential car of the 20th century." },
    { year: 1909, name: "Packard Thirty", img: "https://upload.wikimedia.org/wikipedia/commons/9/9e/Packard_Thirty_1909.jpg", desc: "American luxury symbol of fine engineering." },
    { year: 1910, name: "Overland Model 38", img: "https://upload.wikimedia.org/wikipedia/commons/0/03/Overland_Model_38_1910.jpg", desc: "Affordable touring vehicle." },
    { year: 1911, name: "Renault Type CB", img: "https://upload.wikimedia.org/wikipedia/commons/f/f7/1911_Renault_Type_CB.jpg", desc: "French elegance and innovation." },
    { year: 1912, name: "Peugeot Bébé", img: "https://upload.wikimedia.org/wikipedia/commons/0/02/Peugeot_Bebe_1912.jpg", desc: "Tiny compact marvel designed by Ettore Bugatti." },
    { year: 1913, name: "Durant A-22", img: "https://upload.wikimedia.org/wikipedia/commons/8/8c/Durant_A-22.jpg", desc: "High-value American touring classic." },
    { year: 1914, name: "Stutz Bearcat", img: "https://upload.wikimedia.org/wikipedia/commons/3/33/Stutz_Bearcat_1914.jpg", desc: "Iconic American sports car." },
    { year: 1915, name: "Dodge Model 30-35", img: "https://upload.wikimedia.org/wikipedia/commons/1/18/1915_Dodge_Model30-35.jpg", desc: "Built strong and reliable for working class." },
    { year: 1916, name: "Buick D-45 Touring", img: "https://upload.wikimedia.org/wikipedia/commons/5/57/1916_Buick_D45_Touring.jpg", desc: "Large touring car admired for power and comfort." },
];

const grid = document.getElementById("carGrid");

cars.forEach(car => {
    grid.innerHTML += `
    <div class="card">
        <img src="${car.img}" alt="${car.name}">
        <div class="info">
            <strong>${car.year} — ${car.name}</strong><br>
            ${car.desc}
        </div>
    </div>`;
});
