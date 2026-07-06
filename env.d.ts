/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}

declare module 'lucide-vue-next' {
  import type { DefineComponent } from 'vue'
  export const ArrowUpRight: DefineComponent<{ class?: string }>
  export const Mail: DefineComponent<{ class?: string }>
  export const Moon: DefineComponent<{ class?: string }>
  export const Sun: DefineComponent<{ class?: string }>
  export const Briefcase: DefineComponent<{ class?: string }>
  export const GraduationCap: DefineComponent<{ class?: string }>
}
