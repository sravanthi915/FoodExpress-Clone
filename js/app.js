// ===============================
// Restaurant Data
// ===============================

const restaurants = [
    {
        id: 1,
        name: "Paradise Biryani",
        rating: "4.5 ⭐",
        time: "25 mins",
        cuisine: "Biryani • North Indian",
        image: "images/paradise.png"
    },
    {
        id: 2,
        name: "Domino's Pizza",
        rating: "4.4 ⭐",
        time: "30 mins",
        cuisine: "Pizza • Fast Food",
        image: "images/dominos.png"
    },
    {
        id: 3,
        name: "KFC",
        rating: "4.3 ⭐",
        time: "28 mins",
        cuisine: "Chicken • Burgers",
        image: "images/kfc.png"
    },
    {
        id: 4,
        name: "Subway",
        rating: "4.2 ⭐",
        time: "22 mins",
        cuisine: "Healthy • Sandwiches",
        image: "images/subway.png"
    }
];

// ===============================
// DOM Elements
// ===============================

const restaurantContainer = document.getElementById("restaurantContainer");
const searchInput = document.getElementById("searchInput");

// ===============================
// Display Restaurants
// ===============================

function displayRestaurants(data) {

    restaurantContainer.innerHTML = "";

    if (data.length === 0) {

        restaurantContainer.innerHTML = `
            <h2 style="text-align:center; width:100%; color:gray;">
                No restaurants found 😔
            </h2>
        `;

        return;
    }

    data.forEach((restaurant) => {

        const card = document.createElement("div");

        card.className = "restaurant-card";

        card.innerHTML = `
            <img src="${restaurant.image}" alt="${restaurant.name}">

            <div class="restaurant-info">

                <h3>${restaurant.name}</h3>

                <p>${restaurant.rating} | ${restaurant.time}</p>

                <p>${restaurant.cuisine}</p>

                <p class="delivery">FREE DELIVERY</p>

            </div>
        `;

        // Click Event
        card.addEventListener("click", () => {

            alert("Opening " + restaurant.name);

            // We'll replace this later
            // window.location.href = `restaurant.html?id=${restaurant.id}`;

        });

        restaurantContainer.appendChild(card);

    });

}

// ===============================
// Search Restaurant
// ===============================

function searchRestaurants() {

    const searchText = searchInput.value.trim().toLowerCase();

    const filteredRestaurants = restaurants.filter((restaurant) => {

        return (
            restaurant.name.toLowerCase().includes(searchText) ||
            restaurant.cuisine.toLowerCase().includes(searchText)
        );

    });

    displayRestaurants(filteredRestaurants);

}

// ===============================
// Events
// ===============================

searchInput.addEventListener("keyup", searchRestaurants);

// ===============================
// Initial Load
// ===============================

displayRestaurants(restaurants);
const orderNowBtn = document.getElementById("orderNowBtn");

orderNowBtn.addEventListener("click", () => {

    document.querySelector(".restaurants").scrollIntoView({
        behavior: "smooth"
    });

});