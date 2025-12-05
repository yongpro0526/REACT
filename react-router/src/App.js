import axios from 'axios';
import { useState } from 'react';

function App() {

    // 요청주소 
    // https://raw.githubusercontent.com/yopy0817/data_example/refs/heads/master/data.json

    // 1. 이 페이지가 mount된 이후에 해당 주소로 fetch 요청을 보내 데이터를 받아오세요.
    // 2. 받아온 데이터는 state에 저장하세요.
    // 3. 화면에는 컴포넌트 반복을 통해서 받아온 데이터를 출려해주면 됩니다. 
    // 4. 이 데이터가 도착하기 전까지는 "데이터 로딩중..." 이라는 문구가 보이도록 처리하세요.

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(null);

    const fetchData = async () => {
        const response = await axios.get("https://raw.githubusercontent.com/yopy0817/data_example/refs/heads/master/data.json");
        setData(response.data);
    }

    const newList = data !== null ? data.map((item, index) => (
        <li key={index} style={{
            display: 'flex',
            alignItems: 'center',
            borderBottom: '1px solid #e5e7eb',
            gap: '15px'
        }}>
            <div style={{
                minWidth: '60px',
                textAlign: 'center',
                color: 'black',
                fontWeight: 'bold',
                fontSize: '14px'
            }}>
                {item.id}
            </div>
            <div style={{
                flex: 1,
                minWidth: '200px',
                fontWeight: 'bold',
                fontSize: '14px',
                color: 'black'
            }}>
                {item.title}
            </div>
            <div style={{
                flex: 2,
                fontSize: '13px',
                color: 'black',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
            }}>
                {item.content}
            </div>
            <div style={{
                minWidth: '80px',
                textAlign: 'center'
            }}>
                {item.src && (
                    <img 
                        src={item.src} 
                        alt=""
                        style={{
                            width: '60px',
                            height: '60px',
                            objectFit: 'cover',
                            borderRadius: '4px',
                            border: '1px solid #e5e7eb'
                        }}
                    />
                )}
            </div>
        </li>
    )) : [];

    return (
        <>
            <h3>실습문제</h3>
            <button type='button' onClick={fetchData}>버튼</button>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                borderBottom: '2px solid #000',
                padding: '12px 0',
                gap: '15px',
                backgroundColor: '#f8fafc',
                fontWeight: 'bold',
                fontSize: '14px',
                marginTop: '10px'
            }}>
                <div style={{
                    minWidth: '60px',
                    textAlign: 'center',
                    color: 'black'
                }}>
                    글번호
                </div>
                <div style={{
                    flex: 1,
                    minWidth: '200px',
                    color: 'black'
                }}>
                    글제목
                </div>
                <div style={{
                    flex: 2,
                    color: 'black'
                }}>
                    글내용
                </div>
                <div style={{
                    minWidth: '80px',
                    textAlign: 'center',
                    color: 'black'
                }}>
                    사진
                </div>
            </div>
            
            <ul style={{ padding: '0', margin: '0' }}>
                {newList}
            </ul>
        </>
    )
}

export default App;