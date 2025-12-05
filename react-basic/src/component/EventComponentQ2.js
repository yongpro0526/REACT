import { useState } from "react";

function EventComponentQ2 () {
    // let [text, setText] = useState('');
    // let [result, setResult] = useState('');

    // const handleChange = (e) => {
    //     setText(e.target.value);
    // }

    // const handleClick = () => {
    //     const first = text.charAt(0);
    //     const length = text.length;
    //     setResult(`${first}${length}`)
    // }

    // return (
    //     <>
    //         <input type="text" name="text" onChange={handleChange} value={text}/>
    //         <button onClick={handleClick}>추가하기</button><br/>
    //         <h3>결과</h3>
    //         {result}
    //     </>
    // )

    let [form, setForm] = useState({data: '', secret: ''})
    let handleChange = (e) => {
        setForm({...form, ["data"]: e.target.value});
    }
    let handleClick = () => {
        const result = form.data.charAt(0) + form.data.length;
        setForm({data: '', secret: result});
    }

    return (
        <div>
            <pre>
                <p>시크릿코드 - 첫번째 문자열 + 문자열길이</p>
                <p>abc123의 시크릿 코드 = a6</p>
                <p>클릭시 input데이터는 공백으로, 결과는 인풋의 시크릿코드를 출력하시오</p>
            </pre>
            <input type="text" onChange={handleChange} value={form.data}></input>
            <button onClick={handleClick}></button>
            <h3>결과</h3>
            <p>{form.secret}</p>
        </div>
    )
}

export default EventComponentQ2;