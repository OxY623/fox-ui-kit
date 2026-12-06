import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import GuestRoute from '../GuestRoute'
import PrivateRoute from '../PrivateRoute'

describe('route guards', () => {
  it('renders nested private routes when authenticated', () => {
    render(
      <MemoryRouter initialEntries={['/private']}>
        <Routes>
          <Route element={<PrivateRoute authenticated />}>
            <Route path="/private" element={<p>Private page</p>} />
          </Route>
        </Routes>
      </MemoryRouter>
    )

    expect(screen.getByText('Private page')).toBeTruthy()
  })

  it('redirects unauthenticated users from private routes', () => {
    render(
      <MemoryRouter initialEntries={['/private']}>
        <Routes>
          <Route
            element={
              <PrivateRoute authenticated={false} redirectUrl="/login" />
            }
          >
            <Route path="/private" element={<p>Private page</p>} />
          </Route>
          <Route path="/login" element={<p>Login page</p>} />
        </Routes>
      </MemoryRouter>
    )

    expect(screen.getByText('Login page')).toBeTruthy()
  })

  it('renders nested guest routes when unauthenticated', () => {
    render(
      <MemoryRouter initialEntries={['/login']}>
        <Routes>
          <Route element={<GuestRoute authenticated={false} />}>
            <Route path="/login" element={<p>Login page</p>} />
          </Route>
        </Routes>
      </MemoryRouter>
    )

    expect(screen.getByText('Login page')).toBeTruthy()
  })

  it('redirects authenticated users away from guest routes', () => {
    render(
      <MemoryRouter initialEntries={['/login']}>
        <Routes>
          <Route
            element={
              <GuestRoute authenticated redirectUrl="/dashboard" />
            }
          >
            <Route path="/login" element={<p>Login page</p>} />
          </Route>
          <Route path="/dashboard" element={<p>Dashboard</p>} />
        </Routes>
      </MemoryRouter>
    )

    expect(screen.getByText('Dashboard')).toBeTruthy()
  })
})
