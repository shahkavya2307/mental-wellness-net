import useMindtrackData from '../hooks/useMindtrackData.js'
import { AppContext } from './appContext.js'

export function AppProvider({ children }) {
  const appState = useMindtrackData()

  return <AppContext.Provider value={appState}>{children}</AppContext.Provider>
}
