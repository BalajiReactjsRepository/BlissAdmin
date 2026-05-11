import React from "react";
import { useState } from "react";
import Modal from "react-bootstrap/Modal";
import { FiUpload } from "react-icons/fi";
import { onSuccess } from "../utils/ErrorHandler";

const UploadPopup = ({ show, onClose }) => {
  const [file, setFile] = useState(null);
  console.log("Selected file:", file);

  const MAX_SIZE = 500 * 1024 * 1024; // 500 MB

  const handleFileChange = (e) => {
    const selected = e.target.files[0];

    if (!selected) return;

    if (selected.size > MAX_SIZE) {
      alert("File size should not exceed 500 MB");

      e.target.value = "";
      setFile(null);
      return;
    }
    setFile(selected);
  };

  const handleUploadVideo = () => {
    if (!file) return;
    onSuccess("Video Uploaded Successfully");
    onClose();
  };

  return (
    <div>
      <Modal show={show} onHide={onClose}>
        <Modal.Header closeButton>
          <Modal.Title>Re-Upload Video</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className='doctor-info'>
            <h4>Dr.Arun Kumar</h4>
            <p>Neurology</p>
          </div>

          <div className='upload-box'>
            <FiUpload className='upload-icon' />

            <p className='upload-text'>Tap to Upload or Record Video</p>

            <span className='upload-subtext'>Max Size:500MB</span>

            <label className='browse-btn'>
              {file ? file?.name : "Browse Files"}
              <input
                type='file'
                accept='video/*'
                onChange={handleFileChange}
                hidden
              />
            </label>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button
            className='login-btn'
            onClick={handleUploadVideo}
            disabled={!file}
          >
            Submit
          </button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default UploadPopup;
