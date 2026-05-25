export default function PainelAprovacaoBB() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <header className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
          <h1 className="text-4xl font-black mb-2">
            Painel da Aprovação BB
          </h1>

          <p className="text-zinc-400 text-lg">
            Plataforma inteligente de simulados CESGRANRIO com IA.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-zinc-900 rounded-3xl p-5 border border-zinc-800">
            <div className="text-zinc-400 text-sm mb-2">
              Chance de Aprovação
            </div>

            <div className="text-4xl font-black text-emerald-400">
              74%
            </div>
          </div>

          <div className="bg-zinc-900 rounded-3xl p-5 border border-zinc-800">
            <div className="text-zinc-400 text-sm mb-2">
              Simulados Realizados
            </div>

            <div className="text-4xl font-black">
              18
            </div>
          </div>

          <div className="bg-zinc-900 rounded-3xl p-5 border border-zinc-800">
            <div className="text-zinc-400 text-sm mb-2">
              Média Geral
            </div>

            <div className="text-4xl font-black text-yellow-400">
              81%
            </div>
          </div>

          <div className="bg-zinc-900 rounded-3xl p-5 border border-zinc-800">
            <div className="text-zinc-400 text-sm mb-2">
              Matéria Mais Forte
            </div>

            <div className="text-2xl font-black text-cyan-400">
              Bancários
            </div>
          </div>
        </section>

        <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
          <h2 className="text-2xl font-black mb-4">
            Gerador Inteligente de Simulados
          </h2>

          <div className="space-y-4">
            <textarea
              placeholder="Ex: Simulado de conhecimentos bancários sobre CMN com 10 questões difíceis"
              className="w-full min-h-[120px] bg-zinc-950 border border-zinc-800 rounded-2xl p-4 outline-none focus:border-emerald-500"
            />

            <div className="bg-zinc-950 border border-dashed border-zinc-700 rounded-2xl p-5">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-bold text-lg mb-1">
                    Upload de Apostila PDF
                  </h3>

                  <p className="text-zinc-400 text-sm">
                    Gere simulados automaticamente com base na apostila enviada.
                  </p>
                </div>

                <input
                  type="file"
                  accept="application/pdf"
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl p-3"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <button className="bg-emerald-500 hover:bg-emerald-400 text-black font-black px-6 py-4 rounded-2xl transition-all">
                Gerar Simulado
              </button>

              <button className="bg-zinc-800 hover:bg-zinc-700 font-black px-6 py-4 rounded-2xl transition-all">
                Registrar Simulado Externo
              </button>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="text-zinc-400 text-sm">
                  Modo CESGRANRIO Inteligente
                </div>

                <h2 className="text-2xl font-black">
                  Simulado Adaptativo
                </h2>
              </div>

              <div className="bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full font-bold">
                IA Ativa
              </div>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 space-y-6">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-black text-xl">
                    Questão 1
                  </h3>

                  <div className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-sm font-bold">
                    Média
                  </div>
                </div>

                <p className="text-lg mb-6">
                  O Conselho Monetário Nacional possui como principal finalidade:
                </p>

                <div className="space-y-3">
                  {['Executar política fiscal', 'Formular política monetária', 'Emitir ações privadas', 'Regular partidos políticos', 'Administrar seguradoras'].map((alternativa, index) => (
                    <div
                      key={index}
                      className="flex gap-3 items-center"
                    >
                      <button className="w-14 h-14 rounded-2xl border border-zinc-700 bg-zinc-900 hover:border-red-500 font-black">
                        ✂
                      </button>

                      <button className="flex-1 text-left bg-zinc-900 border border-zinc-800 hover:border-emerald-500 rounded-2xl p-4 transition-all">
                        {String.fromCharCode(65 + index)}) {alternativa}
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex gap-4">
                  <button className="bg-yellow-500 hover:bg-yellow-400 text-black font-black px-6 py-4 rounded-2xl transition-all">
                    Confirmar Resposta
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button className="bg-emerald-500 hover:bg-emerald-400 text-black font-black px-8 py-4 rounded-2xl transition-all text-lg">
                Finalizar Simulado
              </button>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <h2 className="text-2xl font-black mb-5">
              Desempenho por Matéria
            </h2>

            <div className="space-y-4">
              {[
                ['Conhecimentos Bancários', '88%'],
                ['Vendas e Negociação', '79%'],
                ['Português', '74%'],
                ['Matemática Financeira', '69%'],
                ['Informática', '81%'],
              ].map(([materia, desempenho]) => (
                <div
                  key={materia}
                  className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 flex items-center justify-between"
                >
                  <span className="font-semibold">
                    {materia}
                  </span>

                  <span className="font-black text-xl text-emerald-400">
                    {desempenho}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <h2 className="text-2xl font-black mb-5">
              Próximas Evoluções
            </h2>

            <div className="space-y-3 text-zinc-300">
              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4">
                Revisão inteligente baseada em erros
              </div>

              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4">
                IA contextual com apostilas PDF
              </div>

              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4">
                Probabilidade real de aprovação
              </div>

              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4">
                Cronômetro estilo CESGRANRIO
              </div>

              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4">
                Sincronização Android + Windows
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
