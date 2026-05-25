"use client";
import SiteScripts from "./SiteScripts";
import ThemeToggle from "./ThemeToggle";

export default function SiteContent({ bodyHtml }: { bodyHtml: string }) {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />
      <SiteScripts />
      <ThemeToggle />
    </>
  );
}
