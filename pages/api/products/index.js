import prisma from "../../../lib/prisma";
import { verifyToken } from "../../../utils/auth";

export default async function handler(req, res) {
  if (req.method === "GET") {
    const products = await prisma.product.findMany();
    return res.json(products);
  }

  if (req.method === "POST") {
    const user = verifyToken(req);
    if (!user) return res.status(401).json({ message: "Unauthorized" });

    const { title, description, price } = req.body;

    const product = await prisma.product.create({
      data: {
        title,
        description,
        price: parseFloat(price),
        ownerId: user.id,
      },
    });

    return res.json(product);
  }

  return res.status(405).end();
}
