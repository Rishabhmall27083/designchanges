// import "./chart.scss";
// import {
//   AreaChart,
//   Area,
//   XAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// const data = [
//   { name: "January", Total: 1200 },
//   { name: "February", Total: 2100 },
//   { name: "March", Total: 800 },
//   { name: "April", Total: 1600 },
//   { name: "May", Total: 900 },
//   { name: "June", Total: 1700 },
// ];

// const Chart = ({ aspect, title }) => {
//   return (
//     <div className="chart">
//       <div className="title">{title}</div>
//       <ResponsiveContainer width="100%" aspect={aspect}>
//         <AreaChart
//           width={730}
//           height={250}
//           data={data}
//           margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
//         >
//           <defs>
//             <linearGradient id="total" x1="0" y1="0" x2="0" y2="1">
//               <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
//               <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
//             </linearGradient>
//           </defs>
//           <XAxis dataKey="name" stroke="gray" />
//           <CartesianGrid strokeDasharray="3 3" className="chartGrid" />
//           <Tooltip />
//           <Area
//             type="monotone"
//             dataKey="Total"
//             stroke="#8884d8"
//             fillOpacity={1}
//             fill="url(#total)"
//           />
//         </AreaChart>
//       </ResponsiveContainer>
//     </div>
//   );
// };

// export default Chart;



////////////////////////////////////////////////////////////////////////////////////
// import "./chart.scss";
// import {
//   AreaChart,
//   Area,
//   XAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// const data = [
//   { name: "January", Total: 1200 },
//   { name: "February", Total: 2100 },
//   { name: "March", Total: 800 },
//   { name: "April", Total: 1600 },
//   { name: "May", Total: 900 },
//   { name: "June", Total: 1700 },
// ];

// const Chart = ({ aspect, title }) => {
//   return (
//     <>
//     <style>
//       {`
//   .chart {
//   width: 100%;          
//   padding: 15px;
//   color: gray;
//   border-radius: 10px;
//   background-color: #fff;
//   box-shadow: 2px 4px 10px 1px rgba(201, 201, 201, 0.3);

//   .title {
//     font-size: 18px;
//     font-weight: 600;
//     margin-bottom: 15px;
//     text-align: center;
//   }

//   .chartGrid {
//     stroke: rgb(228, 225, 225);
//   }
// }

// /* Multiple charts wrapper */
// .chartsWrapper {
//   display: flex;
//   flex-wrap: wrap;
//   gap: 20px;

//   @media (max-width: 768px) {
//     flex-direction: column; // stack charts on mobile
//   }
// }

// /* Mobile tweaks */
// @media (max-width: 600px) {
//   .chart {
//     padding: 12px;
//     margin-bottom: 15px;
//   }
// }
      
      
      
//       `}</style>
//     <div className="chart">
//       <div className="title">{title}</div>
//       {/* 🔥 Fixed height ensures chart fully visible on mobile */}
//       <ResponsiveContainer width="100%" height={300}>
//         <AreaChart
//           data={data}
//           margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
//         >
//           <defs>
//             <linearGradient id="total" x1="0" y1="0" x2="0" y2="1">
//               <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
//               <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
//             </linearGradient>
//           </defs>
//           <XAxis dataKey="name" stroke="gray" />
//           <CartesianGrid strokeDasharray="3 3" className="chartGrid" />
//           <Tooltip />
//           <Area
//             type="monotone"
//             dataKey="Total"
//             stroke="#8884d8"
//             fillOpacity={1}
//             fill="url(#total)"
//           />
//         </AreaChart>
//       </ResponsiveContainer>
//     </div></>
//   );
// };

// export default Chart;





////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////



// import {
//   AreaChart,
//   Area,
//   XAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// const data = [
//   { name: "January", Total: 1200 },
//   { name: "February", Total: 2100 },
//   { name: "March", Total: 800 },
//   { name: "April", Total: 1600 },
//   { name: "May", Total: 900 },
//   { name: "June", Total: 1700 },
// ];

// const Chart = ({ aspect, title }) => {
//   return (
//     <>
//       <style>
//         {`
//         .chart {
//           width: 80%;
//           padding: 15px;
//           color: gray;
//           border-radius: 10px;
//           background-color: #fff;
//           box-shadow: 2px 4px 10px 1px rgba(201, 201, 201, 0.3);
//           margin-bottom: 20px;
//         }

//         .chart .title {
//           font-size: 18px;
//           font-weight: 600;
//           margin-bottom: 15px;
//           text-align: center;
//         }

//         .chartGrid {
//           stroke: rgb(228, 225, 225);
//         }

//         /* Multiple charts wrapper */
//         .chartsWrapper {
//           display: flex;
//           flex-wrap: wrap;
//           gap: 20px;
//         }

//         /* Stack charts on tablet and mobile */
//         @media (max-width: 768px) {
//           .chartsWrapper {
//             flex-direction: column;
//           }
//         }

//         /* Mobile tweaks for chart */
//         @media (max-width: 600px) {
//           .chart {
//             padding: 12px;
//           }
//         }
//         `}
//       </style>

//       <div className="chart">
//         <div className="title">{title}</div>
//         <ResponsiveContainer width="100%" height={300}>
//           <AreaChart
//             data={data}
//             margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
//           >
//             <defs>
//               <linearGradient id="total" x1="0" y1="0" x2="0" y2="1">
//                 <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
//                 <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
//               </linearGradient>
//             </defs>
//             <XAxis dataKey="name" stroke="gray" />
//             <CartesianGrid strokeDasharray="3 3" className="chartGrid" />
//             <Tooltip />
//             <Area
//               type="monotone"
//               dataKey="Total"
//               stroke="#8884d8"
//               fillOpacity={1}
//               fill="url(#total)"
//             />
//           </AreaChart>
//         </ResponsiveContainer>
//       </div>
//     </>
//   );
// };

// export default Chart;



/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
import {
  AreaChart,
  Area,
  XAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "January", Total: 1200 },
  { name: "February", Total: 2100 },
  { name: "March", Total: 800 },
  { name: "April", Total: 1600 },
  { name: "May", Total: 900 },
  { name: "June", Total: 1700 },
];

const Chart = ({ title }) => {
  return (
    <>
      <style>
        {`
        .chart {
          width: 100%;
          padding: 15px;
          color: gray;
          border-radius: 10px;
          background-color: #fff;
          box-shadow: 2px 4px 10px 1px rgba(201, 201, 201, 0.3);
          margin-bottom: 20px;

          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .chart .title {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 15px;
          text-align: center;
          flex-shrink: 0; /* Keep title fixed */
        }

        .chartGrid {
          stroke: rgb(228, 225, 225);
        }

        /* Multiple charts wrapper */
        .chartsWrapper {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          justify-content: center;
        }

        /* Stack charts on tablet and mobile */
        @media (max-width: 768px) {
          .chartsWrapper {
            flex-direction: column;
          }
        }

        /* Mobile tweaks for chart */
        @media (max-width: 600px) {
          .chart {
            padding: 12px;
          }
        }
        `}
      </style>

      <div className="chart">
        <div className="title">{title}</div>
        {/* Keep chart responsive below title */}
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart
            data={data}
            margin={{ top: 0, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="total" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="name" stroke="gray" />
            <CartesianGrid strokeDasharray="3 3" className="chartGrid" />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="Total"
              stroke="#8884d8"
              fillOpacity={1}
              fill="url(#total)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </>
  );
};

export default Chart;