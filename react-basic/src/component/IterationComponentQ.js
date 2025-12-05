import { useState } from "react";

function IterationComponentQ() {
    // 더미데이터
    const arr = [
        {src : '/img/img1.png', title : '아이폰10', price: 1000},
        {src : '/img/img2.png', title : '아이폰11', price: 2000},
        {src : '/img/img3.png', title : '아이폰12', price: 3000},
        {src : '/img/img4.png', title : '아이폰13', price: 4000},
    ];

    const [list, setList] = useState(arr);
    const [select, setSelect] = useState("/img/img1.png");

    const newList = list.map(
        (item, index) => <li key={index} onClick={() => handleClick(item.src)}>
            <img src={item.src} alt={item.title}/>
            <p>상품:{item.title}</p>
            <p>가격{item.price}원</p>   
        </li>
    );

    const handleClick = (src) => {
        // if(e.target.tagName != "img") {
        //     return;
        // }
        setSelect(src);
    }

    return (
        <>
            <h3>실습</h3>
            {/* public 폴더 아래값은 정적리소스 형태로 경로참조가 가능 */}
            <img src={select} alt="이미지" width={300}/>
            <ul style={{display: "flex", justifyContent: "space-between", listStyle: "none"}}>
                {newList}
            </ul>
        </>
    )
}

export default IterationComponentQ;