const dashboard = require("../Service/dashboardservice");

async function getdashboard(req, res) {
  try {
    const result = await dashboard({ userId: req.user.userId });
    res.status(200).json({ data: result, message: "dashboard fetched" });
  } catch (error) {
    res.status(400).json({ message: "Could not aggregate" });
  }
}
module.exports = { getdashboard };
