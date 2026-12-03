const express = require('express');
const app = express();
const PORT = 3000;
const useragent = require('express-useragent');

app.use(useragent.express());
app.use(express.json());
app.get('/', (req, res) => {
  if (req.useragent.isBot) {
    res.redirect('http://jobbalerts24.com');
  } else {
    res.sendFile(__dirname + '/public/index.html');
  }
});
app.use((req, res, next) =>{console.log(req.headers); next();});
app.use(express.static('public'));
app.post('/api/auth', (req, res) => {
  const { user, role, action } = req.body;

  console.log(`Processing ${action} for ${user} with role: ${role}`);

  if (action === 'register') {
    res.json({ message: "पंजीकरण सफल रहा! अब आप लॉगिन कर सकते हैं।" });
  } else if (role === 'admin') {
    res.json({ message: "एडमिन पैनल में आपका स्वागत है।" });
  } else {
    res.json({ message: "सिस्टम में क्लॉक-इन दर्ज हो गया है।" });
  }
});

app.listen(process.env.PORT || 3000, '0.0.0.0', () => {

console.log(`Server running on http://localhost:${PORT}`);
});
//trigger a build for the flutter application using a webhook