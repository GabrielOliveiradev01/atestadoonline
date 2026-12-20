import type { TipoLaudo } from '../types'

export type TipoLaudoOption = {
  value: TipoLaudo
  label: string
  texto: string
}

/** Tipos de laudo com texto pronto — o usuário escolhe ao preencher. */
export const LAUDO_TIPOS: TipoLaudoOption[] = [
  {
    value: 'aptidao_piscina_sauna',
    label: 'Aptidão para piscina e sauna',
    texto:
      'Atesto que o(a) paciente supracitado(a), encontra-se em bom estado de saúde e apto(a) para frequentar piscina e sauna comunitárias, sem restrições.',
  },
  {
    value: 'aptidao_fisica',
    label: 'Aptidão para atividade física',
    texto:
      'Atesto que o(a) paciente supracitado(a) encontra-se em bom estado de saúde e apto(a) à prática de atividades físicas, sem restrições.',
  },
  {
    value: 'aptidao_trabalho',
    label: 'Aptidão para o trabalho',
    texto:
      'Atesto que o(a) paciente supracitado(a) encontra-se em bom estado de saúde e apto(a) para o exercício de suas atividades laborais, sem restrições.',
  },
  {
    value: 'personalizado',
    label: 'Texto personalizado',
    texto: '',
  },
]

export function textoPadraoLaudo(tipo: TipoLaudo): string {
  return LAUDO_TIPOS.find((t) => t.value === tipo)?.texto ?? ''
}
