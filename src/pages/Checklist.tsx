
 import { useEffect, useState } from 'react'
import { actividades, type DadosChecklist } from '../data'


function Checklist() {
  const [diaSelecionado, setDiaSelecionado] = useState(1)

  const [dados, setDados] = useState<DadosChecklist>(() => {
    const guardados = localStorage.getItem('jejum-checklist')
    return guardados ? JSON.parse(guardados) : {}
  })

  // Guardar automaticamente os dados
  useEffect(() => {
    localStorage.setItem('jejum-checklist', JSON.stringify(dados))
  }, [dados])

  const dadosDoDia = dados[diaSelecionado] || {
    concluidas: [],
    reflexao: '',
  }

  // Calcular o progresso do dia
  const totalConcluidas = dadosDoDia.concluidas.length

  const percentagem = Math.round(
    (totalConcluidas / actividades.length) * 100
  )

  // Marcar ou desmarcar uma actividade
  function alternarAtividade(id: string) {
    setDados((anterior) => {
      const diaActual = anterior[diaSelecionado] || {
        concluidas: [],
        reflexao: '',
      }

      const jaConcluida = diaActual.concluidas.includes(id)

      const novasConcluidas = jaConcluida
        ? diaActual.concluidas.filter((item) => item !== id)
        : [...diaActual.concluidas, id]

      return {
        ...anterior,
        [diaSelecionado]: {
          ...diaActual,
          concluidas: novasConcluidas,
        },
      }
    })
  }

  // Guardar reflexão do dia
  function actualizarReflexao(valor: string) {
    setDados((anterior) => ({
      ...anterior,
      [diaSelecionado]: {
        ...(anterior[diaSelecionado] || {
          concluidas: [],
          reflexao: '',
        }),
        reflexao: valor,
      },
    }))
  }

  return (
    <main className="checklist-page">

      <header className="checklist-header">
        <span className="etiqueta">A MINHA JORNADA</span>
        <h1>Checklist diária</h1>
        <p>
          Cada pequeno compromisso fortalece a tua caminhada
          espiritual.
        </p>
      </header>

      <section className="selecao-dias">
        <h2>Escolhe o teu dia</h2>

        <div className="dias-checklist">
          {Array.from({ length: 21 }, (_, index) => {
            const dia = index + 1
            const concluidas = dados[dia]?.concluidas.length || 0
            const completo = concluidas === actividades.length

            return (
              <button
                key={dia}
                type="button"
                className={`dia-botao ${
                  diaSelecionado === dia ? 'dia-activo' : ''
                }`}
                onClick={() => setDiaSelecionado(dia)}
              >
                <span>Dia {dia}</span>
                {completo && <span>✓</span>}
              </button>
            )
          })}
        </div>
      </section>

      <section className="progresso-checklist">
        <div className="progresso-info">
          <div>
            <span className="etiqueta">O MEU PROGRESSO</span>
            <h2>Dia {diaSelecionado}</h2>
          </div>

          <strong>{percentagem}%</strong>
        </div>

        <div className="barra-progresso">
          <div
            className="barra-preenchida"
            style={{ width: `${percentagem}%` }}
          />
        </div>

        <p>
          {totalConcluidas} de {actividades.length} actividades concluídas.
        </p>
      </section>

      <section className="lista-actividades">
        <span className="etiqueta">O MEU COMPROMISSO DIÁRIO</span>
        <h2>As minhas actividades</h2>

        {actividades.map((actividade) => {
          const concluida = dadosDoDia.concluidas.includes(
            actividade.id
          )

          return (
            <label
              key={actividade.id}
              className={`actividade-item ${
                concluida ? 'actividade-concluida' : ''
              }`}
            >
              <input
                type="checkbox"
                checked={concluida}
                onChange={() => alternarAtividade(actividade.id)}
              />

              <div>
                <h3>{actividade.titulo}</h3>
                <p>{actividade.descricao}</p>
              </div>

              {concluida && <span>✓</span>}
            </label>
          )
        })}
      </section>

      <section className="reflexao-checklist">
        <span className="etiqueta">MOMENTO DE REFLEXÃO</span>
        <h2>O que aprendi hoje?</h2>

        <textarea
          value={dadosDoDia.reflexao}
          onChange={(e) => actualizarReflexao(e.target.value)}
          placeholder="Escreve aqui a tua reflexão, uma oração ou aquilo que Deus falou ao teu coração..."
          rows={5}
        />

        <p>
          A tua reflexão é guardada automaticamente.
        </p>
      </section>

    </main>
  )
}

export default Checklist
