import { siteConfig } from "@/config/site";

export function SiteHeader() {
  return (
    <header className="border-b border-zinc-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center px-4 py-4 sm:px-6 lg:px-8">
        <span className="text-sm font-semibold tracking-tight text-zinc-950 sm:text-base">
          {siteConfig.name}
        </span>
      </div>
    </header>
  );
}
