import prisma from "../../../lib/prisma";
import { comparePassword, signToken } from "../../../utils/auth";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) return res.status(400).json({ message: "User not found" });

  const match = await comparePassword(password, user.password);
  if (!match) return res.status(400).json({ message: "Wrong password" });

  const token = signToken(user);

  res.setHeader("Set-Cookie", `token=${token}; HttpOnly; Path=/;`);

  return res.json({ message: "Logged in", user });
}
