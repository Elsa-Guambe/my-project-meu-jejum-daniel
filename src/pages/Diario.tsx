
import { useEffect, useState } from 'react'

type Entrada = {
  id: number
  data: string
  versiculo: string
  reflexao: string
  oracao: string
}

function Diario() {
  const [entradas, setEntradas] = useState<Entrada[]>(() => {
    const guardadas = localStorage.getItem('jejum-diario')
    return guardadas ? JSON.parse(guardadas) : []
  })

  const [versiculo, setVersiculo] = useState('')
  const [reflexao, setReflexao] = useState('')
  const [oracao, setOracao] = useState('')

  useEffect(() => {
    localStorage.setItem('jejum-diario', JSON.stringify(entradas))
  }, [entradas])

  function guardarEntrada() {
    if (!versiculo.trim() && !reflexao.trim() && !oracao.trim()) {
      alert('Preenche pelo menos um campo antes de guardar.')
      return
    }

    const novaEntrada: Entrada = {
      id: Date.now(),
      data: new Date().toLocaleDateString('pt-PT'),
      versiculo,
      reflexao,
      oracao,
    }

    setEntradas((anterior) => [novaEntrada, ...anterior])

    setVersiculo('')
    setReflexao('')
    setOracao('')
  }

  function eliminarEntrada(id: number) {
    setEntradas((anterior) =>
      anterior.filter((entrada) => entrada.id !== id)
    )
  }

  return (
    <main className="diario-page">

      <header className="diario-header">
        <span className="etiqueta">A MINHA JORNADA</span>
        <h1>Diário espiritual</h1>
        <p>Um espaço para registar a tua caminhada com Deus.</p>
      </header>

      <section className="diario-formulario">
        <span className="etiqueta">O MEU MOMENTO COM DEUS</span>
        <h2>Nova reflexão</h2>

        <label>Versículo bíblico</label>
        <input
          type="text"
          value={versiculo}
          onChange={(e) => setVersiculo(e.target.value)}
          placeholder="Ex.: Daniel 6:10"
        />

        <label>O que Deus me ensinou hoje?</label>
        <textarea
          value={reflexao}
          onChange={(e) => setReflexao(e.target.value)}
          placeholder="Regista a tua reflexão..."
          rows={5}
        />

        <label>A minha oração</label>
        <textarea
          value={oracao}
          onChange={(e) => setOracao(e.target.value)}
          placeholder="Escreve a tua oração..."
          rows={4}
        />

        <button type="button" onClick={guardarEntrada}>
          Guardar reflexão
        </button>
      </section>

      <section className="diario-historico">
        <span className="etiqueta">A MINHA CAMINHADA</span>
        <h2>Reflexões anteriores</h2>

        {entradas.length === 0 ? (
          <p className="diario-vazio">
            Ainda não tens reflexões guardadas.
          </p>
        ) : (
          entradas.map((entrada) => (
            <article key={entrada.id} className="entrada-diario">
              <div className="entrada-cabecalho">
                <span>{entrada.data}</span>
                <button
                  type="button"
                  onClick={() => eliminarEntrada(entrada.id)}
                >
                  Eliminar
                </button>
              </div>

              {entrada.versiculo && (
                <>
                  <h3>Versículo bíblico</h3>
                  <p>{entrada.versiculo}</p>
                </>
              )}

              {entrada.reflexao && (
                <>
                  <h3>Minha reflexão</h3>
                  <p>{entrada.reflexao}</p>
                </>
              )}

              {entrada.oracao && (
                <>
                  <h3>Minha oração</h3>
                  <p>{entrada.oracao}</p>
                </>
              )}
            </article>
          ))
        )}
      </section>

    </main>
  )
}

export default Diario
