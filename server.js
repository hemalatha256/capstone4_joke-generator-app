const express = require('express');
const axios = require('axios');
const bodyParser = require('body-parser');
const app = express();

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.render('index');
});

app.post('/joke', async (req, res) => {
  const userName = req.body.name || 'Friend';
  const category = req.body.category || 'Any';
  const url = `https://v2.jokeapi.dev/joke/${category}?blacklistFlags=explicit`;

  try {
    const response = await axios.get(url);
    const jokeData = response.data;
    let jokeText;

    if (jokeData.type === 'single') {
      jokeText = jokeData.joke;
    } else {
      jokeText = `${jokeData.setup} ${jokeData.delivery}`;
    }

    const personalizedJoke = jokeText.replace(/Chuck Norris|chuck norris/gi, userName);

    res.render('joke', { joke: personalizedJoke, name: userName });
  } catch (error) {
    console.error(error.message);
    res.send('Oops! Failed to fetch a joke. Try again later.');
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
