import React, { useState } from "react";
import { FaPlay } from "react-icons/fa";
import { useStore } from "../store/ContextUi";
import Breadcrumb from "react-bootstrap/Breadcrumb";
import thumbnail from "../Assets/video-thumbnail.png";
import { onDelete, onErrorHandler } from "../utils/ErrorHandler";
import UploadPopup from "../utils/UploadPopup";
import trash from "../Assets/trash.png";
import upload from "../Assets/upload.png";
import { NavLink, useNavigate } from "react-router-dom";
import { apiCaller } from "../api/apiCaller";
import api from "../api/axiosConfig";
// import { ENDPOINTS } from "../api/endpoints";
import Swal from "sweetalert2";

const VideoPage = () => {
  const { name, docName } = useStore();
  const [showForm, setShowForm] = useState(false);

  const navigate = useNavigate();

  const handleDelete = async (id, name) => {
    const isConfirmed = await onDelete(name);

    if (!isConfirmed) return;

    apiCaller({
      apiCall: () => api.delete(`/videos/${id}`),

      onSuccess: () => {
        Swal.fire({
          title: "Video Deleted Successfully",
          text: `The video for Dr. ${docName} has been deleted`,
          confirmButtonText: "OK",
          buttonsStyling: false,
          customClass: {
            confirmButton: "btn-success",
          },
        });

        // 3. Refresh UI (important)
        // fetchVideos(); // 👈 your API to reload list
      },

      onError: (err) => {
        onErrorHandler(err);
      },
    });
  };

  return (
    <section className='component-container'>
      <div className='videos-header'>
        <Breadcrumb className='custom-breadcrumb'>
          <Breadcrumb.Item
            linkAs={NavLink}
            linkProps={{ to: "/dashboard" }}
            className='commonCrumb'
          >
            Dashboard
          </Breadcrumb.Item>

          <Breadcrumb.Item
            linkAs={NavLink}
            linkProps={{ to: "/videos" }}
            className='commonCrumb'
          >
            {name} Videos
          </Breadcrumb.Item>

          <Breadcrumb.Item className='activeCrumb'>
            Dr.{docName}
          </Breadcrumb.Item>
        </Breadcrumb>

        <h4 className='heading mb-2'>Dr.{docName}</h4>

        <div className='video-layout d-column d-md-flex gap-4'>
          <div className='video-box my-2'>
            <img src={thumbnail} alt='video' />
            <div className='videoOverlay'></div>

            <div className='play-btn'>
              <FaPlay onClick={() => navigate("/play-video/1")} />
            </div>
          </div>

          <div className='details-card my-2'>
            <h4>Video Details</h4>

            <div className='detail-item'>
              <span>Doctor Name</span>
              <p>Dr.{docName}</p>
            </div>

            <div className='detail-item'>
              <span>Representative Name</span>
              <p>Piyush Roy</p>
            </div>

            <div className='detail-item'>
              <span>Submitted Date</span>
              <p>12-March-2026</p>
            </div>

            <button
              onClick={() => setShowForm(true)}
              className='videoActionBtn upload'
            >
              <img src={upload} alt='upload' /> Re-Upload
            </button>

            <button
              // onClick={() => handleDelete(videoId, docName)}
              className='videoActionBtn delete'
            >
              <img src={trash} alt='trash' /> Delete
            </button>
          </div>
        </div>
        <UploadPopup show={showForm} onClose={() => setShowForm(false)} />
        {/* <VideoPopup show={fullscreen} onClose={() => setFullscreen(false)} /> */}
      </div>
    </section>
  );
};

export default VideoPage;
