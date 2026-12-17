
import { useState } from 'react'
import type { DadosChecklist } from '../data'

const TOTAL_DIAS = 21
const TOTAL_ATIVIDADES = 5

function Progresso() {
  const [dados] = useState<DadosChecklist>(() => {
    const guardados = localStorage.getItem('jejum-checklist')
    return guardados ? JSON.parse(guardados) : {}
  })

  // Calcular todas as actividades concluídas
  const atividadesConcluidas = Object.values(dados).reduce(
    (total, dia) => total + dia.concluidas.length,
    0
  )

  // Calcular o total de actividades possíveis
  const totalAtividades = TOTAL_DIAS * TOTAL_ATIVIDADES

  // Calcular percentagem geral
  const percentagem = Math.round(
    (atividadesConcluidas / totalAtividades) * 100
  )

  // Calcular dias completamente concluídos
  const diasConcluidos = Array.from(
    { length: TOTAL_DIAS },
    (_, index) => index + 1
  ).filter(
    (dia) => dados[dia]?.concluidas.length === TOTAL_ATIVIDADES
  ).length

  // Calcular dias iniciados
  const diasIniciados = Object.values(dados).filter(
    (dia) => dia.concluidas.length > 0
  ).length

  return (
    <main className="progresso-page">

      <header className="progresso-header">
        <span className="etiqueta">A MINHA JORNADA</span>
        <h1>Meu progresso</h1>
        <p>
          Cada dia de dedicação é um passo na tua caminhada com Deus.
        </p>
      </header>

      <section className="progresso-geral">
        <span className="etiqueta">O MEU RESULTADO</span>

        <div className="progresso-percentagem">
          <h2>{percentagem}%</h2>
          <span>da jornada concluída</span>
        </div>

        <div className="barra-progresso">
          <div
            className="barra-preenchida"
            style={{ width: `${percentagem}%` }}
          />
        </div>

        <p>
          {atividadesConcluidas} de {totalAtividades} actividades
          realizadas.
        </p>
      </section>

      <section className="progresso-estatisticas">

        <article className="estatistica-card">
          <span className="etiqueta">DIAS CONCLUÍDOS</span>
          <h2>{diasConcluidos}</h2>
          <p>De 21 dias</p>
        </article>

        <article className="estatistica-card">
          <span className="etiqueta">DIAS INICIADOS</span>
          <h2>{diasIniciados}</h2>
          <p>Com actividades realizadas</p>
        </article>

        <article className="estatistica-card">
          <span className="etiqueta">ACTIVIDADES</span>
          <h2>{atividadesConcluidas}</h2>
          <p>De 105 actividades</p>
        </article>

      </section>

      <section className="progresso-dias">
        <span className="etiqueta">ACOMPANHAMENTO</span>
        <h2>Os meus 21 dias</h2>

        <div className="progresso-lista-dias">
          {Array.from({ length: TOTAL_DIAS }, (_, index) => {
            const dia = index + 1
            const concluidas = dados[dia]?.concluidas.length || 0
            const completo = concluidas === TOTAL_ATIVIDADES

            return (
              <div className="progresso-dia" key={dia}>
                <div>
                  <strong>Dia {dia}</strong>
                  <span>
                    {completo
                      ? 'Concluído'
                      : `${concluidas} de ${TOTAL_ATIVIDADES} actividades`}
                  </span>
                </div>

                <div className="dia-indicador">
                  {completo ? '✓' : `${Math.round(
                    (concluidas / TOTAL_ATIVIDADES) * 100
                  )}%`}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="mensagem-progresso">
        <span className="etiqueta">UMA PALAVRA DE INCENTIVO</span>
        <h2>Continua firme na tua jornada!</h2>
        <p>
          Não desistas. Cada momento dedicado à oração,
          à Palavra e à consagração fortalece a tua caminhada
          espiritual. O importante é permaneceres constante.
        </p>
        <span>Gálatas 6:9</span>
      </section>

    </main>
  )
}

export default Progresso
