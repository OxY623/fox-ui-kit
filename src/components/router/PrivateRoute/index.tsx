import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

export type PrivateRouteProps = {
  authenticated: boolean
  redirectUrl?: string
  children?: React.ReactNode
}

const PrivateRoute = ({
  authenticated,
  redirectUrl = '/login',
  children
}: PrivateRouteProps) => {
  if (!authenticated) {
    return <Navigate to={redirectUrl} replace />
  }

  return <>{children ?? <Outlet />}</>
}

export default PrivateRoute
