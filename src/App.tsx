import { useEffect, useState } from 'react'
import { AppFlow } from './AppFlow'
import { UnauthorizedScreen } from './components/UnauthorizedScreen'
import './App.css'

/** Rota pública onde o emissor de atestado/laudo é liberado. */
export const ROTA_EMISSAO = '/compraratestado'

function normalizarPath(pathname: string): string {
  const path = pathname.replace(/\/+$/, '')
  return path === '' ? '/' : path
}

export default function App() {
  const [path, setPath] = useState(() => normalizarPath(window.location.pathname))

  useEffect(() => {
    const onPop = () => setPath(normalizarPath(window.location.pathname))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  if (path === ROTA_EMISSAO) {
    return <AppFlow />
  }

  return <UnauthorizedScreen />
}
