import { useState } from "react";

function Body1() {
    const [number, setNumber] = useState(0)
    const onDecrease = () => {
        setNumber(number - 1)
    }
    const onIncrease = () => {
        setNumber(number + 1)
    }
    const onRandom = () => {
        const randomNumber = parseInt(Math.random() * 100) + 1
        setNumber(randomNumber)
    }
    return (
        <div>
            <h2>{number}</h2>
            <div></div>
            <div>
                <button onClick={onDecrease}>-</button>
                <button onClick={onIncrease}>+</button>
                <button onClick={onRandom}>랜덤</button>
            </div>
        </div>
    )
}
export default Body1;