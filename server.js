const express = require('express');
const nodemailer = require('nodemailer');
const app = express();
const PORT = 3000;
const useragent = require('express-useragent');
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false, 
  auth: {
    user: 'process.env.EMAIL_USER',
    pass: 'process.env.EMAIL_PASS' 
  }
});
app.use(useragent.express());
app.use(express.json());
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

  transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: 'process.env.EMAIL_USER',
    subject: `Contact Form Submission from ${name}`,
    text: message
  }, (error, info) => {
    if (error) {
      console.error('Error sending email:', error);
      res.status(500).json({ message: "Error sending email." });
    } else {
      console.log('Email sent:', info.response);
      res.json({ message: "Message sent successfully!" });
    }
  });
});
app.listen(process.env.PORT || 3000, '0.0.0.0', () => {

console.log(`Server running on http://localhost:${PORT}`);
});
//trigger a build for the flutter application using a webhook