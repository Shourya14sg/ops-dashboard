import { Header } from './components/Header'
import { DashboardPage } from './modules/dashboard/DashboardPage'

export { Overview } from './modules/dashboard/components/Overview'

export function App() {
  return <>
    <Header />
    <DashboardPage />
  </>
}
