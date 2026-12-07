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
            twiml: `<Response><Say>${message}</Say></Response>`
        });

        data.response = call.sid;
    }

    createCall();

    return data;
};