import React, { useEffect, useState } from 'react'
import "./flipCard.css";
import Cards from './Cards';

const Apps = () => {
    const colors = ["red", "blue", "green", "yellow", "orange", "purple"];

    const [rmcolors, setRmColors] = useState([]);

    useEffect(() => {
        function randomColor() {
            const random = Math.floor(Math.random() * colors.length);
            setRmColors(colors[random])
            console.log(colors[random])
            console.log(random)
        }
        randomColor();
    }, [])



    return (
        <div>
            <div className='flex'>
                <h2>Flip Card</h2>
                {colors.map((obj, index) => {
                    return <Cards key={index} color={obj} />;
                })}
            </div>
        </div>
    )
}

export default Apps
