import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import MeterReadingPage from './pages/MeterReadingPage'
import ContactUpdatePage from './pages/ContactUpdatePage'
import ParkingPage from './pages/ParkingPage'
import InvoicePage from './pages/InvoicePage'
import PaymentsPage from './pages/PaymentsPage'
import BoardPage from './pages/BoardPage'
import ReportsPage from './pages/ReportsPage'
import ProtocolsPage from './pages/ProtocolsPage'
import DocumentsPage from './pages/DocumentsPage'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/naidud" element={<MeterReadingPage />} />
        <Route path="/kontaktandmed" element={<ContactUpdatePage />} />
        <Route path="/autod" element={<ParkingPage />} />
        <Route path="/arve" element={<InvoicePage />} />
        <Route path="/makse" element={<PaymentsPage />} />
        <Route path="/juhatus" element={<BoardPage />} />
        <Route path="/aruanded" element={<ReportsPage />} />
        <Route path="/protokollid" element={<ProtocolsPage />} />
        <Route path="/dokumendid" element={<DocumentsPage />} />
      </Routes>
    </Layout>
  )
}

export default App
