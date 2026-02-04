import http from 'http';

const myserver = http.createServer((req, res) => {

    if (req.url === '/favicon.ico') {
        res.end();
        return;
    }

    if (req.url === '/') {
        res.end('my first server');
    } 
    else if (req.url === '/about') {
        res.end('about page');
    } 
    else {
        res.end('page not found');
    }
});

myserver.listen(8000, () => {
    console.log('server is running on port 8000');
});