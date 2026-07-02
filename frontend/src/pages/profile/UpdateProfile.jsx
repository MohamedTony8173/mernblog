import { useState } from "react";
import "./updateProfile.css";
import { IoCloseSharp } from "react-icons/io5";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { updateProfile } from "../../redux/apiCalls/profileApiCall";

const UpdateProfile = ({ setUpdateProfile, profile }) => {
  const dispatch = useDispatch();
  const [valueProfile, setValueProfile] = useState({
    username: profile.username,
    bio: profile.bio,
  });

  const submitFormUpdate = (e) => {
    e.preventDefault();
    if (
      valueProfile.username?.trim() === "" ||
      valueProfile.bio?.trim() === ""
    ) {
      return toast.error("all fields is required");
    }
    dispatch(updateProfile(profile?._id, valueProfile));
    setUpdateProfile(false);
  };

  return (
    <div className="profile-update">
      <form className="profile-update-form" onSubmit={submitFormUpdate}>
        <abbr title="close">
          <IoCloseSharp
            size={30}
            className="update-close"
            onClick={() => setUpdateProfile(false)}
          />
        </abbr>
        <h2 className="profile-h2">Update profile </h2>
        <div className="form-div">
          <label htmlFor="title">Username</label>
          <input
            type="text"
            className="title-input"
            id="title"
            value={valueProfile.username}
            onChange={(e) =>
              setValueProfile({ ...valueProfile, username: e.target.value })
            }
          />
        </div>

        <div className="form-div">
          <label htmlFor="profile-desc">Bio</label>
          <textarea
            className="text-pio"
            id="profile-desc"
            rows={6}
            value={valueProfile.bio}
            onChange={(e) =>
              setValueProfile({ ...valueProfile, bio: e.target.value })
            }
          ></textarea>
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
export default UpdateProfile;
