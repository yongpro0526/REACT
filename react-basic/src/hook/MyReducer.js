// 리듀서 함수
export const MyReducer = (state, action) => {
    console.log(state);
    console.log(action);
    // action에 따라서 state를 변경 처리하는 코드
    if(action.type === '증가') {
        state = {count : state.count + 1}
    } else if(action.type === '감소') {
        state = {count : state.count - 1}
    } else if(action.type === '초기화') {
        state = {count : 0}
    }

    // 현재 결과 state를 반환해야함
    return state;
}

// 실습
export const YourReducer = (state, action) => {
    // 1. clear 액션을 받으면 state를 초기화
    // 2. change 액션을 받으면 state를 인풋값으로 변경
    if(action.type === 'clear') {
        state = {value : ''};
        // state = {...state, value : ''} // 여러개일 경우
    } else if(action.type === 'change') {
        state = {value : action.payload}
    }
    return state;
}