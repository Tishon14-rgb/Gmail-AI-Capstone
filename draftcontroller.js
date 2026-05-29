const draftService =
require("../services/draftService");

exports.generateDraft = async (
  req,
  res
) => {

  const draft =
    await draftService.generateDraft(
      req.body.emailId,
      req.body.tone
    );

  res.json(draft);

};

exports.approveDraft = async (
  req,
  res
) => {

  res.json({
    success: true,
    status: "APPROVED"
  });

};

exports.rejectDraft = async (
  req,
  res
) => {

  res.json({
    success: true,
    status: "REJECTED"
  });

};