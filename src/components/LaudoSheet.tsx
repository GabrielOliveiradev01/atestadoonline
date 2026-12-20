import { forwardRef } from 'react'
import type { LaudoData } from '../types'
import { formatDataHoraGeracao, validacaoUrlLaudo, validadeUmAno } from '../utils/laudo'
import './LaudoSheet.css'

type Props = {
  data: LaudoData
  qrUrl: string
}

export const LaudoSheet = forwardRef<HTMLElement, Props>(function LaudoSheet(
  { data, qrUrl },
  ref,
) {
  const geracao = formatDataHoraGeracao(data.dataGeracao)
  const validade = validadeUmAno(data.dataGeracao)
  const crmEmitente = data.emitenteCrm.trim()
  const urlValidacao = data.codigoValidacao ? validacaoUrlLaudo(data.codigoValidacao) : ''

  const qr = qrUrl ? (
    <img src={qrUrl} alt="" className="laudo__qr" />
  ) : (
    <div className="laudo__qr laudo__qr--placeholder" />
  )

  return (
    <article className="laudo" ref={ref}>
      <h1 className="laudo__title">LAUDO MÉDICO</h1>

      <table className="laudo__emitente">
        <thead>
          <tr>
            <th colSpan={2}>IDENTIFICAÇÃO DO EMITENTE</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="laudo__emitente-label">CRM:</td>
            <td>{crmEmitente}</td>
          </tr>
          <tr>
            <td className="laudo__emitente-label">Nome:</td>
            <td>{data.emitenteNome}</td>
          </tr>
          <tr>
            <td className="laudo__emitente-label">Endereço:</td>
            <td>{data.emitenteEndereco}</td>
          </tr>
          <tr>
            <td className="laudo__emitente-label">Telefone:</td>
            <td>{data.emitenteTelefone}</td>
          </tr>
        </tbody>
      </table>

      <p className="laudo__paciente">
        PACIENTE: <span className="laudo__paciente-nome">{data.pacienteNome}</span>
      </p>

      <p className="laudo__corpo">{data.textoLaudo}</p>

      <div className="laudo__spacer" />

      <p className="laudo__geracao">
        Data de geração: {geracao}
        {validade ? ` - Validade: ${validade}` : ''}
      </p>

      <div className="laudo__validacao">
        <div className="laudo__qr-col">{qr}</div>
        <div className="laudo__validacao-texto">
          <p>Utilize o QR Code ao lado ou acesse a URL para validação:</p>
          <p className="laudo__url">{urlValidacao}</p>
          <p>CRM: {crmEmitente}</p>
          <p>Código de Validação: {data.codigoValidacao}</p>
        </div>
        <div className="laudo__qr-col">{qr}</div>
      </div>

      <p className="laudo__nota-legal">
        Não há norma que exija a aposição de carimbo na receita Médica, de acordo
        com o Parecer CFM n. 01/14. A ANS.
      </p>

      <footer className="laudo__rodape">
        <span className="laudo__cremerj">
          <span className="laudo__cremerj-mark">◎</span> CREMERJ
        </span>
        <span className="laudo__plataforma">Plataforma desenvolvida pelo CREMERJ</span>
      </footer>
    </article>
  )
})
