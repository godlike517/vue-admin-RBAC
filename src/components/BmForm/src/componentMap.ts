import { ElCascader, ElDatePicker, ElInput, ElInputNumber, ElSwitch, ElTree, ElTreeSelect } from 'element-plus'
import BmSelect from './components/BmSelect.vue'
import BmRadio from './components/BmRadio.vue'
import BmCheckbox from './components/BmCheckbox.vue'
import BmButton from '~/components/BmButton.vue'

export const componentMap = {
  Select: BmSelect,
  Radio: BmRadio,
  Checkbox: BmCheckbox,
  Button: BmButton,
  Input: ElInput,
  InputNumber: ElInputNumber,
  DatePicker: ElDatePicker,
  Cascader: ElCascader,
  Tree: ElTree,
  TreeSelect: ElTreeSelect,
  Switch: ElSwitch,
}
