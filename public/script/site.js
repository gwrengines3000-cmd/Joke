
(async () => {
    const h2 = document.querySelector('h2')
    const h3 = document.querySelector('h3')

    const { pathname } = window.location
    const [, searchType, id ] = pathname.split('/')

    const url = searchType === 'joke'
        ? `/api/v1/joke/${id}`
        : '/api/v1/random-joke'
    
    const result = await fetch('/api/v1/random-joke')
    const { joke, punchline } = await result.json()

    h2.textContent = joke
    h3.textContent = punchline
})()
const button = document.querySelector('button')
button.addEventListener('click', async () => {
    const result = await fetch('/api/v1/random-joke')
    const { joke, punchline } = await result.json()
    const h2 = document.querySelector('h2')
    const h3 = document.querySelector('h3')
    h2.textContent = joke
    h3.textContent = punchline
})
