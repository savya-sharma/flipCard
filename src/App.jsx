import { useEffect, useState } from "react";
import Card from "./Card"
import "./flipCard.css";

const bg = ["red", "green", "blue", "yellow", "orange", "purple"];

function App() {

    // if card color is not same then card back to initial color and if card color is match then card should be fixed there
    const [randomBg, setRandomBg] = useState([]);

    let temp = []
    let temp2 = []


    useEffect(() => {
        for (let i = 0; i < bg.length; i++) {
            const randomValue = getRandomValue();
            if (temp.includes(randomValue)) {
                i--;  //decrement i to re-run the loop when number is already in the array 
            } else {
                temp.push(randomValue)
            }
        }
        // console.log(temp) //6 random numbers, now have to make it 12

        for (let i = 0; i < bg.length; i++) {
            const randomValue = getRandomValue();
            if (temp2.includes(randomValue)) {
                i--;
            }
            else {
                temp2.push(randomValue)
            }
        }
        // console.log(temp2)

        setRandomBg([...temp, ...temp2])

    }, [])

    console.log(randomBg)

    function getRandomValue() {
        const randomIndex = Math.floor(Math.random() * bg.length);
        return randomIndex;
    }



    return (
        <div>
            <h1>Flip Card</h1>
            <div className="boxes">
                {randomBg.map((item, index) => (
                    <Card
                        key={index}
                        bg={bg[item]}
                    />
                ))}
            </div>
        </div>
    )
}

export default App
