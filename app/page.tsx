import { ModuleRenderer } from "@/components/modules/module-renderer";
import { homeModules } from "@/config/modules";

export default function HomePage() {
  const enabledModules = homeModules.filter((module) => module.enabled);

  return (
    <div className="w-full space-y-4 sm:space-y-5">
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">
            Terminal Financiera
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
            Vista inicial modular
          </h1>
          <p className="max-w-2xl text-sm leading-7 text-zinc-600 sm:text-base">
            Home renderizado desde configuracion local con modulos activos y
            datos hardcoded para la etapa base.
          </p>
        </div>
      </section>

      <div className="space-y-4 sm:space-y-5">
        {enabledModules.map((module) => (
          <ModuleRenderer key={module.id} module={module} />
        ))}
      </div>
    </div>
  );
}
