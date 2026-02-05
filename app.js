const express = require('express');
const app = express();
app.get('/', (req, res) => {
res.send('Welcome to the App');
});
<<<<<<< HEAD
module.exports = app;
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});
=======
module.exports = app;
>>>>>>> fa482c1 (initial app setup)
