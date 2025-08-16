const userContainer = document.getElementById('userContainer');
const reloadBtn = document.getElementById('reloadBtn');

// Function jo users ka data fetch karega
async function fetchUsers() {
    // Jab tak data aata hai, "Loading" message show karenge
    userContainer.innerHTML = "<p>Loading data...</p>";

    try {
        // Public API se request bhejna
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        // Agar response sahi nahi aaya toh error throw karo
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        // Response ko JSON me convert karna
        const users = await response.json();

        // Users ko page pe show karna
        displayUsers(users);

    } catch (error) {
        // Agar internet off ya koi aur error aayi toh ye chalega
        userContainer.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
    }
}

// Ye function users ka data show karega
function displayUsers(users) {
    // Pehle purana data clear karo
    userContainer.innerHTML = '';

    // Har ek user ke liye ek card banao
    users.forEach(user => {
        const userCard = document.createElement('div');
        userCard.classList.add('user-card'); // CSS class lagana

        // Card ke andar user ka data daalo
        userCard.innerHTML = `
            <h3>${user.name}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
        `;

        // Card ko container me add karna
        userContainer.appendChild(userCard);
    });
}

// Button pe click hote hi firse fetch karo
reloadBtn.addEventListener('click', fetchUsers);

// Page load hote hi pehli baar fetch karna
fetchUsers();
