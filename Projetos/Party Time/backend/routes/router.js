const router = require("express").Router();

// Services router
const servicesRouter = require("./services");

// Routes
router.use("/services", servicesRouter);

// Parties routes
const partyRouter = require("./parties");

router.use("/parties", partyRouter);

module.exports = router;
