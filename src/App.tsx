
import { useState } from 'react'
import { leituras } from './data/Leitura'
import Checklist from './pages/Checklist'
import Diario from './pages/Diario'
import Oracoes from './pages/Oracaoes'
import Inicio from './pages/Inicio'
import Progresso from './pages/Progresso'
import './App.css'

// Tipos de secções disponíveis
type Secao =
  | 'inicio'
  | 'calendario'
  | 'checklist'
  | 'diario'
  | 'oracoes'
  | 'progresso'

function App() {

  // Guarda a secção actualmente seleccionada
  const [secao, setSecao] = useState<Secao>('inicio')

  // Guarda o dia seleccionado no calendário
  const [diaSelecionado, setDiaSelecionado] = useState(1)

  // Lista das opções do menu
  const menu: { id: Secao; nome: string }[] = [
    { id: 'inicio', nome: 'Início' },
    { id: 'calendario', nome: 'Calendário' },
    { id: 'checklist', nome: 'Checklist diário' },
    { id: 'diario', nome: 'Diário espiritual' },
    { id: 'oracoes', nome: 'Mural de orações' },
    { id: 'progresso', nome: 'Meu progresso' },
  ]

  return (
    <div className="aplicacao">

      <aside className="menu-lateral">
        <h2>Meu Jejum</h2>

        <p>A MINHA JORNADA</p>

        <nav>
          {menu.map((item) => (
            <button
              key={item.id}
              className={secao === item.id ? 'menu-item ativo' : 'menu-item'}
              onClick={() => setSecao(item.id)}
            >
              {item.nome}
            </button>
          ))}
        </nav>

        <div className="menu-rodape">
          <p>11 — 31 Dezembro 2026</p>
          <small>21 dias de consagração</small>
        </div>
      </aside>

      <main className="conteudo">
        {/* PÁGINA INICIAL */}
        {secao === 'inicio' && (
          <Inicio onComecar={() => setSecao('calendario')} />
        )}

        {/* CALENDÁRIO DOS 21 DIAS */}
        {secao === 'calendario' && (
          <section className="calendario-pagina">

            <div className="calendario-cabecalho">
              <p className="etiqueta">A MINHA JORNADA</p>
              <h1>Calendário dos 21 dias</h1>
              <p>11 a 31 de Dezembro de 2026</p>
            </div>

            <div className="dias-calendario">
              {leituras.map((leitura) => (
                <button
                  key={leitura.dia}
                  className={
                    diaSelecionado === leitura.dia
                      ? 'dia-card selecionado'
                      : 'dia-card'
                  }
                  onClick={() => setDiaSelecionado(leitura.dia)}
                >
                  <span>Dia {leitura.dia}</span>
                  <strong>{leitura.data}</strong>
                </button>
              ))}
            </div>

            <div className="leitura-detalhe">
              {leituras
                .filter((leitura) => leitura.dia === diaSelecionado)
                .map((leitura) => (
                  <div key={leitura.dia}>

                    <p className="etiqueta">
                      LEITURA DO DIA {leitura.dia}
                    </p>

                    <h2>{leitura.tema}</h2>

                    <div className="passagem-biblica">
                      <span>PASSAGEM BÍBLICA</span>
                      <h3>{leitura.passagem}</h3>
                    </div>

                    <div className="reflexao">
                      <span>REFLEXÃO DO DIA</span>
                      <p>{leitura.reflexao}</p>
                    </div>

                  </div>
                ))}
            </div>

          </section>
        )}

        {/* CHECKLIST */}
        {secao === 'checklist' && (
          <Checklist />
        )}

        {/* DIÁRIO */}
        {secao === 'diario' && <Diario />}

        {/* ORAÇÕES */}
        {secao === 'oracoes' && <Oracoes />}

        {/* PROGRESSO */}
        {secao === 'progresso' && <Progresso />}

      </main>
    </div>
  )
}

export default App

