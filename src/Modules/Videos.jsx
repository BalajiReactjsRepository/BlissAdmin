import React, { useEffect, useState } from "react";
import { FaPlay } from "react-icons/fa";
import { IoIosSearch } from "react-icons/io";
import { useStore } from "../store/ContextUi";
import Breadcrumb from "react-bootstrap/Breadcrumb";
import { SlCalender } from "react-icons/sl";
import { NavLink, useNavigate } from "react-router-dom";
import { onErrorHandler } from "../utils/ErrorHandler";
import { apiCaller } from "../api/apiCaller";
import api from "../api/axiosConfig";
import { ENDPOINTS } from "../api/endpoints";
import "./customStyles.css";

const dummyVideos = Array(12).fill({
  name: "Dr. Arun Kumar",
  specialization: "Neurology",
  date: "12-March-2026",
  duration: "04:00",
  image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600",
});

const Videos = () => {
  const { tseName, selectedTseId, setDocName } = useStore();
  const [videosData, setVideosData] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  console.log(loading);

  useEffect(() => {
    if (selectedTseId) {
      apiCaller({
        apiCall: () =>
          api.post(ENDPOINTS.GET_VIDEOS, {
            tseId: selectedTseId,
          }),

        onSuccess: (response) => {
          const { data, result } = response.data;

          setVideosData(data || []);
          setCount(result || 0);
        },

        onError: (err) => {
          console.log(err);

          onErrorHandler(err, navigate);
        },

        setLoading,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTseId]);

  const navigate = useNavigate();

  const handleVideo = (index, name) => {
    setDocName(name);
    navigate(`/videos/${index}`);
  };
  console.log(videosData, "balaji");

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
            className='activeCrumb'
          >
            {tseName} Videos
          </Breadcrumb.Item>
        </Breadcrumb>
        <div className='d-column d-md-flex align-items-md-center justify-content-md-between'>
          <h4 className='heading'>{tseName} Submitted Videos (12)</h4>
          <div className='input-container my-3'>
            <input
              type='text'
              className='form-control searchInput'
              placeholder='Search by Dr name, Specialization '
              maxLength={100}
            />

            <button
              type='button'
              className='toggle-btn border-0 bg-transparent toggle-btn'
              // onClick={}
            >
              <IoIosSearch className='icon' />
            </button>
          </div>
        </div>
      </div>

      <div className='video-grid'>
        {dummyVideos.map((video, index) => (
          <div
            className='video-card'
            key={index}
            onClick={() => handleVideo(index, video.name)}
          >
            <div className='thumbnail'>
              <img src={video.image} alt='video' className='w-100' />

              <div className='play-icon'>
                <FaPlay />
              </div>

              <span className='duration'>{video.duration}</span>
            </div>

            <div className='video-info'>
              <small className='date d-flex align-items-center gap-1'>
                <SlCalender /> {video.date}
              </small>
              <p className='mb-0 mt-2 fw-semibold'>{video.name}</p>
              <p className='spec'>{video.specialization}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Videos;
