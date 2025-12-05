import { useState } from "react";

function MyState() {
    // state는 컴포넌트에서 상태를 관리하는 변수.
    // 함수형 컴포넌트에서 useState 훅으로 관리
    // useSate는 배열을 반환 - [현재 state, set메서드]
    let [msg, setMsg] = useState('초기값');
    let [color, setColor] = useState('black');

    const handleMsg = () => {
        // msg = '메시지가 변경되었습니다.'; // state는 절대 값을 직접 변경하면 안됨
        setMsg('메시지가 변경되었습니다.'); // state가 변경되면 리렌더링을 수행함
    }
    
    return (
        <div>
            메시지: {msg}<br/>
            <button type="button" onClick={handleMsg}>메시지변경</button>
            <button type="button" onClick={() => setMsg("hello world!")}>인사하기</button>
            <br/>

            <h3 style={{color: color}}>{msg}</h3>
            <button type="button" onClick={() => setColor("red")} style={{color: "red"}}>붉은색</button>
            <button type="button" onClick={() => setColor("blue")} style={{color: "blue"}}>푸른색</button>
            <button type="button" onClick={() => setColor("yellow")} style={{color: "yellow"}}>노란색</button>

        </div>
    )
}

export default MyState;