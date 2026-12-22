import { createContext, useContext } from 'react'

export const RouterContext = createContext({ path: '/', hash: '', navigate: () => {} })

export const useRouter = () => useContext(RouterContext)
