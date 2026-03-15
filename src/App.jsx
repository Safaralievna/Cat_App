import { useState, useEffect } from "react"
import CatCard from "./components/CatCard"
import Buttons from "./components/Buttons"
import CatList from "./components/CatList"
import "./App.css"

function App() {

  const [cat, setCat] = useState(null)
  const [likedCats, setLikedCats] = useState([])
  const [dislikedCats, setDislikedCats] = useState([])

  const getCat = async () => {
    const res = await fetch("https://api.thecatapi.com/v1/images/search")
    const data = await res.json()
    setCat(data[0])
  }

  useEffect(() => {
    getCat()
  }, [])

  const handleLike = () => {

    const exists = likedCats.find(c => c.id === cat.id)

    if (exists) {
      setLikedCats(likedCats.filter(c => c.id !== cat.id))
    } else {
      setLikedCats([...likedCats, cat])
      setDislikedCats(dislikedCats.filter(c => c.id !== cat.id))
    }

  }

  const handleDislike = () => {

    const exists = dislikedCats.find(c => c.id === cat.id)

    if (exists) {
      setDislikedCats(dislikedCats.filter(c => c.id !== cat.id))
    } else {
      setDislikedCats([...dislikedCats, cat])
      setLikedCats(likedCats.filter(c => c.id !== cat.id))
    }

  }

  const clearLikes = () => {
    setLikedCats([])
  }

  const clearDislikes = () => {
    setDislikedCats([])
  }

  return (
      <div className="container">

        <h1>🐱 CAT APP</h1>

        {cat && <CatCard cat={cat} />}

        <Buttons
            onLike={handleLike}
            onDislike={handleDislike}
            onNext={getCat}
        />

        <CatList
            title={`Liked Cats (${likedCats.length})`}
            cats={likedCats}
            clear={clearLikes}
        />

        <CatList
            title={`Disliked Cats (${dislikedCats.length})`}
            cats={dislikedCats}
            clear={clearDislikes}
        />

      </div>
  )
}

export default App