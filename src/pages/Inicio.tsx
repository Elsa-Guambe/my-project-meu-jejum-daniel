
type InicioProps = {
  onComecar: () => void
}

function Inicio({ onComecar }: InicioProps) {
  return (
    <main className="inicio-page">

      <section className="inicio-hero">
        <span className="etiqueta">21 DIAS DE CONSAGRAÇÃO</span>

        <h1>Meu Jejum de Daniel</h1>

        <h2>Um tempo para buscar a Deus.</h2>

        <p>
          Bem-vinda à tua jornada de 21 dias de oração,
          consagração e crescimento espiritual.
          Que cada dia seja uma oportunidade de fortalecer
          a tua comunhão com Deus.
        </p>

        <button type="button" onClick={onComecar}>
          Começar a minha jornada
        </button>
      </section>

      <section className="inicio-versiculo">
        <span className="etiqueta">PALAVRA PARA A JORNADA</span>

        <blockquote>
          "Aos que me honram, honrarei."
        </blockquote>

        <p>1 Samuel 2:30</p>
      </section>

      <section className="inicio-introducao">
        <span className="etiqueta">A MINHA CAMINHADA</span>

        <h2>21 dias mais perto de Deus</h2>

        <p>
          Durante esta jornada, dedica tempo à oração,
          à leitura da Bíblia e à meditação da Palavra.
          Regista as tuas experiências, acompanha o teu
          progresso e mantém o teu compromisso espiritual.
        </p>
      </section>

      <section className="inicio-cartoes">

        <article className="inicio-card">
          <span>01</span>
          <h3>Oração</h3>
          <p>Fortalece a tua comunhão com Deus diariamente.</p>
        </article>

        <article className="inicio-card">
          <span>02</span>
          <h3>Palavra</h3>
          <p>Alimenta o teu espírito através da leitura bíblica.</p>
        </article>

        <article className="inicio-card">
          <span>03</span>
          <h3>Consagração</h3>
          <p>Vive cada dia com dedicação e propósito.</p>
        </article>

      </section>

    </main>
  )
}

export default Inicio
