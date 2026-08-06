import React from 'react'
import RouterContainer from './app/components/RouterContainer'
import { ToastProvider } from './app/components/base/toaster/useToaster'
import { LoadingProvider } from './app/configuration/common/useLoading'
import { AutheticateProvider } from './app/configuration/auth/useAuthenticate'

function App() {
  return (
    <>
      <ToastProvider>
        <LoadingProvider>
          <AutheticateProvider>
            <RouterContainer />
          </AutheticateProvider>
        </LoadingProvider>
      </ToastProvider>
    </>
  )
}

export default App