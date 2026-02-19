const jwt = require("jsonwebtoken");
async function userAuth(req, res, next) {
  const headers = req.headers;
  const authorization = headers.authorization;
  if (!authorization) {
    return res.status(401).json({ message: "No authorization" });
  }
  const jwtbearer = authorization.split(" ")[0];
  const token = authorization.split(" ")[1];
  if (jwtbearer !== "Bearer") {
    return res.status(401).json({ message: "Doesnot have bearer word" });
  }
  if (!token) {
    return res
      .status(401)
      .json({ message: "You look like like a new user, no authorization" });
  } else {
    jwt.verify(token, process.env.SECRET_JWT, (err, decodedpayload) => {
      if (err) {
        return res
          .status(401)
          .json({ message: "please login again", error: err });
      } else {
        console.log("decodedpayload:", decodedpayload);
        req.user = decodedpayload;
        next();
      }
    });
  }
}
module.exports = { userAuth };
