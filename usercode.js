var https = require('follow-redirects').https;
var fs = require('fs');

module.exports = (data) => {
    return new Promise((resolve, reject) => {
        const postData = JSON.stringify({
            messages: [
                {
                    destinations: [{ to: data.phone }],
                    from: '38515507799',
                    language: 'en',
                    text: data.message,
                    voice: {
                        name: 'Joanna',
                        gender: 'female'
                    }
                }
            ]
        });

        const options = {
            method: 'POST',
            hostname: data.LINK,
            path: '/tts/3/advanced',
            headers: {
                Authorization: `App ${data.TOKEN}`,
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(postData),
                Accept: 'application/json'
            },
            maxRedirects: 20
        };

        const req = https.request(options, (res) => {
            const chunks = [];

            res.on('data', (chunk) => {
                chunks.push(chunk);
            });

            res.on('end', () => {
                const rawBody = Buffer.concat(chunks).toString();
                data.statusCode = res.statusCode;
                data.response = rawBody;

                if (res.statusCode < 200 || res.statusCode >= 300) {
                    const err = new Error(`HTTP ${res.statusCode}: ${rawBody}`);
                    err.statusCode = res.statusCode;
                    err.body = rawBody;
                    data.error = err;
                    return reject(err);
                }

                try {
                    data.parsedResponse = JSON.parse(rawBody);
                } catch (_) {
                    // Keep raw string if response is not JSON
                }

                resolve(data);
            });

            res.on('error', (error) => {
                data.error = error;
                reject(error);
            });
        });

        req.on('error', (error) => {
            data.error = error;
            reject(error);
        });

        req.write(postData);
        req.end();
    });
};