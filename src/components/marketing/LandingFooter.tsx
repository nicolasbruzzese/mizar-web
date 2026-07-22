import Image from "next/image";

export function LandingFooter() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="container-landing flex flex-col gap-8 px-5 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Image
              src="/brand/mizar-logo-white.png.png"
              alt="Mizar"
              width={1583}
              height={489}
              className="h-auto w-[132px]"
            />
            <p className="mt-3 text-sm text-teal-100">Emprender acompañado</p>
          </div>
          <p className="max-w-sm text-sm leading-6 text-teal-100">
            Prototipo sin cuentas reales, persistencia ni envío de datos.
          </p>
        </div>
        <div className="border-t border-white/10 pt-5 text-xs leading-5 text-teal-100/80">
          Proyecto académico desarrollado como prototipo de acompañamiento para emprendedores.
        </div>
      </div>
    </footer>
  );
}
