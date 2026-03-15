import "./CatList.css"

function CatList({ title, cats, clear }) {

    return (
        <div className="list">

            <h2>{title}</h2>

            <button className="clear" onClick={clear}>
                Clear
            </button>

            <div className="images">

                {cats.map(cat => (
                    <img key={cat.id} src={cat.url} alt="cat" />
                ))}

            </div>

        </div>
    )

}

export default CatList