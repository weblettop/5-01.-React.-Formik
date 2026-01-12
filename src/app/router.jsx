import { Routes, Route, Navigate, NavLink, useLocation } from 'react-router-dom'

import LoginPage from '../pages/loginPage'
import SignupPage from '../pages/SignupPage'

import styles from './AuthTabs.module.scss'

function AppRouter() {
  const location = useLocation()
  const isLogin = location.pathname === '/login'

  return (
    <div>
      <nav className={styles.tabs}>
        <div className={styles.logo}>Aquadhelp</div>

        <NavLink
          to={isLogin ? '/signup' : '/login'}
          className={[styles.tab, styles.visible].join(' ')}
        >
          {isLogin ? 'Signup' : 'Login'}
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </div>
  )
}

export default AppRouter
