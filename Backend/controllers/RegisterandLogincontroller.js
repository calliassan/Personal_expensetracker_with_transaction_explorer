const registerandlogin = require("../Service/register&loginservice");

async function Register(req, res) {
  const { name, email, password } = req.body;
  try {
    const Registerdetails = await registerandlogin.register({
      name,
      email,
      password,
    });
    res
      .status(200)
      .json({ data: Registerdetails, message: "Registered succesful" });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
}
async function Login(req, res) {
  const { name, email, password } = req.body;
  try {
    const Logindetails = await registerandlogin.login({
      name,
      email,
      password,
    });
    res.status(200).json({ data: Logindetails, message: "Login successful" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}
module.exports = { Register, Login };
