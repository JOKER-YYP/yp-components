import EmptyComponent from './Empty.vue'
import { EMPTY_IMAGE_DEFAULT, EMPTY_IMAGE_SIMPLE } from 'yp-shared'

type EmptyType = typeof EmptyComponent & {
  PRESENTED_IMAGE_DEFAULT: typeof EMPTY_IMAGE_DEFAULT
  PRESENTED_IMAGE_SIMPLE: typeof EMPTY_IMAGE_SIMPLE
}

const Empty = EmptyComponent as EmptyType
Empty.PRESENTED_IMAGE_DEFAULT = EMPTY_IMAGE_DEFAULT
Empty.PRESENTED_IMAGE_SIMPLE = EMPTY_IMAGE_SIMPLE

export { Empty }
export default Empty
