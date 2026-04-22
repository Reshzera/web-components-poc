import type { DetailedHTMLProps, HTMLAttributes } from 'react'
import type { UserCardElement } from '../components/user-card'

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'user-card': DetailedHTMLProps<
        HTMLAttributes<UserCardElement>,
        UserCardElement
      > & {
        name?: string
        email?: string
      }
    }
  }
}

export {}
