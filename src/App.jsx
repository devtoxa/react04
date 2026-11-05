
import Header from './component/Header'
import Footer from './component/Footer'
import Body from './component/Body'
import './App.css'
import Body1 from './component/Body1'
function ChildComp() {
  return (
    <div>
        child component
    </div>
  )
}
function App() {
  return (
    <div className='App'>
      <Header />
      <Body>
        <ChildComp />
      </Body>
      <hr />
      <br/>
      <br/>
      <br/>
      <hr/>
      <Body1/>
      <Footer />
    </div>
  )
}

export default App
