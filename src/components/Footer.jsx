import React from 'react';
import { Mail, Heart, Phone, MessageCircle } from 'lucide-react';

export default function Footer({ onOpenLgpd }) {
  return (
    <footer className="relative bg-[#203243] pt-16 pb-12 text-white border-t-4 border-[#F6C343]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 text-center md:grid-cols-3 md:text-left">
        {/* Direitos e Dados */}
        <div className="order-2 text-sm text-white/80 md:order-1 font-nunito">
          <p className="font-quicksand font-black text-lg text-white mb-1">
            Escola Borboletinha Encantada & Colégio Estrutura
          </p>
          <p className="text-xs text-white/70">
            Educação Infantil (Maternal 1 ao 2º Período) • Ensino Fundamental (1º ao 5º Ano)
          </p>
          <p className="text-xs text-white/70 mt-1 font-semibold">
            📍 Rua Dr. Euvaldo Lodi, 131 - Borboleta, Juiz de Fora — MG
          </p>
          <p className="text-xs text-white/50 mt-1">
            Robótica • Inglês • Capoeira • Balé • Nossa Hortinha
          </p>

          <div className="mt-4 flex flex-col gap-2">
            <a
              href="mailto:contato@borboletinhaencantada.com.br"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#F6C343] hover:underline"
            >
              <Mail className="h-4 w-4" /> contato@borboletinhaencantada.com.br
            </a>
            <a
              href="tel:+553232137821"
              className="inline-flex items-center justify-center md:justify-start gap-2 text-xs font-bold text-[#cee5ff] hover:underline"
            >
              <Phone className="h-4 w-4" /> Fixo: (32) 3213-7821
            </a>
            <a
              href="https://wa.me/5532988044966?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20as%20matr%C3%ADculas%202027."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center md:justify-start gap-2 text-xs font-bold text-[#6EE7B7] hover:underline"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp: (32) 98804-4966
            </a>
            <a
              href="https://www.instagram.com/borboletinhaencantada/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center md:justify-start gap-2 text-xs font-bold text-[#F9A8D4] hover:underline"
            >
              <svg className="h-4 w-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg> Instagram: @borboletinhaencantada
            </a>
          </div>
        </div>

        {/* Logo Central Vibrante */}
        <div className="order-1 mx-auto text-center md:order-2">
          <div className="relative inline-block mb-3">
            <img
              src="./logo.png"
              alt="Logo Borboletinha Encantada e Colégio Estrutura"
              className="h-28 w-auto mx-auto object-contain drop-shadow-md hover:scale-105 transition-transform"
            />
          </div>
          <div className="flex flex-col items-center justify-center gap-1">
            <p className="text-[11px] text-white/70 italic mt-1 font-medium">
              “Aqui, cada passinho vira um grande voo de descobertas.”
            </p>
          </div>
        </div>

        {/* Horários e Mensagem de Amor */}
        <div className="order-3 flex flex-col items-center justify-center md:items-end font-nunito text-xs text-white/80">
          <div className="rounded-2xl bg-white/10 p-4 border border-white/15 text-center md:text-right">
            <p className="font-quicksand font-black text-sm text-[#F6C343] mb-1">⏰ Turnos & Atendimento</p>
            <p>Educação Infantil: Manhã e Tarde</p>
            <p>Ensino Fundamental: Manhã e Tarde</p>
            <p className="text-[#cee5ff] font-bold">Horário Parcial e Integral com Horário Flexível</p>
          </div>

          <p className="mt-4 flex items-center gap-1.5 text-xs text-white/70">
            Estrutura para crescer com <Heart className="h-4 w-4 text-[#E63946] fill-[#E63946]" /> Valores para a vida.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 px-5 pt-6 text-center flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs leading-relaxed text-white/70 font-nunito">
          Escola Borboletinha Encantada e Colégio Estrutura — Todos os direitos reservados. Juiz de Fora - MG.
        </p>
        {onOpenLgpd && (
          <button
            type="button"
            onClick={onOpenLgpd}
            className="text-xs font-bold text-[#F6C343] hover:underline shrink-0"
          >
            Política de Privacidade (LGPD)
          </button>
        )}
      </div>
    </footer>
  );
}
