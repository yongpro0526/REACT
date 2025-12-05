import { useState } from "react";

function EventComponentQ () {
    let [data, setData] = useState('메뉴를 선택하세요');
    const handleChange = (e) => {
        if(e.target.value === "메뉴선택") {
            return data = "메뉴를 선택하세요";
        }
        setData(e.target.value);
    }
    return (
        <>
            <select onChange={handleChange}>
                <option selected>메뉴선택</option>
                <option>피자</option>
                <option>햄버거</option>
                <option>치킨</option>
            </select>
            <h3>선택한 결과</h3>
            <span>{data}</span>
        </>
    )
}

export default EventComponentQ;