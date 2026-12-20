import { formatDateParts } from './format'

/** Gera um código de validação único (formato semelhante a UUID) sem usar banco. */
export function gerarCodigoValidacao(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  const rand = (n: number) => Math.floor(Math.random() * n).toString(16).padStart(2, '0')
  const bloco = (len: number) => Array.from({ length: len }, () => rand(256)).join('')
  return `${bloco(4)}-${bloco(2)}-${bloco(2)}-${bloco(2)}-${bloco(6)}`
}

/** Converte "2023-11-15T12:30" em "15/11/2023 12:30". */
export function formatDataHoraGeracao(valor: string): string {
  if (!valor) return ''
  const [data, hora = ''] = valor.split('T')
  const { d, m, y } = formatDateParts(data)
  return `${d}/${m}/${y}${hora ? ` ${hora.slice(0, 5)}` : ''}`
}

/** Validade de um ano a partir da data de geração: "15/11/2024 (um ano)". */
export function validadeUmAno(valor: string): string {
  if (!valor) return ''
  const data = valor.split('T')[0]
  const [y, m, d] = data.split('-')
  const ano = Number(y) + 1
  if (!y || !m || !d || Number.isNaN(ano)) return ''
  return `${d}/${m}/${ano} (um ano)`
}

/** URL de validação que vai dentro do QR Code do laudo. */
export function validacaoUrlLaudo(codigo: string): string {
  const base = (import.meta.env.VITE_VALIDACAO_URL || 'https://validar.amasaude.org').replace(/\/$/, '')
  return `${base}/validacao?codigo=${encodeURIComponent(codigo)}`
}
