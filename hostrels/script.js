
const pgList = [
    {
        id: 1,
        name: "GreenNest Women's PG",
        type: "PG",
        location: "Tirupati",
        area: "Near SV University",
        rent: 6500,
        beds: "2 / 3 Sharing",
        vacancy: 4,
        washroom: "Attached and common washrooms",
        food: "Breakfast and dinner included",
        cooking: "Common kitchen available",
        facilities: "Wi-Fi, CCTV, washing machine",
        owner: "9876543210",
        image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800"
    },
    {
        id: 2,
        name: "Urban Men's Hostel",
        type: "Hostel",
        location: "Tirupati",
        area: "Tata Nagar",
        rent: 5200,
        beds: "3 / 4 Sharing",
        vacancy: 7,
        washroom: "Common washrooms",
        food: "Optional monthly mess",
        cooking: "Cooking not allowed",
        facilities: "Wi-Fi, parking, hot water",
        owner: "9876543211",
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800"
    },
    {
        id: 3,
        name: "Comfort Corner PG",
        type: "PG",
        location: "Chennai",
        area: "Guindy",
        rent: 11500,
        beds: "Single / 2 Sharing",
        vacancy: 2,
        washroom: "Attached bathroom",
        food: "Vegetarian meals",
        cooking: "Shared kitchen",
        facilities: "AC, Wi-Fi, housekeeping",
        owner: "9876543212",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800"
    },
    {
        id: 4,
        name: "Campus View Hostel",
        type: "Hostel",
        location: "Bengaluru",
        area: "Electronic City",
        rent: 7800,
        beds: "2 / 4 Sharing",
        vacancy: 5,
        washroom: "Common washrooms",
        food: "Breakfast, lunch and dinner",
        cooking: "Not available",
        facilities: "Study room, Wi-Fi, laundry",
        owner: "9876543213",
        image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800"
    },
    {
        id: 5,
        name: "Lakeview Ladies PG",
        type: "PG",
        location: "Hyderabad",
        area: "Madhapur",
        rent: 9000,
        beds: "Single / 2 Sharing",
        vacancy: 3,
        washroom: "Attached washroom options",
        food: "Breakfast and dinner",
        cooking: "Common kitchen",
        facilities: "Wi-Fi, lift, power backup",
        owner: "9876543214",
        image: "https://images.unsplash.com/photo-1564078516393-cf04bd966897?w=800"
    },
    {
        id: 6,
        name: "Metro Budget PG",
        type: "PG",
        location: "Chennai",
        area: "Vadapalani",
        rent: 4800,
        beds: "4 Sharing",
        vacancy: 0,
        washroom: "Common washrooms",
        food: "Mess available nearby",
        cooking: "Not available",
        facilities: "Wi-Fi, drinking water",
        owner: "9876543215",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800"
    }
];

const container = document.getElementById("pgContainer");

function displayPG(list) {
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p>No PGs found. Try another search.</p>";
        return;
    }

    list.forEach(pg => {
        container.innerHTML += `
        <div class="pg-card">
            <img src="${pg.image}" alt="${pg.name}">

            <div class="pg-info">
                <h3>${pg.name}</h3>
                <p>📍 ${pg.area}, ${pg.location}</p>
                <p>🛏 ${pg.beds}</p>
                <p>Available beds: ${pg.vacancy}</p>
                <p class="rent">₹${pg.rent.toLocaleString("en-IN")} / month</p>

                <button onclick="showDetails(${pg.id})">
                    View Details
                </button>
            </div>
        </div>`;
    });
}

function filterPG() {
    const location = document.getElementById("location")
        .value.toLowerCase().trim();

    const type = document.getElementById("type").value;

    const budget = Number(document.getElementById("budget").value);

    const filtered = pgList.filter(pg => {
        const matchLocation =
            !location ||
            (pg.location + " " + pg.area + " " + pg.name)
                .toLowerCase().includes(location);

        const matchType =
            type === "All" || pg.type === type;

        const matchBudget = pg.rent <= budget;

        return matchLocation && matchType && matchBudget;
    });

    displayPG(filtered);
}

function showDetails(id) {
    const pg = pgList.find(item => item.id === id);

    if (!pg) return;

    document.getElementById("details").innerHTML = `
        <img src="${pg.image}" alt="${pg.name}">

        <h2>${pg.name}</h2>

        <p>📍 ${pg.area}, ${pg.location}</p>

        <h2 style="color:#207653">
            ₹${pg.rent.toLocaleString("en-IN")} / Month
        </h2>

        <p><b>Type:</b> ${pg.type}</p>
        <p><b>Bed Type:</b> ${pg.beds}</p>
        <p><b>Vacancy:</b> ${pg.vacancy} beds</p>
        <p><b>Washroom:</b> ${pg.washroom}</p>
        <p><b>Food Menu:</b> ${pg.food}</p>
        <p><b>Cooking:</b> ${pg.cooking}</p>
        <p><b>Facilities:</b> ${pg.facilities}</p>

        <button onclick="callOwner('${pg.owner}')"
            ${pg.vacancy === 0 ? "disabled" : ""}>
            ${pg.vacancy === 0 ? "Currently Full" : "☎ Call Owner"}
        </button>

        <p style="font-size:11px">
            Confirm vacancy, deposit and rent directly with the owner.
            Visit the property before making payment.
        </p>
    `;

    document.getElementById("detailsModal").style.display = "flex";
}

function callOwner(number) {
    window.location.href = "tel:" + number;
}

function openLogin() {
    document.getElementById("loginModal").style.display = "flex";
}

function closeLogin() {
    document.getElementById("loginModal").style.display = "none";
}

function closeDetails() {
    document.getElementById("detailsModal").style.display = "none";
}

document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("username").value.trim();
    const mobile = document.getElementById("mobile").value.trim();

    if (!/^[6-9][0-9]{9}$/.test(mobile)) {
        alert("Enter a valid Indian mobile number.");
        return;
    }

    alert("Welcome " + name + "! Demo login successful.");

    closeLogin();
    this.reset();
});

window.addEventListener("click", function(e) {
    if (e.target.id === "loginModal") closeLogin();
    if (e.target.id === "detailsModal") closeDetails();
});

displayPG(pgList);
