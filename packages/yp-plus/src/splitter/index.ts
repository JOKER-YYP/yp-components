import Splitter from './Splitter.vue'
import SplitterPanel from './SplitterPanel.vue'

export { Splitter, SplitterPanel }
export default Splitter

export const SplitterPack = Object.assign(Splitter, {
  Panel: SplitterPanel,
})
