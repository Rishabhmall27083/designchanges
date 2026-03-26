// import MoreVertIcon from "@mui/icons-material/MoreVert";
// import { CircularProgressbar } from "react-circular-progressbar";
// import "react-circular-progressbar/dist/styles.css";
// import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
// import KeyboardArrowUpOutlinedIcon from "@mui/icons-material/KeyboardArrowUpOutlined";

// const Featured = () => {
//   return (
//     <>
//     <style>
// {`
// .featured {
//   flex: 2;
//   max-width: 400px; /* max width for large screens */
//   width: 100%;       /* responsive width */
//   height: auto;      /* height adjusts to content */
//   box-shadow: 2px 4px 10px 1px rgba(201, 201, 201, 0.47);
//   padding: 10px;
//   border-radius: 8px;
//   background: #fff;

//   .top {
//     display: flex;
//     align-items: center;
//     justify-content: space-between;
//     color: gray;

//     .title {
//       font-size: 16px;
//       font-weight: 500;
//     }
//   }

//   .bottom {
//     padding: 20px 0;
//     display: flex;
//     flex-direction: column;
//     align-items: center;
//     justify-content: center;
//     gap: 15px;

//     .featuredChart {
//       width: 100px;
//       height: 100px;
//     }

//     .title {
//       font-weight: 500;
//       color: gray;
//     }

//     .amount {
//       font-size: 30px;
//     }

//     .desc {
//       font-weight: 300;
//       font-size: 12px;
//       color: gray;
//       text-align: center;
//       max-width: 250px;
//     }

//     .summary {
//       width: 100%;
//       display: flex;
//       align-items: center;
//       justify-content: space-between;

//       .item {
//         text-align: center;

//         .itemTitle {
//           font-size: 14px;
//           color: gray;
//         }

//         .itemResult {
//           display: flex;
//           align-items: center;
//           margin-top: 10px;
//           font-size: 14px;

//           &.positive {
//             color: green;
//           }

//           &.negative {
//             color: red;
//           }
//         }
//       }
//     }
//   }

//   /* Medium screens */
//   @media (max-width: 1024px) {
//     max-width: 350px;
//     padding: 10px;

//     .bottom .featuredChart {
//       width: 90px;
//       height: 90px;
//     }

//     .bottom .amount {
//       font-size: 26px;
//     }

//     .bottom .desc {
//       font-size: 11px;
//     }
//   }

//   /* Tablets */
//   @media (max-width: 768px) {
//     max-width: 100%;
//     padding: 15px;

//     .top {
//       flex-direction: column;
//       align-items: flex-start;

//       .title {
//         font-size: 14px;
//       }
//     }

//     .bottom {
//       gap: 10px;

//       .featuredChart {
//         width: 80px;
//         height: 80px;
//       }

//       .amount {
//         font-size: 24px;
//       }

//       .desc {
//         font-size: 11px;
//       }

//       .summary {
//         flex-direction: column;
//         gap: 10px;

//         .item {
//           width: 100%;
//         }
//       }
//     }
//   }

//   /* Small mobile */
//   @media (max-width: 480px) {
//     padding: 10px;

//     .bottom .featuredChart {
//       width: 70px;
//       height: 70px;
//     }

//     .bottom .amount {
//       font-size: 22px;
//     }

//     .bottom .desc {
//       font-size: 10px;
//     }
//   }
// }
// `}
// </style>
    
//     <div className="featured">
//       <div className="top">
//         <h1 className="title">Total Revenue</h1>
//         <MoreVertIcon fontSize="small" />
//       </div>
//       <div className="bottom">
//         <div className="featuredChart">
//           <CircularProgressbar value={70} text={"70%"} strokeWidth={5} />
//         </div>
//         <p className="title">Total sales made today</p>
//         <p className="amount">$420</p>
//         <p className="desc">
//           Previous transactions processing. Last payments may not be included.
//         </p>
//         <div className="summary">
//           <div className="item">
//             <div className="itemTitle">Target</div>
//             <div className="itemResult negative">
//               <KeyboardArrowDownIcon fontSize="small"/>
//               <div className="resultAmount">$12.4k</div>
//             </div>
//           </div>
//           <div className="item">
//             <div className="itemTitle">Last Week</div>
//             <div className="itemResult positive">
//               <KeyboardArrowUpOutlinedIcon fontSize="small"/>
//               <div className="resultAmount">$12.4k</div>
//             </div>
//           </div>
//           <div className="item">
//             <div className="itemTitle">Last Month</div>
//             <div className="itemResult positive">
//               <KeyboardArrowUpOutlinedIcon fontSize="small"/>
//               <div className="resultAmount">$12.4k</div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div></>
//   );
// };

// export default Featured;



///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpOutlinedIcon from "@mui/icons-material/KeyboardArrowUpOutlined";

const Featured = () => {
  return (
    <>
      <style>
        {`
        .featured {
          width: 100%;
          max-width: 400px;
          height: 330px; /* adjustable parent height */
          box-shadow: 2px 4px 10px rgba(201, 201, 201, 0.47);
          padding: 15px;
          border-radius: 8px;
          background: #fff;
          display: flex;
          flex-direction: column;
          gap: 10px;

          /* prevent inner content from stretching */
          justify-content: flex-start;
          align-items: flex-start;
        }

        .top {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex: 0 0 auto; /* fixed height, don't stretch */
        }

        .top .title {
          font-size: 1rem;
          font-weight: 500;
        }

        .bottom {
          width: 100%;
          flex: 0 0 auto; /* don't stretch */
          display: flex;
          flex-direction: column;
          align-items: center; /* center horizontally */
          justify-content: flex-start; /* don't stretch vertically */
          gap: 10px;
        }

        .featuredChart {
          width: 60px;
          height: 60px;
          flex: 0 0 auto;
        }

        .amount {
          font-size: 1rem;
          font-weight: 600;
        }

        .desc {
          font-size: 0.75rem;
          color: gray;
          text-align: center;
          max-width: 200px;
        }

        .summary {
          width: 100%;
          display: flex;
          justify-content: space-between;
          gap: 5px;
        }

        .summary .item {
          flex: 0 0 auto; /* prevent stretching */
          text-align: center;
        }

        .itemTitle {
          font-size: 0.75rem;
          color: gray;
        }

        .itemResult {
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
        }

        .itemResult.positive { color: green; }
        .itemResult.negative { color: red; }

        .itemResult .resultAmount { margin-left: 3px; }
      `}
      </style>

      <div className="featured">
        <div className="top">
          <h1 className="title">Total Revenue</h1>
          <MoreVertIcon fontSize="small" />
        </div>

        <div className="bottom">
          <div className="featuredChart">
            <CircularProgressbar value={70} text={"70%"} strokeWidth={5} />
          </div>
          <p className="title">Total sales made today</p>
          <p className="amount">$420</p>
          <p className="desc">
            Previous transactions processing. Last payments may not be included.
          </p>

          <div className="summary">
            <div className="item">
              <div className="itemTitle">Target</div>
              <div className="itemResult negative">
                <KeyboardArrowDownIcon fontSize="small" />
                <div className="resultAmount">$12.4k</div>
              </div>
            </div>
            <div className="item">
              <div className="itemTitle">Last Week</div>
              <div className="itemResult positive">
                <KeyboardArrowUpOutlinedIcon fontSize="small" />
                <div className="resultAmount">$12.4k</div>
              </div>
            </div>
            <div className="item">
              <div className="itemTitle">Last Month</div>
              <div className="itemResult positive">
                <KeyboardArrowUpOutlinedIcon fontSize="small" />
                <div className="resultAmount">$12.4k</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Featured;