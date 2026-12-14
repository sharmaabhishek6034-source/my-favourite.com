require('dotenv').config();
const express = require('express');
const app = express();
const PORT = 3000;
const useragent = require('express-useragent');
const nodemailer = require('nodemailer');
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASSWORD
  }
});
app.use(useragent.express());
app.use(express.json());
app.use (express.urlencoded({ extended: true }));
app.get('/', (req, res) => {
  if (/bot|googlebot|crawler|spider|robot|crawling|slurp|bingbot|duckduckbot|baiduspider|yandexbot|facebot|facebookexternalhit|ia_archiver/i.test(req.useragent.source)) {
    res.redirect('https://my-favourite-com.onrender.com/about');
  } else {
    res.sendFile(__dirname + '/public/index.html');
  }
});
app.get('/about', (req, res) => {
  res.sendFile(__dirname + '/public/about.html');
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
 app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    console.log(`Received contact form submission from ${name} (${email}): ${message}`);
    res.json({ message: "आपका संदेश प्राप्त हो गया है। हम जल्द ही आपसे संपर्क करेंगे।" });
    transporter.sendMail({
      from: process.env.EMAIL,
      to: email,
      subject: "Contact Form Submission",
      text: `Thank you for contacting us, ${name} \n${message}. We will get back to you soon.`
    });
  });

app.listen(process.env.PORT || 3000, '0.0.0.0', () => {

console.log(`Server running on http://localhost:${PORT}`);
});
//trigger a build for the flutter application using a webhook