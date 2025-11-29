import prisma from "../../../lib/prisma";
import { verifyToken } from "../../../utils/auth";

export default async function handler(req, res) {
  const user = verifyToken(req);
  const { id } = req.query;

  if (req.method === "GET") {
    const product = await prisma.product.findUnique({ where: { id: Number(id) }});
    return res.json(product);
  }

  if (!user) return res.status(401).json({ message: "Unauthorized" });

  const product = await prisma.product.findUnique({ where: { id: Number(id) }});

  if (!product || product.ownerId !== user.id) {
    return res.status(403).json({ message: "Forbidden" });
  }

  if (req.method === "PUT") {
    const updated = await prisma.product.update({
      where: { id: Number(id) },
      data: req.body,
    });
    return res.json(updated);
  }

  if (req.method === "DELETE") {
    await prisma.product.delete({ where: { id: Number(id) }});
    return res.json({ message: "Deleted" });
  }
}
