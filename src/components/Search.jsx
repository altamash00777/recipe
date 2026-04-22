import axios from "axios"
import { useState , useEffect} from "react"

import "./Search.css"

const Search = () => {
const [ingredient, setIngredient] = useState("")
const [recipes,setRecipes] = useState([])



const getdata = async()=>{

const response = await axios.get(
"https://api.spoonacular.com/recipes/findByIngredients",
{
 params:{
   ingredients:ingredient,
   number:6,
   apiKey:"b084c9fdfa5b47f5ae7376f57c415d88"
 }
})

setRecipes(response.data)
console.log(response.data)

}



return(

<div>

<div className="search-page">

<h1>🔎 Find Recipes Instantly</h1>
<p>Enter an ingredient and discover delicious recipes you can cook today.</p>

<div  className="search-box">


<input
type="text"
placeholder="egg,milk"
onChange={(e)=>setIngredient(e.target.value)}
/>

<button onClick={getdata}>Search</button>




</div>

<div className="container">
  
{recipes.map((item) => (
  <div key={item.id} className="recipe-card">
    
    <h3>{item.title}</h3> 
    <img src={item.image} width="200"/>



    <h4>Ingredients required</h4>

    <ul>
      {item.missedIngredients.map((ing) => (
        <li key={ing.id}>
          {ing.name} - {ing.amount} {ing.unit}
        </li>
      ))}
    </ul>
  
  
  </div>
))}

</div>
</div>
</div>
)

}

export default Search
