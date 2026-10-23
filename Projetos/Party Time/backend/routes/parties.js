const router = require("express").Router();

const partyController = require("../controllers/partyController");

router.route("/").post((req, res) => partyController.create(req, res));

router.get("/parties", (req, res) => partyController.getAll(req, res));

module.exports = router;
