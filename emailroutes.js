const router =
require("express").Router();

const emailController =
require("../controllers/emailController");

router.get(
  "/",
  emailController.fetchEmails
);

router.get(
  "/:id",
  emailController.getEmail
);

module.exports = router;