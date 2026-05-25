import fs from "fs";
import path from "path";
import SiteContent from "./components/SiteContent";

export default function Home() {
  const bodyHtml = fs.readFileSync(path.join(process.cwd(), "app/body-content.html"), "utf-8");
  return <SiteContent bodyHtml={bodyHtml} />;
}
