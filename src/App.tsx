import { useState } from "react";

export default function PainelAprovacaoBB() {
  const [started, setStarted] = useState(false);
  const [selected, setSelected] = useState(null);

  const alternativas = [
    "Executar política fiscal",
    "Formular política monetária",
    "Emitir ações privadas",
    "Regular partidos políticos",
    "Administrar seguradoras",
  ];

  function iniciarSimulado() {
    setStarted(true);
    setSelected(null);
  }

  function escolherAlternativa(index) {
    setSelected(index);
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* HEADER */}
        <header className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
          <h1 className="text-4xl font-black mb-2">
            Painel da Aprovação BB
          </h1>

          <p className="text-zinc-400 text-lg">
            Plataforma inteligente de simulados CESGRANRIO com IA.
          </p>
        </header>

        {/* PAINEL PRINCIPAL */}
        {!started ? (
          <>
            {/* STATS FIXAS */}
            <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-zinc-900 rounded-3xl p-5 border border-zinc-800">
                <div className="text-zinc-400 text-sm mb-2">
                  Chance de Aprovação
                </div>
                <div className="text-4xl font-black text-emerald-400">
                  0%
                </div>
              </div>

              <div className="bg-zinc-900 rounded-3xl p-5 border border-zinc-800">
                <div className="text-zinc-400 text-sm mb-2">
                  Simulados Realizados
                </div>
                <div className="text-4xl font-black">
                  0
                </div>
              </div>

              <div className="bg-zinc-900 rounded-3xl p-5 border border-zinc-800">
                <div className="text-zinc-400 text-sm mb-2">
                  Média Geral
                </div>
                <div className="text-4xl font-black text-yellow-400">
                  0%
                </div>
              </div>

              <div className="bg-zinc-900 rounded-3xl p-5 border border-zinc-800">
                <div className="text-zinc-400 text-sm mb-2">
                  Matéria Mais Forte
                </div>
                <div className="text-2xl font-black text-cyan-400">
                  --
                </div>
              </div>
            </section>

            {/* BOTÃO INICIAR */}
            <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 text-center">
              <h2 className="text-2xl font-black mb-4">
                Simulado Adaptativo
              </h2>

              <button
                onClick={iniciarSimulado}
                className="bg-emerald-500 hover:bg-emerald-400 text-black font-black px-8 py-4 rounded-2xl transition-all text-lg"
              >
                Iniciar Simulado
              </button>
            </section>
          </>
        ) : (
          /* SIMULADO */
          <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

            <div className="flex items-center justify-between mb-5">
              <h2 className="text-2xl font-black">
                Simulado Ativo
              </h2>

              <button
                onClick={() => setStarted(false)}
                className="bg-red-500 hover:bg-red-400 text-black font-black px-4 py-2 rounded-xl"
              >
                Sair
              </button>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 space-y-6">

              <h3 className="text-xl font-black">
                Questão 1
              </h3>

              <p className="text-lg">
                O Conselho Monetário Nacional possui como principal finalidade:
              </p>

              <div className="space-y-3">
                {alternativas.map((alt, index) => (
                  <button
                    key={index}
                    onClick={() => escolherAlternativa(index)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all font-semibold
                      ${selected === index
                        ? "border-emerald-500 bg-emerald-500/10"
                        : "border-zinc-800 bg-zinc-900 hover:border-emerald-500"
                      }`}
                  >
                    {String.fromCharCode(65 + index)}) {alt}
                  </button>
                ))}
              </div>

              <button
                className="mt-6 bg-yellow-500 hover:bg-yellow-400 text-black font-black px-6 py-4 rounded-2xl"
              >
                Confirmar Resposta
              </button>
            </div>
          </section>
        )}

      </div>
    </div>
  );
}