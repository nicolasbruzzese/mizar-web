import { MessageCircle, ShieldCheck, Sparkles } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { Card, CardContent } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function MentorPreview() {
  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-24">
      <div className="container-landing grid items-center gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal className="order-2 lg:order-1">
          <Card className="mx-auto max-w-xl overflow-hidden shadow-[0_20px_55px_rgba(6,21,46,0.1)]">
            <div className="flex items-center gap-3 border-b border-border bg-background px-5 py-4">
              <div className="flex size-10 items-center justify-center rounded-full bg-navy-900 text-teal-500">
                <Sparkles aria-hidden="true" size={19} />
              </div>
              <div>
                <h3 className="font-heading text-base font-semibold text-navy-950">Mentor Mizar</h3>
                <p className="text-xs text-teal-700">Conoce tu perfil y tu progreso</p>
              </div>
            </div>
            <CardContent className="space-y-4 pt-5 sm:pt-6">
              <div className="ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-teal-700 px-4 py-3 text-sm leading-6 text-white">
                Me preocupa un pago a un proveedor.
              </div>
              <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-border bg-background px-4 py-3 text-sm leading-6 text-navy-900">
                Revisemos cuánto tenés disponible y cuándo entra tu próximo cobro. Así podemos decidir qué conviene hacer primero.
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-teal-50 px-3 py-2.5 text-xs text-teal-800">
                <MessageCircle aria-hidden="true" size={15} /> Orientación basada en la situación de tu negocio.
              </div>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={80} className="order-1 lg:order-2">
          <div className="max-w-lg">
            <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-navy-900 text-teal-500">
              <Sparkles aria-hidden="true" size={23} />
            </div>
            <SectionHeading
              eyebrow="Mentor Mizar"
              title="Una conversación con contexto, cuando la necesitás"
              description="Preguntale sobre una situación concreta y recibí orientación conectada con tu negocio, tu hoja de ruta y lo que venís aprendiendo."
            />
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-border bg-background p-4">
              <ShieldCheck aria-hidden="true" className="mt-0.5 shrink-0 text-teal-700" size={20} />
              <p className="text-sm leading-6 text-text-secondary">
                Mizar acompaña y orienta, pero no reemplaza el asesoramiento profesional cuando sea necesario.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
