import Modal from './Modal'
import { modalConfirm } from './confirm'

export { Modal, type ModalProps } from './Modal'
export { modalConfirm, type ModalConfirmOptions } from './confirm'

const ModalWithConfirm = Object.assign(Modal, { confirm: modalConfirm })
export default ModalWithConfirm