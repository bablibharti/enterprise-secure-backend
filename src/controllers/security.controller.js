import speakeasy from "speakeasy";
import QRCode from "qrcode";
import User from "../models/User.js";

// Generate 2FA secret
export const enable2FA = async (req, res) => {
  const secret = speakeasy.generateSecret({ length: 20 });

  await User.findByIdAndUpdate(req.user.id, {
    twoFactorSecret: secret.base32
  });

  const qrCode = await QRCode.toDataURL(secret.otpauth_url);

  res.json({
    message: "Scan QR with Google Authenticator",
    qrCode
  });
};

// Verify 2FA token
export const verify2FA = async (req, res) => {
  const { token } = req.body;

  const user = await User.findById(req.user.id);

  const verified = speakeasy.totp.verify({
    secret: user.twoFactorSecret,
    encoding: "base32",
    token
  });

  if (!verified)
    return res.status(400).json({ message: "Invalid 2FA token" });

  user.twoFactorEnabled = true;
  await user.save();

  res.json({ message: "2FA enabled successfully" });
};
