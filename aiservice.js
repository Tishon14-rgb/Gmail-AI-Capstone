const openai =
require("../config/openai");

exports.generateReply =
async (
  emailBody,
  tone
) => {

  const completion =
    await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
          `Generate a ${tone} email reply`
        },
        {
          role: "user",
          content: emailBody
        }
      ]
    });

  return completion.choices[0]
    .message.content;

};