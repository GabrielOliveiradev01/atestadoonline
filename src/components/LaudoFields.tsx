import type { LaudoData, TipoLaudo } from '../types'
import { LAUDO_TIPOS, textoPadraoLaudo } from '../data/laudos'

type Props = {
  data: LaudoData
  onChange: (data: LaudoData) => void
}

/** Seções do formulário de Laudo Médico (sem hero/form/submit — controlados pelo DadosScreen). */
export function LaudoFields({ data, onChange }: Props) {
  const set = <K extends keyof LaudoData>(key: K, value: LaudoData[K]) => {
    onChange({ ...data, [key]: value })
  }

  const trocarTipoLaudo = (tipo: TipoLaudo) => {
    onChange({
      ...data,
      tipoLaudo: tipo,
      // Mantém o texto editado apenas no modo personalizado.
      textoLaudo: tipo === 'personalizado' ? data.textoLaudo : textoPadraoLaudo(tipo),
    })
  }

  return (
    <>
      <section className="dados__section">
        <h2>Identificação do emitente</h2>
        <div className="dados__grid">
          <label className="dados__field">
            <span>CRM</span>
            <input
              required
              value={data.emitenteCrm}
              onChange={(e) => set('emitenteCrm', e.target.value)}
              placeholder="Ex.: 114414-6"
            />
          </label>
          <label className="dados__field">
            <span>Telefone</span>
            <input
              value={data.emitenteTelefone}
              onChange={(e) => set('emitenteTelefone', e.target.value)}
              placeholder="(21) 2544-2671"
            />
          </label>
          <label className="dados__field dados__field--full">
            <span>Nome</span>
            <input
              required
              value={data.emitenteNome}
              onChange={(e) => set('emitenteNome', e.target.value.toUpperCase())}
              placeholder="NOME COMPLETO"
            />
          </label>
          <label className="dados__field dados__field--full">
            <span>Endereço</span>
            <input
              value={data.emitenteEndereco}
              onChange={(e) => set('emitenteEndereco', e.target.value)}
              placeholder="Rua, número, bairro"
            />
          </label>
        </div>
      </section>

      <section className="dados__section">
        <h2>Dados do paciente</h2>
        <div className="dados__grid">
          <label className="dados__field dados__field--full">
            <span>Nome completo</span>
            <input
              required
              value={data.pacienteNome}
              onChange={(e) => set('pacienteNome', e.target.value.toUpperCase())}
              placeholder="NOME COMPLETO"
              autoComplete="name"
            />
          </label>
        </div>
      </section>

      <section className="dados__section">
        <h2>Finalidade do laudo</h2>
        <div className="dados__radios">
          {LAUDO_TIPOS.map((opt) => (
            <label key={opt.value} className="dados__radio">
              <input
                type="radio"
                name="tipoLaudo"
                checked={data.tipoLaudo === opt.value}
                onChange={() => trocarTipoLaudo(opt.value)}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
        <div className="dados__grid" style={{ marginTop: '1rem' }}>
          <label className="dados__field dados__field--full">
            <span>Texto do laudo</span>
            <textarea
              required
              rows={4}
              value={data.textoLaudo}
              onChange={(e) => set('textoLaudo', e.target.value)}
              placeholder="Texto que será impresso no laudo"
            />
          </label>
        </div>
      </section>
    </>
  )
}
