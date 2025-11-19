<script lang="tsx">
import { defineComponent } from 'vue'
import type { PropType } from 'vue'
import { ElPagination, ElTable, ElTableColumn } from 'element-plus'

import type { Pagination, TableAction, TableColumn, TableColumnSlotDefault } from './types'

import BmButton from '~/components/BmButton.vue'

export default defineComponent({
  name: 'BmTable',

  props: {
    data: {
      type: Array as PropType<any[]>,
      default: () => [],
    },

    columns: {
      type: Array as PropType<TableColumn[]>,
      default: () => [],
    },

    loading: Boolean,

    align: String as PropType<'left' | 'center' | 'right'>,

    showOverflowTooltip: Boolean as PropType<TableColumn['showOverflowTooltip']>,

    currentPage: {
      type: Number,
      default: 1,
    },
    pageSize: {
      type: Number,
      default: 10,
    },
    pageSizes: {
      type: Array,
      default: () => [10, 20, 30, 40, 50, 100],
    },
    total: {
      type: Number,
      default: 0,
    },

    paginationProps: {
      type: Object as PropType<Pagination>,
      default: () => ({}),
    },
  },

  emits: ['update:currentPage', 'update:pageSize'],

  setup(props, { attrs, slots, emit }) {
    function getTableColumnAction(list: TableAction[], scope: TableColumnSlotDefault) {
      return list
        .filter(button => typeof button.if === 'undefined' || button.if(scope))
        .map((button) => {
          return (
            <BmButton {...{
              type: 'primary',
              link: true,
              ...button,
              onClick: () => button?.onClick?.(scope),
            }}
            />
          )
        })
    }

    function getTableColumnSlots(column: TableColumn) {
      const _slots: Recordable = {}

      // default slot
      const actions = column.actions || column.buttonList
      if (actions) {
        _slots.default = (scope: TableColumnSlotDefault) => {
          return getTableColumnAction(actions, scope)
        }
      }
      else if (column.field && slots[column.field]) {
        _slots.default = slots[column.field]
      }
      else if (column.slots?.default) {
        _slots.default = column.slots?.default
      }

      // header slot
      if (slots[`${column.field}-header`])
        _slots.header = slots[`${column.field}-header`]
      else if (column.slots?.header)
        _slots.header = column.slots?.header

      return _slots
    }

    function getTableColumn(list: TableColumn[]) {
      return list
        .filter((column, index) => typeof column.if === 'undefined' || column.if(column, index))
        .map((column, index) => {
          return (
            <ElTableColumn
              prop={column.field}
              key={column?.field || index}
              {...{
                align: props.align,
                showOverflowTooltip: props.showOverflowTooltip,
                ...column,
              }}
            >
              {
                getTableColumnSlots(column)
              }
            </ElTableColumn>
          )
        })
    }

    interface TableSlots {
      default: () => any
      append?: () => any
      empty?: () => any
    }

    function getTableSlots() {
      const _slots: TableSlots = {
        default: () => getTableColumn(props.columns),
      }

      if (slots.append)
        _slots.append = () => slots.append?.()

      if (slots.empty)
        _slots.empty = () => slots.empty?.()

      return _slots
    }

    return () => (
      <>
        <ElTable
          v-loading={props.loading}
          data={props.data}
          {...attrs}
        >
          {
            getTableSlots()
          }
        </ElTable>

        {
          !!props?.total
          && (
            <ElPagination
              current-page={props.currentPage}
              page-size={props.pageSize}
              page-sizes={props.pageSizes}
              onUpdate:current-page={value => emit('update:currentPage', value)}
              onUpdate:page-size={value => emit('update:pageSize', value)}
              layout=" sizes, prev, pager, next, jumper, ->, total"
              class="mt-4"

              {...{
                total: props.total,
                ...props.paginationProps,
              }}
            />
          )

        }
      </>
    )
  },
})
</script>
