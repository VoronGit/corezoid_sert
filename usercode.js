var https = require('follow-redirects').https;

module.exports = (data) => {

    var options = {
        'method': 'POST',
        'hostname': data.Link,
        'path': '/tts/3/single',
        'headers': {
            'Authorization': `App ${data.TOKEN}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        'maxRedirects': 20
    };

    var req = https.request(options, function (res) {
        var chunks = [];

        res.on("data", function (chunk) {
            chunks.push(chunk);
        });

        res.on("end", function (chunk) {
            var body = Buffer.concat(chunks);
            data.response = body.toString();
        });

        res.on("error", function (error) {
            data.error = error;
        });
    });

    var postData = JSON.stringify({
        "text": data.message,
        "language": "en",
        "voice": {
            "gender": "female",
            "name": "Joanna"
        },
        "from": "41793026700",
        "to": data.phone
    });

    req.write(postData);

    req.end();
    return data;
};