import { useRef } from "react";
import { useState } from "react";

const Body = ({ children }) => {
    const [data, setData] = useState({ name: '', gender: '', memo: '', birth: '' });
    const handleChange = (e) => {
        setData(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }
    //useRef : 렌더링에 필요한 값은 아니지만  실제 DOM에 접근하게 해 주는 리액트 훅
    const [text, setText] = useState('')
    const textRef = useRef()
    const handleClick = () => {
        if (text.length < 5) {
            alert('글자수가 5보다 작음');
            textRef.current.focus();
        } else {
            alert('작성완료');
            setText('')
        }

    }
    const handleChange2 = (e) => {
        console.log(e);
        setText(e.target.value)
    }


    return (
        <div>
            <div>
                <input name="name" placeholder="이름" onChange={handleChange} value={data.name} />
            </div>
            <div>
                <select name="gender" onChange={handleChange} >
                    <option>성별을 선택</option>
                    <option>남성</option>
                    <option>여성</option>
                </select>
            </div>
            <div>
                <input type="date" name="birth" placeholder="birth" onChange={handleChange} value={data.birth} />
            </div>
            <div>
                <textarea name="memo" placeholder="memo" onChange={handleChange} value={data.memo}></textarea>
            </div>
            <h4>결과:</h4>
            <div>{data.name} / {data.gender} / {data.birth} / {data.memo}</div>
            <br /><br /><br />
            <hr />
            <button onClick={handleClick}>작성완료</button>
            <input onChange={handleChange2} ref={textRef} value={text}></input>
            <div>출력 : {text}</div>
            <hr />
            <div>
                {children}
            </div>
        </div>
    )
}
export default Body;