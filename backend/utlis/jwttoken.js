import ms from 'ms'
export const generateToken = (user, message, statusCode, res) => {
  const token = user.generateJsonWebToken();
  const expiresIn = process.env.JWT_SECRET_KEY_EXPIRES || "1d";
  const expirationTime = new Date(Date.now() + ms(expiresIn));

  // Clean user object (remove password, tokens)
  const userResponse = {
    _id: user._id,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    googleId: user.googleId,
    isGoogleUser: user.isGoogleUser,
    avatar: user.avatar,
  };

  res
    .status(statusCode)
    .cookie("token", token, {
      expires: expirationTime,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    })
    .json({
      
      success: true,
      message,
      token,
      user: userResponse, // Use cleaned user object
    });
};