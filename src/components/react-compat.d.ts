import 'react'

declare module 'react' {
  interface FunctionComponent<P = {}> {
    defaultProps?: Partial<P>
  }

  interface ForwardRefExoticComponent<P> {
    defaultProps?: Partial<P>
  }
}
