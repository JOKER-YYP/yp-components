import { createRoot } from 'react-dom/client'
import type { ReactNode } from 'react'
import { Modal, type ModalProps } from './Modal'

export interface ModalConfirmOptions {
  title?: string
  content?: ReactNode
  width?: ModalProps['width']
  okText?: string
  cancelText?: string
  confirmLoading?: boolean
  maskClosable?: boolean
  centered?: boolean
  onOk?: () => void | Promise<void>
  onCancel?: () => void
}

export function modalConfirm(options: ModalConfirmOptions) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root = createRoot(container)

  const destroy = () => {
    root.unmount()
    container.remove()
  }

  const { content, onOk, onCancel, ...modalProps } = options

  root.render(
    <Modal
      {...modalProps}
      open
      maskClosable={options.maskClosable ?? false}
      onOpenChange={(open) => {
        if (!open) destroy()
      }}
      onCancel={() => {
        onCancel?.()
        destroy()
      }}
      onOk={async () => {
        await onOk?.()
        destroy()
      }}
    >
      {content}
    </Modal>,
  )
}