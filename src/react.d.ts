import 'react'

// De types van React kennen de native Invoker Commands (command / commandfor) nog niet.
declare module 'react' {
  // oxlint-disable-next-line no-unused-vars -- T moet overeenkomen met de originele interface
  interface ButtonHTMLAttributes<T> {
    command?: 'show-modal' | 'close' | 'request-close'
    commandfor?: string
  }
}
