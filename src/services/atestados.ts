import type { AtestadoData, LaudoData } from '../types'
import { generateProtocolo, generateProtocoloLaudo } from '../utils/format'
import { isSupabaseConfigured, supabase } from '../lib/supabase'
import type { AtestadoInsert, AtestadoRow } from '../lib/database.types'

function toNull(value: string): string | null {
  const v = value.trim()
  return v ? v : null
}

function toInsert(data: AtestadoData, protocolo: string): AtestadoInsert {
  return {
    protocolo,
    unidade_nome: data.unidadeNome.trim(),
    unidade_cep: toNull(data.unidadeCep),
    unidade_telefone: toNull(data.unidadeTelefone),
    unidade_endereco: toNull(data.unidadeEndereco),
    unidade_parceiro: toNull(data.unidadeParceiro),
    paciente_nome: data.pacienteNome.trim(),
    paciente_documento: data.pacienteDocumento.trim(),
    data_atendimento_inicio: toNull(data.dataAtendimentoInicio),
    hora_atendimento_inicio: toNull(data.horaAtendimentoInicio),
    data_atendimento_fim: toNull(data.dataAtendimentoFim),
    hora_atendimento_fim: toNull(data.horaAtendimentoFim),
    tipo_recomendacao: data.tipoRecomendacao,
    dias_afastamento: Number(data.diasAfastamento) || 1,
    acompanhante_nome: toNull(data.acompanhanteNome),
    data_internacao: toNull(data.dataInternacao),
    cid: toNull(data.cid),
    diagnostico: toNull(data.diagnostico),
    autoriza_cid: data.autorizaCid,
    data_emissao: data.dataEmissao,
    local_emissao: toNull(data.localEmissao),
    tipo_profissional: data.tipoProfissional,
    profissional_nome: data.profissionalNome.trim(),
    conselho_numero: data.conselhoNumero.trim(),
    conselho_uf: data.conselhoUf,
  }
}

export type SaveResult = {
  ok: boolean
  protocolo: string
  row?: AtestadoRow
  offline?: boolean
  error?: string
}

export async function salvarAtestado(data: AtestadoData): Promise<SaveResult> {
  const protocolo = generateProtocolo()

  if (!isSupabaseConfigured || !supabase) {
    return {
      ok: true,
      protocolo,
      offline: true,
      error: 'Supabase não configurado. Atestado gerado só localmente.',
    }
  }

  const payload = toInsert(data, protocolo)
  const { data: row, error } = await supabase
    .from('atestados')
    .insert(payload)
    .select()
    .single()

  if (error) {
    return {
      ok: false,
      protocolo,
      error: error.message,
    }
  }

  return { ok: true, protocolo, row: row as AtestadoRow }
}

export async function buscarPorProtocolo(protocolo: string): Promise<AtestadoRow | null> {
  if (!supabase) return null
  const { data, error } = await supabase
    .from('atestados')
    .select('*')
    .eq('protocolo', protocolo)
    .maybeSingle()

  if (error) throw new Error(error.message)
  return data as AtestadoRow | null
}

function toInsertLaudo(data: LaudoData, protocolo: string): AtestadoInsert {
  const [dataParte = '', horaParte = ''] = (data.dataGeracao || '').split('T')
  return {
    protocolo,
    // Reaproveita as colunas do emitente como "unidade" do laudo.
    unidade_nome: data.emitenteNome.trim(),
    unidade_cep: null,
    unidade_telefone: toNull(data.emitenteTelefone),
    unidade_endereco: toNull(data.emitenteEndereco),
    unidade_parceiro: null,
    paciente_nome: data.pacienteNome.trim(),
    // Laudo não tem documento do paciente — guarda o código de validação aqui.
    paciente_documento: data.codigoValidacao,
    data_atendimento_inicio: null,
    hora_atendimento_inicio: toNull(horaParte),
    data_atendimento_fim: null,
    hora_atendimento_fim: null,
    tipo_recomendacao: 'sem_afastamento',
    dias_afastamento: 1,
    // Guarda o tipo do laudo em coluna de texto livre.
    acompanhante_nome: data.tipoLaudo,
    data_internacao: null,
    cid: null,
    diagnostico: data.textoLaudo.trim(),
    autoriza_cid: true,
    data_emissao: dataParte || new Date().toISOString().slice(0, 10),
    local_emissao: toNull(data.emitenteEndereco),
    tipo_profissional: 'medico',
    profissional_nome: data.emitenteNome.trim(),
    conselho_numero: data.emitenteCrm.trim(),
    conselho_uf: 'SP',
  }
}

export type SaveLaudoResult = {
  ok: boolean
  protocolo: string
  row?: AtestadoRow
  offline?: boolean
  error?: string
}

/**
 * Salva o Laudo Médico na MESMA tabela do atestado (`public.atestados`),
 * no mesmo processo do atestado de afastamento, e devolve o protocolo (LD-...).
 */
export async function salvarLaudo(data: LaudoData): Promise<SaveLaudoResult> {
  const protocolo = generateProtocoloLaudo()

  if (!isSupabaseConfigured || !supabase) {
    return {
      ok: true,
      protocolo,
      offline: true,
      error: 'Supabase não configurado. Laudo gerado só localmente.',
    }
  }

  const payload = toInsertLaudo(data, protocolo)
  const { data: row, error } = await supabase
    .from('atestados')
    .insert(payload)
    .select()
    .single()

  if (error) {
    return { ok: false, protocolo, error: error.message }
  }

  return { ok: true, protocolo, row: row as AtestadoRow }
}
