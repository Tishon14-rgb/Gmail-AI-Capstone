const gmailService =
require("../services/gmailService");

exports.fetchEmails = async (
  req,
  res
) => {

  const emails =
    await gmailService.fetchEmails();

  res.json({
    success: true,
    data: emails
  });

};

exports.getEmail = async (
  req,
  res
) => {

  const email =
    await gmailService.getEmail(
      req.params.id
    );

  res.json(email);

};