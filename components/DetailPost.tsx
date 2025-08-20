import React, { Component } from 'react';

interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
}

interface Props {
  post: Post;
}

class DetailPost extends Component<Props> {
  render() {
    const { id, title, content, author } = this.props.post;

    return (
      <div style={{ marginBottom: '20px' }}>
        <p>Id: {id}</p>
        <p>Title: {title}</p>
        <p>Content: {content}</p>
        <p>Author: {author}</p>
        <hr />
      </div>
    );
  }
}

export default DetailPost;
