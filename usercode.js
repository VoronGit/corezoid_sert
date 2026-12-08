var https = require('follow-redirects').https;
var fs = require('fs');

module.exports = (data) => {

    var options = {
        'method': 'POST',
        'hostname': 'eek6m3.api.infobip.com',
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
            console.log(body.toString());
        });

        res.on("error", function (error) {
            console.error(error);
        });
    });

    var postData = JSON.stringify({
        "messages": [
            {
                "destinations": [{ "to": "380660161905" }],
                "from": "38515507799",
                "language": "en",
                "text": "Welcome to Infobip! This is a sample voice message made with the text-to-speech feature. You can write any text and send it as an audio message to your clients and customers.",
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