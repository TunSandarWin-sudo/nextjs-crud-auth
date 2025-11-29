export default function handler(req, res) {
  res.setHeader("Set-Cookie", "token=; Max-Age=0; Path=/;");
  return res.json({ message: "Logged out" });
}
