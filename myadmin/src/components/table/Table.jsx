
// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableHead from "@mui/material/TableHead";
// import TableRow from "@mui/material/TableRow";
// import Paper from "@mui/material/Paper";

// const List = () => {
//   const rows = [
//     {
//       id: 1143155,
//       product: "Acer Nitro 5",
//       img: "https://m.media-amazon.com/images/I/81bc8mA3nKL._AC_UY327_FMwebp_QL65_.jpg",
//       customer: "John Smith",
//       date: "1 March",
//       amount: 785,
//       method: "Cash on Delivery",
//       status: "Approved",
//     },
//     {
//       id: 2235235,
//       product: "Playstation 5",
//       img: "https://m.media-amazon.com/images/I/31JaiPXYI8L._AC_UY327_FMwebp_QL65_.jpg",
//       customer: "Michael Doe",
//       date: "1 March",
//       amount: 900,
//       method: "Online Payment",
//       status: "Pending",
//     },
//     {
//       id: 2342353,
//       product: "Redragon S101",
//       img: "https://m.media-amazon.com/images/I/71kr3WAj1FL._AC_UY327_FMwebp_QL65_.jpg",
//       customer: "John Smith",
//       date: "1 March",
//       amount: 35,
//       method: "Cash on Delivery",
//       status: "Pending",
//     },
//     {
//       id: 2357741,
//       product: "Razer Blade 15",
//       img: "https://m.media-amazon.com/images/I/71wF7YDIQkL._AC_UY327_FMwebp_QL65_.jpg",
//       customer: "Jane Smith",
//       date: "1 March",
//       amount: 920,
//       method: "Online",
//       status: "Approved",
//     },
//     {
//       id: 2342355,
//       product: "ASUS ROG Strix",
//       img: "https://m.media-amazon.com/images/I/81hH5vK-MCL._AC_UY327_FMwebp_QL65_.jpg",
//       customer: "Harold Carol",
//       date: "1 March",
//       amount: 2000,
//       method: "Online",
//       status: "Pending",
//     },
//   ];
//   return (
//     <>
//     <style>
//       {`
//       .table {
//   width: 100%;           // pura width le
//   overflow-x: auto;      // responsive me horizontal scroll allow kare
//   border-collapse: collapse;

//   .cellWrapper {
//     display: flex;
//     align-items: center;
//     flex-wrap: nowrap;   // cell content ek line me rahe
//     min-width: 150px;    // responsive me minimum width
//     gap: 10px;

//     .image {
//       width: 32px;
//       height: 32px;
//       border-radius: 50%;
//       object-fit: cover;
//     }
//   }

//   .status {
//     padding: 5px 10px;
//     border-radius: 5px;
//     font-weight: 500;

//     &.Approved {
//       color: green;
//       background-color: rgba(0, 128, 0, 0.15);
//     }
//     &.Pending {
//       color: goldenrod;
//       background-color: rgba(189, 189, 3, 0.1);
//     }
//   }
// }

// // Responsive fix for small screens
// @media (max-width: 768px) {
//   .table {
//     font-size: 14px;       // text chhota kare
//     display: block;        // table scroll ke liye block
//   }

//   .cellWrapper {
//     flex-wrap: wrap;       // small screen me wrap ho jaye
//   }
// }
      
      
//       `}
//     </style>
    
