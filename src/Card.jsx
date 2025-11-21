import { useState } from "react"

function Card({ bg }) {
    const [bgCart, setBgCard] = useState('');

    function handleChange() {
        setBgCard(bg)
    }
    return (
        <>
            <div
                style={{ backgroundColor: bgCart.length > 0 ? bgCart : "black" }}
                onClick={handleChange}
                className="card"></div>
        </>
    )
}

export default Card
