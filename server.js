const http = require('node:http');

const server = http.createServer((req, res) => {
    // All request handling goes here
    const { method, url } = req;
    console.log(`${method} ${url} ${new Date().toISOString()}`);

    if (method === 'GET' && url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end(`Welcome to the JokeAPI`);
        return;
    }

    if (method === 'GET' && url === '/api/joke') {
        const joke = {
            setup: "Why do programmers prefer dark mode?",
            punchline: "Because light attracts bugs"
        };
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(joke));
        return;
    }

    if (method === 'GET' && url === "/api/rollDie") {
        const { searchParams } = new URL(url, 'http://localhost:8080');
        const rolls = [];
        let quantity = parseInt(searchParams.get('quantity'));

        if (!Number.isInteger(quantity) || quantity < 1) {
            quantity = 1;
        }

        for (let i = 0; i < quantity; i++) {
            rolls.push(Math.floor(Math.random() * 6) + 1);
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ rolls }));
        return;
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(8080, () => {
    console.log('Server listening on http://localhost:8080');
});
