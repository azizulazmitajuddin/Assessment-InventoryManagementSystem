import './App.css'
import { Route, Routes } from 'react-router-dom'
import AddEditInventory from './pages/Inventory/AddEdit'
import InventoryList from './pages/Inventory'

function App() {
  return (
    <div>
     <Routes>
      <Route path="/" element={<InventoryList/>}/>
      <Route path="/add" element={<AddEditInventory/>}/>
      <Route path="/edit/:id" element={<AddEditInventory/>}/>
     </Routes>
    </div>
  )
}

export default App
