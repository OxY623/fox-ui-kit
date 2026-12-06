import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

export type GuestRouteProps = {
  authenticated: boolean
  redirectUrl?: string
  children?: React.ReactNode
}

const GuestRoute = ({
  authenticated,
  redirectUrl = '/',
  children
}: GuestRouteProps) => {
  if (authenticated) {
    return <Navigate to={redirectUrl} replace />
  }

  return <>{children ?? <Outlet />}</>
}

export default GuestRoute
