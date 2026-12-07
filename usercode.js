const twilio = require("twilio");

module.exports = (data) => {
    const accountSid = data.SID;
    const authToken = data.TOKEN;
    const phone = data.phone;
    const message = data.message;
    const client = twilio(accountSid, authToken);

    async function createCall() {
        const call = await client.calls.create({
            from: "+17372508034",
            to: phone, 
            url: "https://webhooks.twilio.com/v1/Voice/Template/voice_text_to_speech",
        });

        data.response = call;
    }
    try {
        createCall();
    } catch (e) {
        data.error = e;
    }

    return data;
};