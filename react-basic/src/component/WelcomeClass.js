import React from 'react';

class WelcomeClass extends React.Component {
    // props
    constructor(props) {
        super(props);
        this.state = {
            a: "초기값"
        }
    }

    changeState = () => {
        // state의 값을 변경할때는 부모님한테 물려받은 setState를 사용
        this.setState({a: "변경할 값"});
    }

    render() {
        // props 값은 필드로 관리
        let {name, age} = this.props;

        return (
            <div>
                클래스형 컴포넌트 {name}, {age}
                <br/>
                state 값 : {this.state.a}
                <button onClick={this.changeState}>state값 변경</button>
            </div>
        )
    }
}

export default WelcomeClass;    