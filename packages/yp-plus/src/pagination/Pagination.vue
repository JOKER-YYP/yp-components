<template>
  <nav v-if="!shouldHide" :class="navClass" aria-label="Pagination">
    <span v-if="showTotalText || $slots.total" class="yp-pagination__total">
      <slot name="total" :total="resolvedTotal" :range="totalRange">
        {{ totalLabel }}
      </slot>
    </span>

    <button
      v-if="showPrevNext"
      type="button"
      class="yp-pagination__item yp-pagination__item--nav"
      :disabled="disabled || currentPage <= 1"
      aria-label="Previous page"
      @click="go(currentPage - 1)"
    >
      <template v-if="prevText">{{ prevText }}</template>
      <svg
        v-else
        class="yp-pagination__arrow"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M10 3.5L5.5 8L10 12.5"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>

    <template v-if="isSimple">
      <span class="yp-pagination__simple">
        <input
          class="yp-pagination__simple-input"
          type="text"
          inputmode="numeric"
          :disabled="disabled"
          :value="simpleInput"
          @change="onSimpleChange"
          @keyup.enter="onSimpleChange"
        />
        <span>/ {{ totalPages }}</span>
      </span>
    </template>
    <template v-else>
      <template v-for="(page, i) in pageList" :key="`${page}-${i}`">
        <span v-if="page === 'ellipsis'" class="yp-pagination__ellipsis">…</span>
        <button
          v-else
          type="button"
          class="yp-pagination__item"
          :class="{ 'yp-pagination__item--active': page === currentPage }"
          :disabled="disabled"
          @click="go(page)"
        >
          {{ page }}
        </button>
      </template>
    </template>

    <button
      v-if="showPrevNext"
      type="button"
      class="yp-pagination__item yp-pagination__item--nav"
      :disabled="disabled || currentPage >= totalPages"
      aria-label="Next page"
      @click="go(currentPage + 1)"
    >
      <template v-if="nextText">{{ nextText }}</template>
      <svg
        v-else
        class="yp-pagination__arrow"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M6 3.5L10.5 8L6 12.5"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>

    <Select
      v-if="showSize"
      class="yp-pagination__size"
      :model-value="resolvedPageSize"
      :options="sizeSelectOptions"
      :disabled="disabled"
      :size="sizeToken"
      :clearable="false"
      placeholder="条/页"
      @update:model-value="onSizeSelect"
    />

    <span v-if="showJumper && !isSimple" class="yp-pagination__jumper">
      前往
      <input
        class="yp-pagination__jumper-input"
        type="text"
        inputmode="numeric"
        :disabled="disabled"
        :value="jumperInput"
        @change="onJumperChange"
        @keyup.enter="onJumperChange"
      />
      页
    </span>
  </nav>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import {
  buildPageList,
  clampPaginationPage,
  formatPaginationTotalText,
  paginationClassName,
  paginationTotalPages,
  recommendPageAfterSizeChange,
  resolvePaginationClassName,
  resolvePaginationCurrent,
  resolvePaginationPageSize,
  resolvePaginationPageSizeOptions,
  resolvePaginationPagerCount,
  resolvePaginationShowJumper,
  resolvePaginationShowPrevNext,
  resolvePaginationShowSizeChanger,
  resolvePaginationShowTotal,
  resolvePaginationSimple,
  resolvePaginationSize,
  resolvePaginationTotal,
  type PaginationBaseProps,
  type PaginationSizeInput,
} from 'yp-shared'
import { Select } from '../select'

defineOptions({ name: 'YpPagination' })

const props = withDefaults(
  defineProps<
    PaginationBaseProps & {
      modelValue?: number
      'onUpdate:modelValue'?: (v: number) => void
      size?: PaginationSizeInput
    }
  >(),
  {
    current: undefined,
    page: undefined,
    modelValue: undefined,
    pageSize: undefined,
    total: undefined,
    itemCount: undefined,
    pageCount: undefined,
    showSizeChanger: undefined,
    showPageSize: undefined,
    showSizePicker: undefined,
    pageSizeOptions: undefined,
    pageSizes: undefined,
    showQuickJumper: undefined,
    showJumper: undefined,
    showTotal: undefined,
    totalContent: undefined,
    disabled: false,
    simple: undefined,
    theme: undefined,
    size: undefined,
    hideOnSinglePage: false,
    background: false,
    pagerCount: undefined,
    pageSlot: undefined,
    maxPageBtn: undefined,
    foldedMaxPageBtn: undefined,
    showLessItems: undefined,
    prevText: undefined,
    nextText: undefined,
    showPreviousAndNextBtn: undefined,
    showPrevNext: undefined,
    className: undefined,
    customClass: undefined,
  },
)

