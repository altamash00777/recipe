import "./Home.css"



const Home = () => {

return(

<div className="home">

<h1 className="hero-title" >Recipe Finder</h1>

<p className="hero-text " >
Find delicious recipes using ingredients you already have.
</p>

<a href="#search">
<button className="cta-btn">Start Searching</button>
</a>

</div>

)

}

export default Home