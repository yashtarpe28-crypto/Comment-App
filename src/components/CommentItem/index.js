// Write your code here

import {formatDistanceToNow} from 'date-fns'
import './index.css'

const CommentItem = props => {
  const {commentDetails, toggleOnDelete, toggleIsFavrite} = props
  const {id, name, comment, isLiked, initialClassName, date} = commentDetails
  const likeTextClassName = isLiked ? 'button-liked' : ''

  const onClickDelete = () => {
    toggleOnDelete(id)
  }

  const onClickLiked = () => {
    toggleIsFavrite(id)
  }

  const likeButtonImg = isLiked
    ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'

  const postDate = formatDistanceToNow(date)

  return (
    <li className="comment-items">
      <div>
        <div className="top-list-container">
          <div>
            <p className={`captils-letter ${initialClassName}`}>
              {name[0].toUpperCase()}
            </p>
          </div>
          <p className="name">{name}</p>
          <p className="date">{postDate} ago</p>
        </div>
        <p className="comment">{comment}</p>
        <div className="button-container">
          <button
            type="button"
            className={`button-comment ${likeTextClassName}`}
            onClick={onClickLiked}
          >
            <img src={likeButtonImg} alt="like" /> Like
          </button>
          <button
            type="button"
            className="button-delete"
            onClick={onClickDelete}
            data-testid="delete"
          >
            <img
              src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
              alt="delete"
            />
          </button>
        </div>
      </div>
      <hr className="sepretor-items" />
    </li>
  )
}

export default CommentItem
