const usermodel = require("../models/usermodule");
const jwt = require("jsonwebtoken");
const secret_key = process.env.SECRET_JWT;
const bcrypt = require("bcrypt");
class registerandlogin {
  constructor() {}
  static async register({ name, email, password }) {
    const hashedpassword = await this.encryptpassword(password);
    const userexist = await this.userexist(email);
    if (userexist) {
      throw new Error("user exists");
    } else {
      try {
        const createobject = new usermodel({
          name,
          email,
          password: hashedpassword,
        });
        const response = await createobject.save();
        return response;
      } catch (err) {
        throw err;
      }
    }
  }
  static async encryptpassword(password) {
    const saltrounds = await bcrypt.genSalt(10);
    const hashedpassword = await bcrypt.hash(password, saltrounds);
    return hashedpassword;
  }
  static async login({ name, email, password }) {
    const user = await this.userexist(email);
    if (!user) {
      throw new Error("user not found");
    }
    try {
      const matchpassword = await bcrypt.compare(password, user.password);
      if (!matchpassword) {
        throw new Error("Not supportive credentials");
      }
      const token = jwt.sign({ userId: user._id }, secret_key, {
        expiresIn: "1hr",
      });

      return { user, token };
    } catch (err) {
      throw new Error("Credentials not matching");
    }
  }
  static async userexist(email) {
    try {
      const finduser = await usermodel.findOne({ email });
      return finduser;
    } catch (err) {
      return err;
    }
  }
}
module.exports = registerandlogin;
