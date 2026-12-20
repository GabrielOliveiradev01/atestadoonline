import { formatDateParts } from './format'

/** Data/hora local atual no formato "AAAA-MM-DDTHH:MM" (sem timezone). */
export function agoraLocalISO(): string {
  const agora = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return (
    `${agora.getFullYear()}-${pad(agora.getMonth() + 1)}-${pad(agora.getDate())}` +
    `T${pad(agora.getHours())}:${pad(agora.getMinutes())}`
  )
}

/**
 * Gera um código de validação único (formato semelhante a UUID) sem usar banco.
 *
 * Importante: NÃO usar `crypto.randomUUID()` — no iOS/Safari (WebKit) ele existe
 * mas lança `TypeError: The string did not match the expected pattern` fora de
 * contexto seguro. Usamos `getRandomValues` (disponível também em HTTP) com
 * fallback para `Math.random`, garantindo que a função nunca lance.
 */
export function gerarCodigoValidacao(): string {
  const byte = () => Math.floor(Math.random() * 256)

  let bytes: () => number = byte
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      const buf = new Uint8Array(16)
      crypto.getRandomValues(buf)
      let i = 0
      bytes = () => buf[i++ % buf.length]
    }
  } catch {
    bytes = byte
  }

  const hex = (n: number) => n.toString(16).padStart(2, '0')
  const bloco = (len: number) =>
    Array.from({ length: len }, () => hex(bytes())).join('')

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

/** URL de validação (mesma rota do validador do atestado) usada no QR Code do laudo. */
export function validacaoUrlLaudo(protocolo: string): string {
  const base = (import.meta.env.VITE_VALIDACAO_URL || 'https://validar.amasaude.org').replace(/\/$/, '')
  return `${base}/validacao/api/${encodeURIComponent(protocolo)}`
}
