import { createContext } from 'react'
import type { ConfigProviderValue } from 'yp-shared'

/** null 表示外层无 ConfigProvider，便于仅最外层改 document theme */
export const YpConfigContext = createContext<ConfigProviderValue | null>(null)

export const RowGutterContext = createContext<number>(0)
