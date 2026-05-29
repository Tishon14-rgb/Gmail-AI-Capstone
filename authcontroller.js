const { google } = require("googleapis");
const oauth2Client = require("../config/gmail");

exports.login = async (req, res) => {

  const url = oauth2Client.generateAuthUrl({
    access_type: "offline",
    scope: [
      "https://www.googleapis.com/auth/gmail.readonly",
      "https://www.googleapis.com/auth/gmail.send"
    ]
  });

  res.json({
    authUrl: url
  });

};

exports.callback = async (req, res) => {

  try {

    const { code } = req.query;

    const { tokens } =
      await oauth2Client.getToken(code);

    oauth2Client.setCredentials(tokens);

    res.json({
      success: true,
      tokens
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};