# Fetch and Display Data from a Public API using JavaScript Fetch API

This project demonstrates how to use the **JavaScript Fetch API** to retrieve data from a **public API** and display it on a webpage. It also includes error handling, a reload button, and simple styling.

---

## 🚀 Features
- Fetches user data from [JSONPlaceholder API](https://jsonplaceholder.typicode.com/users).
- Displays each user’s **Name, Email, and Address** in a styled card format.
- **Loading state** while data is being fetched.
- **Error handling** for network/API issues.
- A **Reload button** to refetch and redisplay data.
- Responsive design using CSS Flexbox.

---

## 🛠️ Tools Used
- **HTML5** → Structure of the webpage  
- **CSS3** → Styling the webpage (cards, layout, button)  
- **JavaScript (Fetch API)** → Fetching and displaying data dynamically  

---

## 📂 Project Structure
```
task_07/
│── index.html      # Main HTML file
│── style.css       # CSS styling
│── script.js       # JavaScript (Fetch API + DOM handling)
│── README.md       # Project documentation
```

---

## 🔧 How It Works
1. The `fetchUsers()` function uses **Fetch API** to send a GET request to:
   ```
   https://jsonplaceholder.typicode.com/users
   ```
2. The response is converted to **JSON** and passed to `displayUsers()`.
3. Each user’s details (Name, Email, Address) are displayed inside a styled card.
4. If an error occurs (like no internet), an error message is displayed in red.
5. The **Reload button** lets you refetch the data without refreshing the page.

---

## 🖼️ Screenshot
  
![Page Screenshot](screenshot.png)

---

## 📜 Code Explanation

### 1. **index.html**
- Contains a container `<div>` for user data.
- Includes a reload button.
- Links CSS and JS files.

### 2. **style.css**
- Styles the page with a clean, card-based layout.
- Responsive using Flexbox.
- Buttons have hover effects for better UX.

### 3. **script.js**
- Uses `fetch()` with `async/await` for cleaner code.
- Handles:
  - **Loading state** (`"Loading data..."`).
  - **Error handling** with `try...catch`.
  - **Appending user data** into cards dynamically.

---

## ⚡ How to Run
1. Clone this repository:
   ```bash
   git clone https://github.com/shubham010-dev/task_07.git
   ```
2. Open the project folder:
   ```bash
   cd task_07
   ```
3. Open `index.html` in your browser (e.g., Chrome).
4. Click the **Reload Data** button to fetch data again.

---

## 🧪 Testing
- **Normal Case** → Data loads successfully from API.
- **Network Error** → Disable internet, you’ll see an error message.
- **Reload Button** → Works without refreshing the page.

---

## 📚 References
- [MDN Web Docs – Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [JSONPlaceholder API](https://jsonplaceholder.typicode.com/)

---

## 📌 Future Improvements
- Add search functionality for users.  
- Display more user details (phone, company, etc.).  
- Use modern frameworks like **React** or **Vue** for scalability.  

---

## 👨‍💻 Author
**Shubham Singh Bora**  
Project for practicing **JavaScript Fetch API** and **API integration**.
