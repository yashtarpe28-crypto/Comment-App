import {Component} from 'react'
import {v4} from 'uuid'
import CommentItem from '../CommentItem'

import './index.css'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]

// Write your code here

class Comments extends Component {
  state = {
    nameInput: '',
    commentInput: '',
    commentList: [],
  }

  toggleOnDelete = id => {
    const {commentList} = this.state
    this.setState({
      commentList: commentList.filter(comments => comments.id !== id),
    })
  }

  toggleIsFavrite = id => {
    const {commentList} = this.state
    this.setState(prevState => ({
      commentList: commentList.map(eachComments => {
        if (eachComments.id === id) {
          return {...eachComments, isLiked: !eachComments.isLiked}
        }
        return eachComments
      }),
    }))
  }

  renderCommentsList = () => {
    const {commentList} = this.state

    return commentList.map(eachComment => (
      <CommentItem
        key={eachComment.id}
        commentDetails={eachComment}
        toggleIsFavrite={this.toggleIsFavrite}
        toggleOnDelete={this.toggleOnDelete}
      />
    ))
  }

  onAddComment = event => {
    event.preventDefault()
    const {nameInput, commentInput} = this.state
    const randomColor = `initial-container ${
      initialContainerBackgroundClassNames[
        Math.ceil(
          Math.random() * initialContainerBackgroundClassNames.length - 1,
        )
      ]
    }`

    const newComment = {
      id: v4(),
      name: nameInput,
      comment: commentInput,
      date: new Date(),
      isLiked: false,
      initialClassName: randomColor,
    }

    this.setState(prevstate => ({
      commentList: [...prevstate.commentList, newComment],
      nameInput: '',
      commentInput: '',
    }))
  }

  onChangeNameInput = event => {
    this.setState({nameInput: event.target.value})
  }

  onChangeCommentInput = event => {
    this.setState({commentInput: event.target.value})
  }

  render() {
    const {nameInput, commentInput, commentList} = this.state
    return (
      <div className="comments-app">
        <div className="container">
          <h1 className="heading">Comments</h1>
          <div className="description-comment-container">
            <form onSubmit={this.onAddComment}>
              <div className="comments-container">
                <p className="label">Say something about 4.0 Technologies</p>
                <input
                  type="text"
                  className="comments-name"
                  placeholder="Your Name"
                  value={nameInput}
                  onChange={this.onChangeNameInput}
                />
                <textarea
                  rows="6"
                  className="description-comments"
                  placeholder="Your Comments"
                  value={commentInput}
                  onChange={this.onChangeCommentInput}
                />
                <button type="submit" className="button">
                  Add Comments
                </button>
              </div>
            </form>

            <img
              src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
              className="comment-img"
              alt="comments"
            />
          </div>
          <hr className="sepretor" />
          <p>
            <span className="count-comment">{commentList.length} </span>
            Comments
          </p>
          <ul className="comment-items-list">{this.renderCommentsList()}</ul>
        </div>
      </div>
    )
  }
}
export default Comments
