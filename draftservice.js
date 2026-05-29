const prisma =
require("../config/db");

const aiService =
require("./aiService");

exports.generateDraft =
async (
  emailId,
  tone
) => {

  const email =
    await prisma.email.findUnique({
      where: {
        id: emailId
      }
    });

  const generatedReply =
    await aiService.generateReply(
      email.body,
      tone
    );

  const draft =
    await prisma.draft.create({
      data: {

        emailId,

        generatedContent:
          generatedReply,

        tone,

        status:
          "PENDING"

      }
    });

  return draft;

};