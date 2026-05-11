import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { IoIosSearch } from "react-icons/io";
import { LiaDownloadSolid } from "react-icons/lia";
import { AiOutlinePlus } from "react-icons/ai";
import Cookies from "js-cookie";
import { LiaVideoSolid } from "react-icons/lia";
import { onSuccess } from "../utils/ErrorHandler";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/ContextUi";
import { onErrorHandler } from "../utils/ErrorHandler";
import { apiCaller } from "../api/apiCaller";
import api from "../api/axiosConfig";
import { ENDPOINTS } from "../api/endpoints";
import Loader from "../utils/Loader";

// const data = [
//   {
//     id: 1,
//     tseName: "Manohar Reddy",
//     empId: "EMP001",
//     headquarters: "Hyderabad",
//     region: "South",
//     submitted: "Yes",
//   },
//   {
//     id: 2,
//     tseName: "Ravi Kumar",
//     empId: "EMP002",
//     headquarters: "Bangalore",
//     region: "South",
//     submitted: "No",
//   },
//   {
//     id: 3,
//     tseName: "Anjali Sharma",
//     empId: "EMP003",
//     headquarters: "Delhi",
//     region: "North",
//     submitted: "Yes",
//   },
//   {
//     id: 4,
//     tseName: "Priya Singh",
//     empId: "EMP004",
//     headquarters: "Mumbai",
//     region: "West",
//     submitted: "No",
//   },
//   {
//     id: 5,
//     tseName: "Arjun Patel",
//     empId: "EMP005",
//     headquarters: "Ahmedabad",
//     region: "West",
//     submitted: "Yes",
//   },
// ];

const Dashboard = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [totalRecords, setTotalRecords] = useState(0);
  const [perPage, setPerPage] = useState(10);
  const [page, setPage] = useState(1);

  const navigate = useNavigate();

  const { setTseName, setSelectedTseId } = useStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const fetchPatients = () => {
    apiCaller({
      apiCall: () =>
        api.get(ENDPOINTS.GET_TSE, {
          params: {
            search: debouncedSearch,
            page,
            limit: perPage,
          },
        }),
      onSuccess: (data) => {
        console.log(data.data, "a");
        const list = data?.data ?? [];
        console.log(list, "b");
        const { total, page, limit, totalPages } = data?.pagination ?? {};

        setRecords(list);
        setTotalRecords(total);
      },
      onError: (err) => onErrorHandler(err, navigate),
      setLoading,
    });
  };

  useEffect(() => {
    fetchPatients();
    // eslint-disable-next-line
  }, [page, perPage, debouncedSearch]);

  const handleView = (id, name) => {
    setSelectedTseId(id);
    setTseName(name);
    navigate("/videos");
  };

  const handleReportsDownload = () => {
    try {
      onSuccess({ message: "Reports downloaded successfully." });
    } catch (error) {}
  };

  const columns = [
    {
      name: "TSE Name",
      selector: (row) => row.tse_name,
      cell: (row) => (
        <span title={row.tse_name}>
          {row.tse_name
            ? row.tse_name.length > 10
              ? row.tse_name.substring(0, 15) + "..."
              : row.tse_name
            : "NA"}
        </span>
      ),
      width: "200px",
    },
    {
      name: "Emp ID",
      selector: (row) => row.emp_code,
    },
    {
      name: "Headquarters",
      selector: (row) => row.headquarters,
      width: "140px",
    },
    {
      name: "Region",
      selector: (row) => row.region,
      width: "140px",
    },
    {
      name: "Submitted",
      selector: (row) => row.doctors_video_submitted,
    },
    {
      name: "Action",
      cell: (row) => (
        <button
          onClick={() =>
            row?.emp_code && handleView(row.emp_code, row.tse_name)
          }
          className='custBtn primaryBtn'
          style={{ fontSize: "0.8rem" }}
        >
          <LiaVideoSolid className='icon' /> View Videos
        </button>
      ),
      width: "200px",
    },
  ];

  const customStyles = {
    table: {
      style: {
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        overflow: "hidden",
      },
    },
    headRow: {
      style: {
        backgroundColor: "#861470",
        color: "white",
        fontWeight: "400",
        fontSize: "16px",
        minHeight: "40px",
        padding: "16px",
      },
    },
    rows: {
      style: {
        minHeight: "50px",
        "&:hover": {
          backgroundColor: "#f9fafb",
          cursor: "pointer",
        },
        padding: "16px",
      },
    },
    cells: {
      style: {
        fontSize: "14px",
      },
    },
  };

  console.log(records);

  return (
    <section className='component-container'>
      <h4 className='heading'>Monitor TSE submissions across India</h4>
      <div className='filter-sec d-flex justify-content-between align-items-center'>
        <div className='input-container my-3'>
          <input
            type='text'
            className='form-control searchInput'
            placeholder='Doctor Name, TSE Name, or Emp ID'
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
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
        <div className='btn-cont d-flex gap-2'>
          {/* <button className='custBtn primaryBtn'>
            <AiOutlinePlus className='icon' /> Register New Doctor
          </button> */}
          <button
            className='custBtn secondaryBtn d-flex align-items-center'
            onClick={handleReportsDownload}
          >
            <LiaDownloadSolid className='icon' />
            <span className='d-none d-md-block'>Report</span>
          </button>
        </div>
      </div>
      <DataTable
        columns={columns}
        data={records}
        customStyles={customStyles}
        key='patient_id'
        progressPending={loading}
        progressComponent={<Loader />}
        pagination
        paginationRowsPerPageOptions={[5, 10, 15, 20, 25]}
        noDataComponent={
          <div style={{ padding: "20px" }}>No Data Available</div>
        }
        fixedHeader
        paginationServer
        paginationTotalRows={totalRecords}
        paginationPerPage={perPage}
        perPage={perPage}
        onChangePage={(page) => setPage(page)}
        onChangeRowsPerPage={(newPerPage) => {
          setPerPage(newPerPage);
          setPage(1);
        }}
      />
    </section>
  );
};

export default Dashboard;
