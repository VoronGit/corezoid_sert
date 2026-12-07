const twilio = require("twilio");

module.exports = (data) => {
    const TWILIO_ACCOUNT_SID = data.SID;
    const TWILIO_AUTH_TOKEN = data.TOKEN;
    const TO_NUMBER = data.phone;

    const client = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);

    async function makeCustomTextCall(to, customMessage) {
        const twiml = new twilio.twiml.VoiceResponse();
        twiml.say(
            {
                voice: 'Polly.Joanna', // Optional: choose voice & locale
                language: 'en-US',
            },
            customMessage
        );

        const call = await client.calls.create({
            from: "+17372508034",
            to,
            twiml: twiml.toString(),
        });

        console.log('Call initiated. SID:', call.sid);
        return call;
    }

    makeCustomTextCall(
        TO_NUMBER,
        'Hello! This is an automated reminder from your Node.js app.'
    ).catch((err) => {
        data.err = err;
    });
    
    return data;
};