//     <TableContainer component={Paper} className="table">
//       <Table sx={{ minWidth: 650 }} aria-label="simple table">
//         <TableHead>
//           <TableRow>
//             <TableCell className="tableCell">Tracking ID</TableCell>
//             <TableCell className="tableCell">Product</TableCell>
//             <TableCell className="tableCell">Customer</TableCell>
//             <TableCell className="tableCell">Date</TableCell>
//             <TableCell className="tableCell">Amount</TableCell>
//             <TableCell className="tableCell">Payment Method</TableCell>
//             <TableCell className="tableCell">Status</TableCell>
//           </TableRow>
//         </TableHead>
//         <TableBody>
//           {rows.map((row) => (
//             <TableRow key={row.id}>
//               <TableCell className="tableCell">{row.id}</TableCell>
//               <TableCell className="tableCell">
//                 <div className="cellWrapper">
//                   <img src={row.img} alt="" className="image" />
//                   {row.product}
//                 </div>
//               </TableCell>
//               <TableCell className="tableCell">{row.customer}</TableCell>
//               <TableCell className="tableCell">{row.date}</TableCell>
//               <TableCell className="tableCell">{row.amount}</TableCell>
//               <TableCell className="tableCell">{row.method}</TableCell>
//               <TableCell className="tableCell">
//                 <span className={`status ${row.status}`}>{row.status}</span>
//               </TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>
//     </TableContainer></>
//   );
// };

// export default List;



//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

const List = () => {
  const rows = [
    { id: 1143155, product: "Acer Nitro 5", img: "https://m.media-amazon.com/images/I/81bc8mA3nKL._AC_UY327_FMwebp_QL65_.jpg", customer: "John Smith", date: "1 March", amount: 785, method: "Cash on Delivery", status: "Approved" },
    { id: 2235235, product: "Playstation 5", img: "https://m.media-amazon.com/images/I/31JaiPXYI8L._AC_UY327_FMwebp_QL65_.jpg", customer: "Michael Doe", date: "1 March", amount: 900, method: "Online Payment", status: "Pending" },
    { id: 2342353, product: "Redragon S101", img: "https://m.media-amazon.com/images/I/71kr3WAj1FL._AC_UY327_FMwebp_QL65_.jpg", customer: "John Smith", date: "1 March", amount: 35, method: "Cash on Delivery", status: "Pending" },
    { id: 2357741, product: "Razer Blade 15", img: "https://m.media-amazon.com/images/I/71wF7YDIQkL._AC_UY327_FMwebp_QL65_.jpg", customer: "Jane Smith", date: "1 March", amount: 920, method: "Online", status: "Approved" },
    { id: 2342355, product: "ASUS ROG Strix", img: "https://m.media-amazon.com/images/I/81hH5vK-MCL._AC_UY327_FMwebp_QL65_.jpg", customer: "Harold Carol", date: "1 March", amount: 2000, method: "Online", status: "Pending" },
  ];

  return (
    <>
      <style>{`
        .table {
          width: 100%;
        }

        .MuiTableContainer-root {
          overflow-x: auto; /* horizontal scroll for small screens */
        }

        .cellWrapper {
          display: flex;
          align-items: center;
          gap: 10px;

          .image {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            object-fit: cover;
          }
        }

        .status {
          padding: 5px 10px;
          border-radius: 5px;
          font-weight: 500;
        }
        .status.Approved {
          color: green;
          background-color: rgba(0,128,0,0.15);
        }
        .status.Pending {
          color: goldenrod;
          background-color: rgba(189,189,3,0.1);
        }

        /* Optional: smaller font on mobile */
        @media (max-width: 768px) {
          .tableCell {
            font-size: 13px;
          }
          .cellWrapper {
            flex-wrap: wrap;
          }
        }
      `}</style>

      <TableContainer component={Paper} className="table">
        <Table sx={{ minWidth: 800 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>Tracking ID</TableCell>
              <TableCell>Product</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Amount</TableCell>
              <TableCell>Payment Method</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id}>
                <TableCell>{row.id}</TableCell>
                <TableCell>
                  <div className="cellWrapper">
                    <img src={row.img} alt={row.product} className="image" />
                    {row.product}
                  </div>
                </TableCell>
                <TableCell>{row.customer}</TableCell>
                <TableCell>{row.date}</TableCell>
                <TableCell>{row.amount}</TableCell>
                <TableCell>{row.method}</TableCell>
                <TableCell>
                  <span className={`status ${row.status}`}>{row.status}</span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default List;