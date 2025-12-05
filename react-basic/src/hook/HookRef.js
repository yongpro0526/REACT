import { useRef } from "react";

function HookRef() {
    // 버튼 클릭시에 selecr태그의 선택되어 있는 값이 필요한 경우

    // 특정 태그에 이름달기
    const sel = useRef(null); // 사용할 이름 반환
    const handleClick= (e) => {
        // ref의 current속성으로 접근하면 태그에 접근이 가능해짐
        alert(`선택된 값: ${sel.current.value}`)
        
    }
    return (
        <>
            <select ref={sel}>
                <option>햄버거</option>
                <option>치킨</option>
                <option>피자</option>
            </select>
            <button type="button" onClick={handleClick}>클릭</button>
        </>
    )
}

export default HookRef;