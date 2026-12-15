import Vue from 'vue'
import Modal from './Modal.vue'
import type { ModalBaseProps } from 'yp-shared'

export interface ModalConfirmOptions extends ModalBaseProps {
  content?: string
  onOk?: () => void | Promise<void>
  onCancel?: () => void
}

let seed = 0

export function modalConfirm(options: ModalConfirmOptions) {
  const container = document.createElement('div')
  document.body.appendChild(container)

  const destroy = () => {
    vm.$destroy()
    container.remove()
  }

  const vm = new Vue({
    render(h) {
      return h(
        Modal,
        {
          props: {
            modelValue: true,
            title: options.title,
            width: options.width,
            okText: options.okText,
            cancelText: options.cancelText,
            confirmLoading: options.confirmLoading,
            maskClosable: options.maskClosable ?? false,
          },
          on: {
            cancel: () => {
              options.onCancel?.()
              destroy()
            },
            ok: async () => {
              await options.onOk?.()
              destroy()
            },
            'update:modelValue': (open: boolean) => {
              if (!open) destroy()
            },
          },
          key: `yp-modal-confirm-${seed++}`,
        },
        options.content,
      )
    },
  }).$mount(container)
}