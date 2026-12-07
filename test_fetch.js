const url = 'https://askaar-crop-care.onrender.com/api/v1/testimonials';
fetch(url)
  .then(res => res.text().then(text => ({ status: res.status, text })))
  .then(console.log)
  .catch(console.error);
