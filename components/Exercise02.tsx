// Exercise02.tsx
import React, { Component } from 'react';

interface State {
  id: number;
  name: string;
  dob: string;
  address: string;
}

class Exercise02 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      id: 1,
      name: 'Minh Tuyến',
      dob: '26/09/2006',
      address: 'Hà Nội'
    };
  }

  render() {
    return (
      <div>
        <h2>Thông tin cá nhân</h2>
        <p>ID: {this.state.id}</p>
        <p>Họ tên: {this.state.name}</p>
        <p>Ngày sinh: {this.state.dob}</p>
        <p>Địa chỉ: {this.state.address}</p>
      </div>
    );
  }
}

export default Exercise02;
