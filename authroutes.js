const router =
require("express").Router();

const authController =
require("../controllers/authController");

router.get(
  "/google",
  authController.login
);

router.get(
  "/callback",
  authController.callback
);

module.exports = router;