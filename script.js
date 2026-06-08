let balance = 0;
let hotels = 0;

// Load saved data
function loadData() {
    let savedBalance = localStorage.getItem("balance");
    let savedHotels = localStorage.getItem("hotels");

    if (savedBalance !== null) {
        balance = parseInt(savedBalance);
    }

    if (savedHotels !== null) {
        hotels = parseInt(savedHotels);
    }

    updateUI();
}

// Save data
function saveData() {
    localStorage.setItem("balance", balance);
    localStorage.setItem("hotels", hotels);
}

// Update screen
function updateUI() {
    document.getElementById("balance").innerText = balance + " CASH";

    let hotelBox = document.getElementById("hotelBox");

    if (hotels === 0) {
        hotelBox.innerText = "No hotels yet. Buy one →";
    } else {
        hotelBox.innerText = "You own " + hotels + " hotel(s) 🏨";
    }
}

// Earn money (tap system)
document.body.addEventListener("click", function () {
    balance += 1;
    saveData();
    updateUI();
});

// Buy hotel
function buyHotel() {
    if (balance >= 50) {
        balance -= 50;
        hotels += 1;

        saveData();
        updateUI();

        alert("Hotel purchased!");
    } else {
        alert("Not enough CASH! You need 50 CASH");
    }
}

// Exchange (fake system for now)
function exchange() {
    alert("Exchange feature coming soon 🚀");
}

// Withdraw (fake system for now)
function withdraw() {
    alert("Withdraw feature coming soon 💰");
}

// Load when app opens
loadData();