const { google } =
require("googleapis");

const oauth2Client =
require("../config/gmail");

exports.fetchEmails =
async () => {

  const gmail =
    google.gmail({
      version: "v1",
      auth: oauth2Client
    });

  const response =
    await gmail.users.messages.list({
      userId: "me",
      maxResults: 10
    });

  return response.data.messages;

};

exports.getEmail =
async (messageId) => {

  const gmail =
    google.gmail({
      version: "v1",
      auth: oauth2Client
    });

  const email =
    await gmail.users.messages.get({
      userId: "me",
      id: messageId
    });

  return email.data;

};