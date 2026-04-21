
const path = require('path');
const express = require('express');
const app = express();
const port = 3010;

const root = path.join(__dirname, 'public');

const joke = [
    {
        id: 1,
        joke: "Why did the scarecrow win an award?",
        punchline: "Because he was outstanding in his field."
    },
    {
        id: 2,
        joke: "Why did the bicycle fall over?",
        punchline: "Because it was two-tired."
    },
    {
        id: 3,
        joke: "Why don't scientists trust atoms?",
        punchline: "Because they make up everything."
    },
    {
        id: 4,
        joke: "Why did the tomato turn red?",
        punchline: "Because it saw the salad dressing."
    },
    {
        id: 5,
        joke: "Why did the math book look sad?",
        punchline: "Because it had too many problems."
    },
    {
        id: 6,
        joke: "Why did the chicken cross the road?",
        punchline: "To get to the other side."
    },
    {
        id: 7,
        joke: "Why did the cookie go to the doctor?",
        punchline: "Because it was feeling crumbly."
    },
    {
        id: 8,
        joke: "Why did the computer go to the doctor?",
        punchline: "Because it had a virus."
    },
    {
        id: 9,
        joke: "Why did the golfer bring two pairs of pants?",
        punchline: "In case he got a hole in one."
    },
    {
        id: 10,
        joke: "Why did the coffee file a police report?",
        punchline: "Because it got mugged."
    }
]


app.use(express.json())

app.use(express.static('public'))

app.get('/', (request, response) => {
    response.sendFile('index.html', {root})
})

app.get('/joke/:id', (request, response) => {
    response.sendFile('index.html', {root})
})

app.get('/api/v1/random-joke', (request, response) => {
    const r = Math.floor(Math.random() * 10)
    response.send(joke[r])
})

app.get('/api/v1/joke/:id', (request, response) => {
    const { id } = request.params
    const found = jokes.find(j => j.id.toString() === parseInt(id))
    if (found) response.send(found)
    else response.send({error: {message: `No joke with id: ${id}`}})
})

app.listen(port, () => console.log(`http://localhost:${port}/`))