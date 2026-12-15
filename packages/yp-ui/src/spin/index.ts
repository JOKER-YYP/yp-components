import SpinComponent from './Spin.vue'
import { createSpinService, spinServiceApi } from './spin-service'

export { createSpinService, spinServiceApi }
export { createSpinService as Loading }

type SpinType = typeof SpinComponent & {
  service: typeof createSpinService
  config: typeof spinServiceApi.config
  destroy: typeof spinServiceApi.destroy
}

const Spin = SpinComponent as SpinType
Spin.service = createSpinService
Spin.config = spinServiceApi.config
Spin.destroy = spinServiceApi.destroy

export { Spin }
export default Spin
