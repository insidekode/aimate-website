import { NextApiRequest, NextApiResponse } from "next";
import { buildRobotsTxt } from "@/lib/robots";

// Canonical robots.txt is served statically from public/robots.txt.
// This handler returns the identical content for any direct /api/robots hit.
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=86400");
  res.send(buildRobotsTxt());
}
