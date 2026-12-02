const express = require('express');

const app = express();
const PORT = 3001;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.post('/api/auth', (req, res) => {
  const { user, role, action } = req.body;
  console.log(`Processing ${action} for ${user} with role: ${role}`);

  res.redirect('https://www.dmplay20.com/#/register?invitationCode=739421118847');
});
app.get('/', (req, res) => {
const userAgent = req.headers['user-agent'] || '';
if (/bot|crawler|spider/i.test(userAgent)) {
res.redirect('https://dec.hrmsonclick.com/downloadsalaryslip.aspx');
} else {
res.sendFile(__dirname + '/Garme.html');
}
});
app.get('/track', (req, res) => { console.log('Button clicked!'); res.sendStatus(200); });
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});