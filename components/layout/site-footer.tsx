import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto flex w-full max-w-5xl px-4 py-4 sm:px-6 lg:px-8">
        <p className="text-xs text-zinc-500 sm:text-sm">
          {siteConfig.name} | Base inicial del sitio.
        </p>
      </div>
    </footer>
  );
}
