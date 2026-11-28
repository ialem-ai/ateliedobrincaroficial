import type { Metadata } from 'next'
import Image from 'next/image'
import { Reveal } from '@/components/animations/reveal'
import { Container } from '@/components/ui/container'
import { wa } from '@/config/site'
import { clientes, waTexto } from '@/lib/content/copy'

/**
 * Área do cliente. Lista de serviços para famílias e equipe; cresce por
 * `clientes.itens` em copy.ts. Só links: nada de login nem dado de família aqui.
 * noindex e fora do sitemap: é para quem já é cliente.
 */
export const metadata: Metadata = {
  title: clientes.titulo,
  description: clientes.frase,
  robots: { index: false, follow: true },
  alternates: { canonical: '/clientes' },
}

export default function ClientesPage() {
  return (
    <section className="py-12 md:py-20">
      <Container>
        <div className="mx-auto max-w-[680px]">
          <h1 className="text-h1">{clientes.titulo}</h1>
          <p className="mt-4 max-w-[40ch] text-[var(--color-ink-soft)] text-lg">{clientes.frase}</p>

          <ul className="mt-10 flex flex-col gap-5">
            {clientes.itens.map((item, i) => (
              <Reveal as="li" key={item.titulo} delay={i * 0.05}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta={`clientes-${i + 1}`}
                  className="group flex flex-col gap-3 rounded-[var(--radius-card)] bg-white p-5 shadow-[0_4px_0_var(--color-rule)] transition-transform active:translate-y-[3px] md:p-7"
                >
                  <div className="flex items-center gap-4">
                    <Image
                      src={item.imagem}
                      alt=""
                      width={80}
                      height={80}
                      className="size-16 shrink-0 rounded-[22%] shadow-[0_3px_0_var(--color-rule)] transition-transform duration-300 group-hover:scale-[1.04] md:size-20"
                    />
                    <h2 className="text-[1.45rem] leading-[1.05] md:text-[1.75rem]">
                      {item.titulo}
                    </h2>
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="text-[var(--color-ink-soft)] text-lg leading-snug">
                      {item.texto}
                    </p>
                    <p className="text-[var(--color-ink-soft)] text-sm leading-snug">{item.dica}</p>
                    <span className="mt-1 font-extrabold text-[var(--color-violeta)]">
                      {item.acao}
                      <span
                        aria-hidden
                        className="ml-1 inline-block transition-transform group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </ul>

          <p className="mt-10 text-[var(--color-ink-soft)]">
            {clientes.ajuda.texto}{' '}
            <a
              href={wa(waTexto.clientes)}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="clientes-ajuda"
              className="font-bold text-[var(--color-violeta)] underline underline-offset-4"
            >
              {clientes.ajuda.acao}
            </a>
          </p>
        </div>
      </Container>
    </section>
  )
}
