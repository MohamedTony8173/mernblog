import { useState } from "react";
import "./updateComment.css";
import { IoCloseSharp } from "react-icons/io5";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { updateComment } from "../../redux/apiCalls/commentApiCall";

const UpdateComment = ({ commentForUpdate, setUpdateComment }) => {
  const [text, setText] = useState(commentForUpdate?.text);
  const dispatch = useDispatch();

  const submitFormUpdate = (e) => {
    e.preventDefault();
    if (text.trim() === "") {
      return toast.error("Text field is required");
    }
    dispatch(updateComment(commentForUpdate?._id, { text }));
    setUpdateComment(false);
  };
  return (
    <div className="comment-update">
      <form className="comment-update-form" onSubmit={submitFormUpdate}>
        <abbr title="close">
          <IoCloseSharp
            size={30}
            className="update-close"
            onClick={() => setUpdateComment(false)}
          />
        </abbr>
        <h2 className="comment-h2">Update Comment </h2>
        <div className="form-div">
          <label htmlFor="title">Comment Text</label>
          <input
            type="text"
            className="title-input"
            id="title"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        <div className="form-div">
          <button type="submit" className="update-btn">
            Save Update
          </button>
        </div>
      </form>
    </div>
  );
};
export default UpdateComment;
