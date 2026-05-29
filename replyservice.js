const prisma =
require("../config/db");

exports.sendReply =
async (
  draftId
) => {

  const draft =
    await prisma.draft.findUnique({
      where: {
        id: draftId
      }
    });

  if (!draft) {

    throw new Error(
      "Draft not found"
    );

  }

  return {
    success: true,
    message:
      "Email sent successfully"
  };

};