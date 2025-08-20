import { Component } from 'react';

interface State {
  name: string;
}

class Exercises01 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      name: 'Đỗ Minh Tuyến'
    };
  }

  render() {
    return (
      <div>
        <h2>Họ và Tên: {this.state.name}</h2>
      </div>
    );
  }
}

export default Exercises01;
