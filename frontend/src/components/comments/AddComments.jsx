import { useState } from "react";
import "./addComments.css";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { createComment } from "../../redux/apiCalls/commentApiCall";

const AddComments = ({ postId }) => {
  const dispatch = useDispatch();

  const [text, setText] = useState("");
  const submitForm = (e) => {
    e.preventDefault();
    if (text.trim() === "")
      return toast.error("please fill the field to comment");
    dispatch(createComment({ text, postId }));
    setText("");
  };
  return (
    <form className="comments-form" onSubmit={submitForm}>
      <div>
        <label htmlFor="comment">Add comment</label>
        <input
          type="text"
          placeholder="add text comments"
          className="comment-input"
          id="comment"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <button type="submit" className="add-comments-btn">
        Add Comment
      </button>
    </form>
  );
};
export default AddComments;
