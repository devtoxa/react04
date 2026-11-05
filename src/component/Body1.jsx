import { useState } from "react";
function Viewer({ number }) {
    return (
        <div>
            {number % 2 == 0 ? "짝수" : "홀수"}
        </div>
    )
}
function Body1() {
    const [number, setNumber] = useState(0)
    const onDecrease = () => {
        if (number > 0) {
            setNumber(number - 1)
        } else {
            setNumber(0)
        }
    }
    const onIncrease = () => {
        setNumber(number + 1)
    }
    const onRandom = () => {
        // 1부터 100사이 난수
        const randomNumber = parseInt(Math.random() * 100) + 1
        setNumber(randomNumber)
    }
    const onRandom2 = (num) => {
        setNumber(num)
    }
    return (
        <div>
            <h2>{number}</h2>
            <Viewer number={number} />
            <div></div>
            <div>
                <button onClick={onDecrease}>-</button>
                <button onClick={onIncrease}>+</button>
                <button onClick={onRandom}>랜덤</button>
                <button onClick={() => onRandom2(parseInt(Math.random() * 100) + 1)}>랜덤2</button>
            </div>
        </div>
    )
}
export default Body1;