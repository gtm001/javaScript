const express = require('express');
const app = express();

function requestLogger(req, res, next) {
    console.log(`${req.method} ${req.url}`);
    console.log('Headers:', req.headers);
    if (req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH') {
        
        let bodyData = [];
        req.on('data', (chunk) => {
            bodyData.push(chunk);
        });
        req.on('end', () => {
            req.body = Buffer.concat(bodyData).toString();
            console.log('Body:', req.body);
            next();
        });
    } else {
        next();
    }
}


app.use(requestLogger);

app.get('/', (req, res) => {
    res.send('Hello World!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
