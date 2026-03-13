const express = require('express');
const app = express();
const port = 3000;

// Variable to store the name
let userName = '';

// Middleware to parse POST data from forms
app.use(express.urlencoded({ extended: true }));

// Shared CSS for a premium look
const style = `
<style>
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600&display=swap');

    :root {
        --bg-color: #101223;
        --card-bg: rgba(255, 255, 255, 0.05);
        --accent-purple: #b39ddb;
        --button-blue: #5c6bc0;
        --text-color: #ffffff;
        --border-color: rgba(255, 255, 255, 0.1);
    }

    body {
        margin: 0;
        padding: 0;
        font-family: 'Outfit', sans-serif;
        background-color: var(--bg-color);
        background-image: radial-gradient(circle at 50% 50%, #1e213a 0%, #101223 100%);
        color: var(--text-color);
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
        overflow: hidden;
    }

    .container {
        background: var(--card-bg);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border: 1px solid var(--border-color);
        border-radius: 24px;
        padding: 40px;
        width: 100%;
        max-width: 400px;
        text-align: center;
        box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
        animation: fadeIn 0.8s ease-out;
    }

    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }

    h1 {
        font-size: 2.5rem;
        margin-bottom: 24px;
        font-weight: 600;
        color: var(--accent-purple);
    }

    .welcome-h1 {
        color: var(--accent-purple);
        font-size: 3rem;
        margin-bottom: 8px;
    }

    p {
        color: rgba(255, 255, 255, 0.7);
        margin-bottom: 32px;
        font-size: 1.1rem;
    }

    .input-group {
        margin-bottom: 24px;
        text-align: left;
    }

    input[type="text"] {
        width: 100%;
        padding: 16px 20px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid var(--border-color);
        border-radius: 12px;
        color: white;
        font-size: 1rem;
        box-sizing: border-box;
        transition: all 0.3s ease;
        outline: none;
    }

    input[type="text"]:focus {
        background: rgba(255, 255, 255, 0.1);
        border-color: var(--button-blue);
        box-shadow: 0 0 15px rgba(92, 107, 192, 0.3);
    }

    button {
        width: 100%;
        padding: 16px;
        background-color: var(--button-blue);
        color: white;
        border: none;
        border-radius: 12px;
        font-size: 1.1rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }

    button:hover {
        background-color: #7986cb;
        transform: scale(1.02);
        box-shadow: 0 5px 20px rgba(92, 107, 192, 0.4);
    }

    button:active {
        transform: scale(0.98);
    }

    a {
        display: inline-block;
        margin-top: 24px;
        color: rgba(255, 255, 255, 0.5);
        text-decoration: none;
        font-weight: 400;
        transition: color 0.3s ease;
    }

    a:hover {
        color: var(--accent-purple);
    }
</style>
`;

// GET request to serve the input form
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Welcome</title>
            ${style}
        </head>
        <body>
            <div class="container">
                <h1 class="welcome-h1">Welcome</h1>
                <p>Please enter your name to receive a greeting.</p>
                <form action="/submit" method="POST">
                    <div class="input-group">
                        <input type="text" name="name" placeholder="Enter your name" required autocomplete="off">
                    </div>
                    <button type="submit">Get Greeting</button>
                </form>
            </div>
        </body>
        </html>
    `);
});

// POST request to take in the user's name and store it
app.post('/submit', (req, res) => {
    userName = req.body.name; // Store the name in the variable
    console.log(`Received name: ${userName}`);
    res.redirect('/display'); // Redirect to the display page using GET
});

// GET request to display the name in the redirected page
app.get('/display', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Greeting</title>
            ${style}
        </head>
        <body>
            <div class="container">
                <h1>Hello, ${userName}!</h1>
                <a href="/">Go Back</a>
            </div>
        </body>
        </html>
    `);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
