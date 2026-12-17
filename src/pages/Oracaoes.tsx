
import { useEffect, useState } from 'react'

type Pedido = {
  id: number
  titulo: string
  descricao: string
  respondida: boolean
}

function Oracoes() {
  const [pedidos, setPedidos] = useState<Pedido[]>(() => {
    const guardados = localStorage.getItem('jejum-oracoes')
    return guardados ? JSON.parse(guardados) : []
  })

  const [titulo, setTitulo] = useState('')
  const [descricao, setDescricao] = useState('')

  useEffect(() => {
    localStorage.setItem('jejum-oracoes', JSON.stringify(pedidos))
  }, [pedidos])

  function adicionarPedido() {
    if (!titulo.trim() || !descricao.trim()) {
      alert('Preenche todos os campos.')
      return
    }

    const novoPedido: Pedido = {
      id: Date.now(),
      titulo,
      descricao,
      respondida: false,
    }

    setPedidos((anterior) => [novoPedido, ...anterior])
    setTitulo('')
    setDescricao('')
  }

  function alternarEstado(id: number) {
    setPedidos((anterior) =>
      anterior.map((pedido) =>
        pedido.id === id
          ? { ...pedido, respondida: !pedido.respondida }
          : pedido
      )
    )
  }

  function eliminarPedido(id: number) {
    setPedidos((anterior) =>
      anterior.filter((pedido) => pedido.id !== id)
    )
  }

  return (
    <main className="oracoes-page">

      <header>
        <span className="etiqueta">A MINHA JORNADA</span>
        <h1>Mural de orações</h1>
        <p>Apresenta os teus pedidos e regista as respostas de Deus.</p>
      </header>

      <section className="oracoes-formulario">
        <span className="etiqueta">MOMENTO DE ORAÇÃO</span>
        <h2>Novo pedido de oração</h2>

        <label>Assunto do pedido</label>
        <input
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Ex.: Família, saúde, estudos..."
        />

        <label>Descrição do pedido</label>
        <textarea
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          placeholder="Escreve aqui o teu pedido de oração..."
          rows={4}
        />

        <button type="button" onClick={adicionarPedido}>
          Adicionar pedido
        </button>
      </section>

      <section className="oracoes-lista">
        <span className="etiqueta">A MINHA LISTA</span>
        <h2>Os meus pedidos</h2>

        {pedidos.length === 0 ? (
          <p>Ainda não tens pedidos de oração registados.</p>
        ) : (
          pedidos.map((pedido) => (
            <article key={pedido.id} className="pedido-card">
              <h3>{pedido.titulo}</h3>
              <p>{pedido.descricao}</p>

              <span>
                {pedido.respondida ? 'Oração respondida' : 'Em oração'}
              </span>

              <div>
                <button
                  type="button"
                  onClick={() => alternarEstado(pedido.id)}
                >
                  {pedido.respondida
                    ? 'Marcar como em oração'
                    : 'Marcar como respondida'}
                </button>

                <button
                  type="button"
                  onClick={() => eliminarPedido(pedido.id)}
                >
                  Eliminar
                </button>
              </div>
            </article>
          ))
        )}
      </section>

    </main>
  )
}

export default Oracoes
