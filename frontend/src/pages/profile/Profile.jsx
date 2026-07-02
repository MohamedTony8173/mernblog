import "./profile.css";
import { CiCamera } from "react-icons/ci";
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import swal from "sweetalert";
import UpdateProfile from "./UpdateProfile";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteProfile,
  getUserProfile,
  uploadProfilePhoto,
} from "../../redux/apiCalls/profileApiCall";
import { useParams, useNavigate } from "react-router-dom";
import PostItem from "../../components/posts/PostItem";
import { Oval } from "react-loader-spinner";
import { logoutUser } from "../../redux/apiCalls/authApiCall";

const Profile = () => {
  const dispatch = useDispatch();
  const { profile, loading, isDeleted } = useSelector((state) => state.profile);

  const { user } = useSelector((state) => state.auth);

  const [file, setFile] = useState(null);
  const [updateProfile, setUpdateProfile] = useState(false);
  const { id } = useParams();

  const navigate = useNavigate();

  const previewUrl = useMemo(() => {
    if (!file) return null;
    return URL.createObjectURL(file);
  }, [file]);

  useEffect(() => {
    dispatch(getUserProfile(id));
    window.scrollTo(0, 0);
  }, [dispatch, id]);

  useEffect(() => {
    if (!previewUrl) return;
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  useEffect(() => {
    if (isDeleted) {
      navigate("/");
    }
  }, [isDeleted, navigate]);

  const submitForm = (e) => {
    e.preventDefault();
    if (!file) return toast.warning("Image file is required");
    const formData = new FormData();
    formData.append("photo", file);
    dispatch(uploadProfilePhoto(formData));
    setFile(null);
  };

  // delete account handler
  const deleteAccountHandler = () => {
    swal({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this file!",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((isOk) => {
      if (isOk) {
        dispatch(deleteProfile(user?.id));
        dispatch(logoutUser());
      }
    });
  };
  if (loading) {
    return (
      <div className="spinner-div">
        <Oval
          visible={true}
          height="120"
          width="120"
          color="#000"
          ariaLabel="oval-loading"
          wrapperStyle={{}}
          wrapperClass=""
        />
      </div>
    );
  }
  return (
    <section className="profile">
      <div className="profile-header">
        <div className="profile-image-wrapper">
          <img
            src={previewUrl || profile?.profilePhoto?.url}
            alt="user image"
            className="profile-image"
          />
          {user?.id === profile?.id && (
            <form onSubmit={submitForm}>
              <abbr title="choose profile photo">
                <label htmlFor="file">
                  <span className="upload-file-icon">
                    <CiCamera size={40} />
                  </span>
                </label>
              </abbr>
              <input
                style={{ display: "none" }}
                type="file"
                name="file"
                id="file"
                className="file-input"
                onChange={(e) => setFile(e.target.files[0])}
              />
              <button type="submit" className="upload-btn">
                Upload
              </button>
            </form>
          )}
        </div>
        <h2 className="profile-username">{profile?.username}</h2>
        <p className="profile-pio">{profile?.bio}</p>
        <div className="user-date-join">
          <strong>Date Joined </strong>
          <span style={{ marginLeft: "4px" }}>
            {profile?.createdAt
              ? new Date(profile.createdAt).toDateString()
              : ""}
          </span>
        </div>
        {user?.id === profile?.id && (
          <button
            className="profile-update-btn"
            onClick={() => setUpdateProfile(true)}
          >
            Update Profile
          </button>
        )}
      </div>
      <div className="profile-post-list">
        <h2 className="profile-h2-post">{profile?.username} posts</h2>
        {profile?.posts?.map((post) => {
          return (
            <PostItem
              key={post._id}
              post={post}
              username={profile?.username}
              userId={profile?._id}
            />
          );
        })}
      </div>
      {user?.id === profile?.id && (
        <>
          <button className="delete-account-btn" onClick={deleteAccountHandler}>
            Delete your account
          </button>
          {updateProfile && (
            <UpdateProfile
              profile={profile}
              setUpdateProfile={setUpdateProfile}
            />
          )}
        </>
      )}
    </section>
  );
};

export default Profile;
