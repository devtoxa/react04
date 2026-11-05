import { useState } from "react";

const Body = () => {
    const [data, setData] = useState({ name: '', gender: '', memo: '', birth: '' });
    const handleChange = (e) => {
        setData(prev => ({ ...prev, [e.target.name]: e.target.value }))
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
                <textarea name="memo" placeholder="memo" onChange={handleChange} >{data.memo}</textarea>
            </div>
            <h4>결과:</h4>
            <div>{data.name} / {data.gender} / {data.birth} / {data.memo}</div>
        </div>
    )
}
export default Body;