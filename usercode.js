const twilio = require("twilio");

module.exports = (data) => {
    const accountSid = data.SID;
    const authToken = data.TOKEN;
    const client = twilio(accountSid, authToken);

    async function createCall() {
        const call = await client.calls.create({
            from: "+17372508034",
            to: "+380660161905",
            url: "https://webhooks.twilio.com/v1/Voice/Template/voice_speech_recognition",
        });

        data.response = call.sid;
    }

    createCall();

    return data;
};