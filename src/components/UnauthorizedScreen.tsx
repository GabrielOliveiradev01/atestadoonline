import './UnauthorizedScreen.css'

/** Tela de bloqueio (estilo console) mostrada fora da rota autorizada. */
export function UnauthorizedScreen() {
  return (
    <div className="unauth">
      <div className="unauth__console">
        <p className="unauth__line">
          <span className="unauth__prompt">$</span> acessar amasaude.org
        </p>
        <p className="unauth__line unauth__line--deny">
          acesso negado: você não tem autorização para acessar este recurso.
        </p>
        <p className="unauth__line">
          <span className="unauth__prompt">$</span> status
        </p>
        <p className="unauth__line">HTTP 403 — Forbidden</p>
        <p className="unauth__line unauth__line--muted">
          Este domínio não possui conteúdo público.
        </p>
        <p className="unauth__line">
          <span className="unauth__prompt">$</span>
          <span className="unauth__cursor" aria-hidden="true" />
        </p>
      </div>
    </div>
  )
}
