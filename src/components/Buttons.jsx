import "./Buttons.css"

function Buttons({ onLike, onDislike, onNext }) {

    return (
        <div className="buttons">

            <button className="like" onClick={onLike}>
                👍 Like
            </button>

            <button className="dislike" onClick={onDislike}>
                👎 Dislike
            </button>

            <button className="next" onClick={onNext}>
                ⏭ Next Cat
            </button>

        </div>
    )

}

export default Buttons