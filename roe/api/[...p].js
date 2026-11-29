module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  const p = (req.url || "").split("?")[0].replace(/^\/api/, "");
  if (p === "/verify") return res.status(200).json({ code: "svc-be6b7361fe" });
  res.status(404).json({ error: "not found", path: p });
};
