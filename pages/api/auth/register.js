import prisma from "../../../lib/prisma";
import { hashPassword, signToken } from "../../../utils/auth";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const { name, email, password } = req.body;

  const exist = await prisma.user.findUnique({ where: { email } });
  if (exist) return res.status(400).json({ message: "Email exists" });

  const hashed = await hashPassword(password);

  const user = await prisma.user.create({
    data: { name, email, password: hashed },
  });

  const token = signToken(user);

  res.setHeader("Set-Cookie", `token=${token}; HttpOnly; Path=/;`);

  return res.json({ message: "Registered", user });
}
