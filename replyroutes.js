const router =
require("express").Router();

const controller =
require("../controllers/replyController");

router.post(
  "/send",
  controller.sendReply
);

module.exports = router;