// import useFetch from '../hooks/useFetch'
// import '../components/featured.css'

// const Featured = () => {
//     const { data, loading, error } = useFetch(
//        "http://localhost:8000/api/hotel/CountByCity?cities=Bhopal,Indore"
//     );
  
//     return (
//       <div className="featured">
//         {loading ? (
//           "Loading please wait"
//         ) : (
//           <>
//             <div className="featuredItem">
//               <img
//                 src="https://cf.bstatic.com/xdata/images/city/max500/957801.webp?k=a969e39bcd40cdcc21786ba92826063e3cb09bf307bcfeac2aa392b838e9b7a5&o="
//                 alt=""
//                 className="featuredImg"
//               />
//               <div className="featuredTitles">
//                 <h1>Bhopal</h1>
//                 <h2>{data[0]} properties</h2>
//               </div>
//             </div>
  
//             <div className="featuredItem">
//               <img
//                 src="https://cf.bstatic.com/xdata/images/city/max500/690334.webp?k=b99df435f06a15a1568ddd5f55d239507c0156985577681ab91274f917af6dbb&o="
//                 alt=""
//                 className="featuredImg"
//               />
//               <div className="featuredTitles">
//                 <h1>Indore</h1>
//                 <h2>{data[1]} properties</h2>
//               </div>
//             </div>
//             <div className="featuredItem">
//               <img
//                 src="https://cf.bstatic.com/xdata/images/city/max500/689422.webp?k=2595c93e7e067b9ba95f90713f80ba6e5fa88a66e6e55600bd27a5128808fdf2&o="
//                 alt=""
//                 className="featuredImg"
//               />
//               <div className="featuredTitles">
//                 <h1>Jabalpur</h1>
//                 <h2>{data[2]} properties</h2>
//               </div>
//             </div>
//           </>
//         )}
//       </div>
//     );
//   };
  
//   export default Featured;
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
import useFetch from "../hooks/useFetch";

const Featured = () => {
  const { data, loading, error } = useFetch(
    "http://localhost:8000/api/hotel/CountByCity?cities=Bhopal,Indore,Jabalpur"
  );

  return (
    <>
    <style>
      {`
      .featured {
  width: 100%;
  max-width: 1200px;
  margin: 50px auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.featuredItem {
  position: relative;
  height: 220px;
  border-radius: 15px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.featuredItem:hover {
  transform: scale(1.05);
}

.featuredImg {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Dark overlay */
.overlay {
  position: absolute;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.7),
    rgba(0, 0, 0, 0.2)
  );
  top: 0;
  left: 0;
}

.featuredTitles {
  position: absolute;
  bottom: 20px;
  left: 20px;
  color: white;
}

.featuredTitles h1 {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
}

.featuredTitles h2 {
  margin: 5px 0 0;
  font-size: 16px;
  font-weight: 400;
}

.loader {
  text-align: center;
  font-size: 18px;
  font-weight: 500;
}
      
      `}</style>
    <div className="featured">
      {loading ? (
        <div className="loader">Loading please wait...</div>
      ) : (
        <>
          {/* Bhopal */}
          <div className="featuredItem">
            <img
              src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
              alt=""
              className="featuredImg"
            />
            <div className="overlay"></div>
            <div className="featuredTitles">
              <h1>Bhopal</h1>
              <h2>{data[0]} Properties</h2>
            </div>
          </div>

          {/* Indore */}
          <div className="featuredItem">
            <img
              src="https://images.unsplash.com/photo-1597047084897-51e81819a499"
              alt=""
              className="featuredImg"
            />
            <div className="overlay"></div>
            <div className="featuredTitles">
              <h1>Indore</h1>
              <h2>{data[1]} Properties</h2>
            </div>
          </div>

          {/* Jabalpur */}
          <div className="featuredItem">
            <img
              src="https://images.unsplash.com/photo-1627894483216-2138af692e32"
              alt=""
              className="featuredImg"
            />
            <div className="overlay"></div>
            <div className="featuredTitles">
              <h1>Jabalpur</h1>
              <h2>{data[2]} Properties</h2>
            </div>
          </div>

         <div className="featuredItem">
  <img
    src="https://images.unsplash.com/photo-1600508774634-4e11d34730e2" // Ujjain temple vibe
    alt="Ujjain"
    className="featuredImg"
  />
  <div className="overlay"></div>
  <div className="featuredTitles">
    <h1>Ujjain</h1>
    <h2>{data[0]} Properties</h2>
  </div>
</div>

<div className="featuredItem">
  <img
    src="https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=1000&q=60"
    alt="Kashmir"
    className="featuredImg"
  />
  <div className="overlay"></div>
  <div className="featuredTitles">
    <h1>Kashmir</h1>
    <h2>{data[1] || 0} Properties</h2>
  </div>
</div>


<div className="featuredItem">
  <img
    src="https://images.unsplash.com/photo-1587474260584-136574528ed5" // Goa beach
    alt="Goa"
    className="featuredImg"
  />
  <div className="overlay"></div>
  <div className="featuredTitles">
    <h1>Goa</h1>
    <h2>{data[2]} Properties</h2>
  </div>
</div>    </>
      )}
    </div></>
  );
};

export default Featured;