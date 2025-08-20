import { Component } from 'react';
import Child from './Child';

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface State {
  product: Product;
}

class ProductParent extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      product: {
        id: 1,
        name: 'Bưởi ba roi',
        price: 12000,
        quantity: 6
      }
    };
  }

  render() {
    return (
      <div>
        <Child product={this.state.product} />
      </div>
    );
  }
}

export default ProductParent;