const emit = defineEmits<{
  'update:modelValue': [page: number]
  'update:current': [page: number]
  'update:page': [page: number]
  'update:pageSize': [size: number]
  change: [page: number, pageSize: number]
  showSizeChange: [current: number, size: number]
  'page-size-change': [size: number]
}>()

const currentPage = computed(() =>
  resolvePaginationCurrent({
    current: props.current,
    page: props.page,
    modelValue: props.modelValue,
  }),
)
const resolvedPageSize = computed(() => resolvePaginationPageSize(props.pageSize))
const resolvedTotal = computed(() => resolvePaginationTotal(props))
const totalPages = computed(() =>
  paginationTotalPages(resolvedTotal.value, resolvedPageSize.value, props.pageCount),
)
const pagerCount = computed(() => resolvePaginationPagerCount(props))
const pageList = computed(() =>
  buildPageList(currentPage.value, totalPages.value, pagerCount.value),
)
const sizeToken = computed(() => resolvePaginationSize(props.size))
const isSimple = computed(() => resolvePaginationSimple(props))
const showSize = computed(() => resolvePaginationShowSizeChanger(props))
const showJumper = computed(() => resolvePaginationShowJumper(props))
const showTotalText = computed(() => resolvePaginationShowTotal(props))
const showPrevNext = computed(() => resolvePaginationShowPrevNext(props))
const sizeOptions = computed(() => resolvePaginationPageSizeOptions(props))
const sizeSelectOptions = computed(() =>
  sizeOptions.value.map((n) => ({ label: `${n} 条/页`, value: n })),
)
const shouldHide = computed(
  () => Boolean(props.hideOnSinglePage) && totalPages.value <= 1,
)
const totalLabel = computed(() =>
  formatPaginationTotalText(resolvedTotal.value, currentPage.value, resolvedPageSize.value),
)
const totalRange = computed(() => {
  const total = resolvedTotal.value
  const page = currentPage.value
  const size = resolvedPageSize.value
  if (total <= 0) return [0, 0] as [number, number]
  return [(page - 1) * size + 1, Math.min(page * size, total)] as [number, number]
})

const navClass = computed(() =>
  paginationClassName(
    {
      disabled: props.disabled,
      simple: isSimple.value,
      background: props.background,
      size: sizeToken.value,
    },
    resolvePaginationClassName(props),
  ),
)

const jumperInput = ref(String(currentPage.value))
const simpleInput = ref(String(currentPage.value))

watch(currentPage, (v) => {
  jumperInput.value = String(v)
  simpleInput.value = String(v)
})

function emitPage(page: number) {
  const next = clampPaginationPage(page, totalPages.value)
  if (next === currentPage.value) return
  emit('update:modelValue', next)
  emit('update:current', next)
  emit('update:page', next)
  emit('change', next, resolvedPageSize.value)
}

function go(page: number) {
  if (props.disabled) return
  emitPage(page)
}

function onSizeSelect(value: string | number | Array<string | number> | null) {
  const size = Number(Array.isArray(value) ? value[0] : value)
  if (!size || size === resolvedPageSize.value) return
  const nextPage = recommendPageAfterSizeChange(
    currentPage.value,
    resolvedPageSize.value,
    size,
    resolvedTotal.value,
  )
  emit('update:pageSize', size)
  emit('showSizeChange', nextPage, size)
  emit('page-size-change', size)
  emit('update:modelValue', nextPage)
  emit('update:current', nextPage)
  emit('update:page', nextPage)
  emit('change', nextPage, size)
}

function parseJump(raw: string): number | null {
  const n = Math.floor(Number(String(raw).trim()))
  if (!Number.isFinite(n) || n < 1) return null
  return n
}

function onJumperChange(e: Event) {
  const el = e.target as HTMLInputElement
  const n = parseJump(el.value)
  if (n == null) {
    jumperInput.value = String(currentPage.value)
    return
  }
  go(n)
  jumperInput.value = String(clampPaginationPage(n, totalPages.value))
}

function onSimpleChange(e: Event) {
  const el = e.target as HTMLInputElement
  const n = parseJump(el.value)
  if (n == null) {
    simpleInput.value = String(currentPage.value)
    return
  }
  go(n)
  simpleInput.value = String(clampPaginationPage(n, totalPages.value))
}
</script>
