import Home from "./components/Home"
import Search from "./components/Search"
import About from "./components/About"
import Contact from "./components/Contact"
import Nav from "./components/Nav"

import "./App.css"

function App() {

return(

<div>

<Nav/>

<section id="home">
  <Home/>
</section>


<section id="search">
<Search/>
</section>

<section id="about">
<About/>
</section>

<section id="contact">
<Contact/>
</section>


</div>

)

}

export default App