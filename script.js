// Sample data for resorts
const resorts = [
    {
        id: 1,
        name: "Luxury Beach Resort",
        location: "Maldives",
        price: 500,
        description: "A beautiful beach resort with all amenities."
    },
    {
        id: 2,
        name: "Mountain View Resort",
        location: "Switzerland",
        price: 400,
        description: "Enjoy the scenic mountain views."
    },
    {
        id: 3,
        name: "City Center Resort",
        location: "New York",
        price: 300,
        description: "Located in the heart of the city."
    }
];

// Function to display resorts
function displayResorts() {
    const resortList = document.getElementById('resortList');
    resortList.innerHTML = '';
    resorts.forEach(resort => {
        const resortCard = document.createElement('div');
        resortCard.className = 'resort-card';
        resortCard.innerHTML = `
            <h3>${resort.name}</h3>
            <p><strong>Location:</strong> ${resort.location}</p>
            <p><strong>Price:</strong> $${resort.price}/night</p>
            <p>${resort.description}</p>
            <button onclick="bookResort(${resort.id})">Book Now</button>
        `;
        resortList.appendChild(resortCard);
    });
}

// Function to handle booking
function bookResort(resortId) {
    alert(`Booking resort with ID: ${resortId}`);
}

// Initialize the page
displayResorts();