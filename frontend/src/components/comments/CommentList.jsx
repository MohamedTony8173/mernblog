import "./commentList.css";
import { CiEdit } from "react-icons/ci";
import { GoTrash } from "react-icons/go";
import swal from "sweetalert";
import UpdateComment from "./UpdateComment";
import { useState } from "react";
import Moment from "react-moment";
import { useDispatch, useSelector } from "react-redux";
import { deleteComment } from "../../redux/apiCalls/commentApiCall";

const CommentList = ({ comments }) => {
  const [comment, setUpdateComment] = useState(false);
  const [commentForUpdate, setCommentForUpdate] = useState(null);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const updateCommentModal = (comment) => {
    setCommentForUpdate(comment);
    setUpdateComment(true);
  };

  // delete post alert
  const deleteCommentHandler = (commentId) => {
    swal({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this post!",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        dispatch(deleteComment(commentId));
      }
    });
  };

  return (
    <div className="comment-list">
      <div className="comment-list-count">({comments?.length}) comments</div>
      {comments?.map((comment) => {
        return (
          <div key={comment._id} className="comment-item">
            <div className="comment-item-info">
              <div className="comment-user-info">{comment.username}</div>
              <div className="comment-item-time">
                <Moment fromNow ago>
                  {comment.createdAt}
                </Moment>{" "}
                ago
              </div>
            </div>
            <p className="comment-item-text">{comment.text}</p>
            {user?.id === comment?.user && (
              <div className="comment-item-icon-wrapper">
                <CiEdit
                  size={24}
                  className="edit"
                  onClick={() => updateCommentModal(comment)}
                />
                <span className="line"></span>
                <GoTrash
                  size={24}
                  className="trash"
                  onClick={() => deleteCommentHandler(comment?._id)}
                />
              </div>
            )}
          </div>
        );
      })}
      {comment && (
        <UpdateComment
          commentForUpdate={commentForUpdate}
          setUpdateComment={setUpdateComment}
        />
      )}
    </div>
  );
};
export default CommentList;
