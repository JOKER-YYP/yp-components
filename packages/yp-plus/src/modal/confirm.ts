import { createVNode, render, type AppContext } from 'vue'
import Modal from './Modal.vue'
import type { ModalBaseProps } from 'yp-shared'

export interface ModalConfirmOptions extends ModalBaseProps {
  content?: string
  onOk?: () => void | Promise<void>
  onCancel?: () => void
}

let seed = 0
let appContext: AppContext | undefined

export function setModalConfirmContext(ctx?: AppContext) {
  appContext = ctx
}

export function modalConfirm(options: ModalConfirmOptions) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const id = `yp-modal-confirm-${seed++}`
  let vnode: ReturnType<typeof createVNode> | null = null

  const destroy = () => {
    if (vnode) render(null, container)
    container.remove()
  }

  const onCancel = () => {
    options.onCancel?.()
    destroy()
  }

  const onOk = async () => {
    await options.onOk?.()
    destroy()
  }

  vnode = createVNode(
    Modal,
    {
      key: id,
      modelValue: true,
      title: options.title,
      width: options.width,
      okText: options.okText,
      cancelText: options.cancelText,
      confirmLoading: options.confirmLoading,
      maskClosable: options.maskClosable ?? false,
      onCancel,
      onOk,
      'onUpdate:modelValue': (open: boolean) => {
        if (!open) destroy()
      },
    },
    { default: () => options.content },
  )

  if (appContext) vnode.appContext = appContext
  render(vnode, container)
}