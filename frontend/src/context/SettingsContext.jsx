import { createContext, useCallback, useContext, useEffect, useState } from "react"
import { settingsService } from "../services/settingsService"

const SettingsContext = createContext(null)

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(null)
  const [loading, setLoading] = useState(true)
  const [connected, setConnected] = useState(false)

  const refreshSettings = useCallback(async () => {
    try {
      const data = await settingsService.get()
      setSettings(data)
      setConnected(true)
      return data
    } catch {
      setConnected(false)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshSettings()
  }, [refreshSettings])

  return (
    <SettingsContext.Provider value={{ settings, setSettings, loading, connected, refreshSettings }}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error("useSettings must be used inside SettingsProvider")
  return ctx
}
