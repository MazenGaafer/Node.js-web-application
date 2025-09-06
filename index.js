const express = require('express');
const app = express()
const path = require('path');
const port = 3000

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname,'views', 'home.html'));
})

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'about.html'));
})

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'contact.html'));
})

app.get('/products', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'products.html'));
})

app.listen(port, () => {
    console.log(`🚀 Server is running on http://localhost:${port}`)
    console.log(`📱 Open your browser and visit the URL above to see the amazing design!`)
})