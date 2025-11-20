
import './App.css'
import ExpenseItem from './components/ExpenseItem'
import Person from './components/Person'

function App() {
 
  return (
    <div className='App'>
      <h1>Lets get started</h1>
      <ExpenseItem/>
      <ExpenseItem/>
      <ExpenseItem/>
      <Person/>
      <Person/>
      <Person/>
    </div>
  )
}

export default App
