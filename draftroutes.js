const router =
require("express").Router();

const controller =
require("../controllers/draftController");

router.post(
  "/generate",
  controller.generateDraft
);

router.post(
  "/:id/approve",
  controller.approveDraft
);

router.post(
  "/:id/reject",
  controller.rejectDraft
);

module.exports = router;