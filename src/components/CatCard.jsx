import "./CatCard.css"

function CatCard({ cat }) {

    return (
        <div className="cat-card">
            <img src={cat.url} alt="cat" />
        </div>
    )

}

export default CatCard