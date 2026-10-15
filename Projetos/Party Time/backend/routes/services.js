const router = require("express").Router();

const serviceController = require("../controllers/serviceSontroller");

router.route("/").post((req, res) => {
  serviceController.create(req, res);
});

module.exports = router;
