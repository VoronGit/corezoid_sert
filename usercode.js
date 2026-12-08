var https = require('follow-redirects').https;
var fs = require('fs');

module.exports = (data) => {

    var options = {
        'method': 'POST',
        'hostname': data.LINK,
        'path': '/tts/3/advanced',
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
        "messages": [
            {
                "destinations": [{ "to": data.phone }],
                "from": "38515507799",
                "language": "en",
                "text": data.message,
                "voice": {
                    "name": "Joanna",
                    "gender": "female"
                }
            }
        ]
    });

    req.write(postData);

    req.end();
    return data;
};