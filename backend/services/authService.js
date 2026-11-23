import bcrypt from "bcryptjs";
import * as userRepository from "../repositories/userRepository.js";
import { signToken } from "../utils/jwt.js";
import AppError from "../utils/AppError.js";

const SALT_ROUNDS = 12;

// Compared against when the email doesn't exist, so a wrong email takes
// as long as a wrong password and response time doesn't reveal which.
const DUMMY_HASH = bcrypt.hashSync("dummy-password-for-timing", SALT_ROUNDS);

function toPublicUser(user) {
  const { password_hash, ...publicUser } = user;
  return publicUser;
}

export async function login({ email, password }) {
  const user = await userRepository.findByEmailWithPassword(email);
  const passwordOk = await bcrypt.compare(password, user ? user.password_hash : DUMMY_HASH);

  // Same message for "no such user" and "wrong password" so attackers
  // can't use the login form to find out which emails are registered.
  if (!user || !passwordOk) {
    throw new AppError("Invalid email or password", 401);
  }
  if (!user.is_active) {
    throw new AppError("This account has been deactivated", 403);
  }

  await userRepository.updateLastLogin(user.id);
  return { user: toPublicUser(user), token: signToken(user) };
}

export async function register({ name, email, password }) {
  const existing = await userRepository.findByEmailWithPassword(email);
  if (existing) {
    throw new AppError("An account with this email already exists", 409);
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  try {
    const user = await userRepository.create({ name, email, passwordHash });
    return { user, token: signToken(user) };
  } catch (err) {
    // 23505 = unique violation (two signups with the same email at once)
    if (err.code === "23505") {
      throw new AppError("An account with this email already exists", 409);
    }
    throw err;
  }
}

export async function getCurrentUser(userId) {
  const user = await userRepository.findById(userId);
  if (!user || !user.is_active) {
    throw new AppError("User not found", 404);
  }
  return user;
}
