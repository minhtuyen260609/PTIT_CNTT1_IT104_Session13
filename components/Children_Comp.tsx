import React, { Component } from 'react';

interface Props {
  name: string;
}

class Children_Comp extends Component<Props> {
  render() {
    return (
      <div>
        <h3>Họ và tên bên component con: {this.props.name}</h3>
      </div>
    );
  }
}

export default Children_Comp;
