
export const actividades = [
  {
    id: 'oracao',
    titulo: 'Fiz a minha oração diária',
    descricao: 'Separei um momento para falar com Deus.',
  },
  {
    id: 'biblia',
    titulo: 'Li a passagem bíblica',
    descricao: 'Dediquei tempo à leitura da Palavra.',
  },
  {
    id: 'meditacao',
    titulo: 'Reservei tempo para meditar',
    descricao: 'Reflecti sobre a mensagem do dia.',
  },
  {
    id: 'aprendizagem',
    titulo: 'Registei o que aprendi',
    descricao: 'Anotei aquilo que Deus me ensinou.',
  },
  {
    id: 'proposito',
    titulo: 'Cumpri o propósito do jejum',
    descricao: 'Procurei manter o meu compromisso espiritual.',
  },
]

export type DadosChecklist = {
  [dia: number]: {
    concluidas: string[]
    reflexao: string
  }
}

export { leituras } from './Leitura'
