import axios from 'axios'; // axios 임포트

function App() {

    // npm install axios

    // axios의 실행 결과도 promise 객체 이므로 then() 메서드를 이용하여 후속작업을 처리할 수 있음

    // const x = fetch("https://raw.githubusercontent.com/yopy0817/data_example/master/hi.json");
    // const y = axios.get("https://raw.githubusercontent.com/yopy0817/data_example/master/hi.json");

    const fetchData = async () => {
        // 데이터를 가져올때 순서를 보장받으려면 콜백 지옥 코드가 발생 할 수 있게 됨. 하지만 async await을 사용하면 해결
        // axios.get("https://raw.githubusercontent.com/yopy0817/data_example/master/hi.json")
        // .then(response => {
        //     console.log(response.data); // 데이터 사용
        //     console.log(1);

        //     axios.get("https://raw.githubusercontent.com/yopy0817/data_example/master/hello.json")
        //     .then(response => {
        //         console.log(response.data); // 데이터 사용
        //         console.log(2);

        //         axios.get("https://raw.githubusercontent.com/yopy0817/data_example/master/by.json")
        //         .then(response => {
        //             console.log(response.data); // 데이터 사용
        //             console.log(3);
        //         });
        //     });
        // });

        // 1. async 함수 안에서만 await을 사용할 수 있음
        // 2. async를 적용하면 함수는 항상 Promise 객체를 반환함.
        // 3. 리턴이 Promise라면 await을 적용후에 then을 생략하고 리턴으로 결과를 받을 수 있음.
        // 장점1: 가독성이 좋아짐
        // 장점2: 동기적 순서를 보장함.
        const response1 = await axios.get("https://raw.githubusercontent.com/yopy0817/data_example/master/hi.json");
        console.log(response1.data);

        const response2 = await axios.get("https://raw.githubusercontent.com/yopy0817/data_example/master/hello.json");
        console.log(response2.data);

        const response3 = await axios.get("https://raw.githubusercontent.com/yopy0817/data_example/master/by.json");
        console.log(response3.data);

        const reponse4 = await fetch("https://raw.githubusercontent.com/yopy0817/data_example/master/hi.json")
        .then (response => response.json())
        console.log(reponse4);
    }

    return (
        <>
            <h3>axios 사용하기</h3>
            <button type="button" onClick={fetchData}>데이터 가져오기</button>
        </>
    )
}

export default App;