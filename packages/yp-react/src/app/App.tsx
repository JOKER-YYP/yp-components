import {
  createContext,
  createElement,
  forwardRef,
  useContext,
  useEffect,
  useMemo,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  appClassName,
  applyAppFeedbackConfig,
  resolveAppComponent,
  type AppBaseProps,
  type AppMessageConfig,
  type AppModalConfig,
  type AppNotificationConfig,
} from 'yp-shared'
import { Message, MessageProvider } from '../message'
import { Notification } from '../notification'
import { modalConfirm, type ModalConfirmOptions } from '../modal'

export interface AppModalApi {
  confirm: (options: ModalConfirmOptions) => void
}

export interface AppContextValue {
  message: typeof Message
  notification: typeof Notification
  modal: AppModalApi
}

const AppContext = createContext<AppContextValue | null>(null)

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (ctx) return ctx
  return {
    message: Message,
    notification: Notification,
    modal: { confirm: modalConfirm },
  }
}

export interface AppProps
  extends AppBaseProps,
    Omit<HTMLAttributes<HTMLElement>, 'children'> {
  children?: ReactNode
  message?: AppMessageConfig
  notification?: AppNotificationConfig
  modal?: AppModalConfig
}

export const App = forwardRef<HTMLElement, AppProps>(function App(
  {
    component = 'div',
    rootClass,
    rootClassName,
    message,
    notification,
    modal,
    className,
    style,
    children,
    ...rest
  },
  ref,
) {
  const props = { component, rootClass, rootClassName, message, notification, modal }
  const tag = resolveAppComponent(props)

  useEffect(() => {
    applyAppFeedbackConfig({ message, notification })
  }, [message, notification])

  const api = useMemo<AppContextValue>(
    () => ({
      message: Message,
      notification: Notification,
      modal: {
        confirm: (options) => {
          modalConfirm({
            ...modal,
            ...options,
          })
        },
      },
    }),
    [modal],
  )

  const content = (
    <AppContext.Provider value={api}>
      <MessageProvider>{children}</MessageProvider>
    </AppContext.Provider>
  )

  if (tag === false) {
    return content
  }

  return createElement(
    tag,
    {
      ...rest,
      ref,
      className: appClassName(
        { rootClass, rootClassName },
        className,
      ),
      style: style as CSSProperties,
    },
    content,
  )
})

App.displayName = 'YpApp'
export default App
