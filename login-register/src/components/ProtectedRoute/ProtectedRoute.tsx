import { useSelector } from "react-redux"
import type { RootState } from "../../store/store"
import { Navigate, Outlet } from "react-router-dom"

export default function ProtectedRoute() {
  const { token } = useSelector((state: RootState) => state.login)
  return (
    token ?
      <Outlet />
      :
      <Navigate to={'/login'} replace />
  )
}
