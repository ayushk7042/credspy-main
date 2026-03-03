// // import { useState, useEffect } from 'react';
// // import { getAds } from '../api';
// // //import { proxiedImage } from '../utils/proxyImage';



// // export default function AdSlot({ slot }) {
// //   const [ads, setAds] = useState([]);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     // Fetch public ads for the slot (ensures active + date range).
// //     // Add a timestamp param to avoid stale 304 cached responses during development.
// //     const params = { slot, public: 'true', _ts: Date.now() };
// //     getAds(params)
// //       .then((r) => {
// //         console.debug('AdSlot fetched', slot, 'status:', r.status, 'count:', (r.data || []).length, r.data);
// //         setAds(r.data || []);
// //       })
// //       .catch((err) => {
// //         console.debug('AdSlot fetch error', slot, err?.message || err);
// //         setAds([]);
// //       })
// //       .finally(() => setLoading(false));
// //   }, [slot]);

// //   if (loading) {
// //     return <div className="animate-pulse"><div className="h-32 bg-[var(--credspy-surface)] rounded-xl" /></div>;
// //   }

// //   if (!ads.length) {
// //     // show a demo banner so sidebar isn't empty and admins can see placement
// //     const demoSVG = 'data:image/svg+xml;utf8,' + encodeURIComponent(`
// //       <svg xmlns="http://www.w3.org/2000/svg" width="300" height="250">
// //         <rect width="100%" height="100%" fill="#0f172a" />
// //         <rect x="0" y="0" width="100%" height="100%" fill="rgba(245,158,11,0.06)" />
// //         <text x="50%" y="42%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="20" fill="#f59e0b">Demo Ad</text>
// //         <text x="50%" y="60%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#94a3b8">No active ads. Click to manage.</text>
// //       </svg>
// //     `);
// //     return (
// //       <div className={`ad-slot ad-slot-${slot} space-y-3 text-center`}>
// //         <a href="/admin/ads" className="block rounded-xl overflow-hidden border border-[var(--credspy-border)] bg-[var(--credspy-card)]">
// //           <img src={demoSVG} alt="Demo Ad" className="w-full h-auto object-cover" />
// //         </a>
// //         <div className="text-sm text-[var(--credspy-muted)]">
// //           No ads for <strong className="text-white">{slot}</strong>. <a href="/admin/ads" className="text-amber-400 hover:underline">Manage ads</a>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className={`ad-slot ad-slot-${slot} space-y-3`}>
// //       {ads.map((ad) => {
// //         // Proxy Cloudinary images through our backend to avoid browser tracking blocks.
// //         let imgSrc = ad.image || '';
// //         try {
// //           const u = new URL(imgSrc);
// //           if (u.hostname === 'res.cloudinary.com') {
// //             imgSrc = `/api/proxy?url=${encodeURIComponent(imgSrc)}`;
// //           }
// //         } catch (e) {
// //           // not a full URL, leave as-is
// //         }

// // //const imgSrc = ad.image ? proxiedImage(ad.image) : '';



// //         console.debug('AdSlot.render', ad._id, imgSrc);
// //         return (
// //           <div key={ad._id} className="rounded-xl overflow-hidden border border-[var(--credspy-border)] bg-[var(--credspy-card)] p-2">
// //             {ad.type === 'banner' && ad.image && (
// //               <a href={ad.link || '#'} target="_blank" rel="noopener noreferrer" className="block">
// //                 <img
// //                   src={imgSrc}
// //                   alt={ad.title || 'Ad'}
// //                   className="w-full h-auto object-cover"
// //                   crossOrigin="anonymous"
// //                   referrerPolicy="no-referrer"
// //                   loading="lazy"
// //                   onError={(e) => {
// //                     console.debug('Ad image load failed', ad._id, imgSrc);
// //                     e.currentTarget.onerror = null;
// //                     // inline SVG placeholder (amber themed)
// //                     e.currentTarget.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(`
// //                       <svg xmlns="http://www.w3.org/2000/svg" width="600" height="200">
// //                         <rect width="100%" height="100%" fill="#0f172a" />
// //                         <rect x="0" y="0" width="100%" height="100%" fill="rgba(245,158,11,0.08)" />
// //                         <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="20" fill="#f59e0b">Ad unavailable</text>
// //                       </svg>
// //                     `);
// //                   }}
// //                 />
// //               </a>
// //             )}
// //             {ad.type === 'script' && ad.script && (
// //               <div dangerouslySetInnerHTML={{ __html: ad.script }} />
// //             )}
// //             {ad.type === 'html' && ad.html && (
// //               <div className="p-3" dangerouslySetInnerHTML={{ __html: ad.html }} />
// //             )}
// //             {/* Debug: show resolved image URL */}
// //             {ad.image && (
// //               <div className="mt-2 text-xs text-[var(--credspy-muted)] break-words">
// //                 <strong className="text-white">URL:</strong> <span>{imgSrc}</span>
// //               </div>
// //             )}
// //           </div>
// //         );
// //       })}
// //     </div>
// //   );
// // }





// import { useState, useEffect } from 'react';
// import { getAds } from '../api';
// //import { proxiedImage } from '../utils/proxyImage';

// export default function AdSlot({ slot }) {
//   const [ads, setAds] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const params = {
//       slot,
//       public: 'true',
//       _ts: Date.now(), // cache bust
//     };

//     getAds(params)
//       .then((r) => {
//         console.debug(
//           const imageUrl = ad.image || ad.link || '';
//           const imgSrc = imageUrl
//             ? `http://localhost:5000/api/proxy/image?url=${encodeURIComponent(imageUrl)}`
//             : '';
//           slot,
//           'status:',
//           r.status,
//           'count:',
//           (r.data || []).length
//         );

// console.log("ADS DATA:", r.data); 

//         setAds(r.data || []);
//       })
//       .catch((err) => {
//         console.debug('AdSlot fetch error', slot, err?.message || err);
//         setAds([]);
//       })
//       .finally(() => setLoading(false));
//   }, [slot]);

//   if (loading) {
//     return (
//       <div className="animate-pulse">
//         <div className="h-32 bg-[var(--credspy-surface)] rounded-xl" />
//       </div>
//     );
//   }

//   // DEMO AD (no active ads)
//   if (!ads.length) {
//     const demoSVG =
//       'data:image/svg+xml;utf8,' +
//       encodeURIComponent(`
//         <svg xmlns="http://www.w3.org/2000/svg" width="300" height="250">
//           <rect width="100%" height="100%" fill="#0f172a" />
//           <rect width="100%" height="100%" fill="rgba(245,158,11,0.06)" />
//           <text x="50%" y="42%" text-anchor="middle" fill="#f59e0b" font-size="20">Demo Ad</text>
//           <text x="50%" y="60%" text-anchor="middle" fill="#94a3b8" font-size="12">
//             No active ads
//           </text>
//         </svg>
//       `);

//     return (
//       <div className={`ad-slot ad-slot-${slot} space-y-3 text-center`}>
//         <a
//           href="/admin/ads"
//           className="block rounded-xl overflow-hidden border border-[var(--credspy-border)] bg-[var(--credspy-card)]"
//         >
//           <img src={demoSVG} alt="Demo Ad" className="w-full h-auto" />
//         </a>
//         <div className="text-sm text-[var(--credspy-muted)]">
//           No ads for <strong className="text-white">{slot}</strong>.{' '}
//           <a href="/admin/ads" className="text-amber-400 hover:underline">
//             Manage ads
//           </a>
//         </div>
//       </div>
//     );
//   }

//   return (




//     <div className={`ad-slot ad-slot-${slot} space-y-3`}>
     



//       {ads.map((ad) => {    

// console.log("Single Ad:", ad); 

//         //const imgSrc = ad.image ? proxiedImage(ad.image) : '';

// // Prefer explicit ad.image only. Do NOT use ad.link as an image.
// const imageUrl = ad.image || '';
// const imgSrc = imageUrl ? proxiedImage(imageUrl) : '';



// console.log("Image URL:", imgSrc); 

//         console.debug('AdSlot.render', ad._id, imgSrc);

//         return (
//           <div
//             key={ad._id}
//             className="rounded-xl overflow-hidden border border-[var(--credspy-border)] bg-[var(--credspy-card)] p-2"
//           >
//             {ad.type === 'banner' && imgSrc && (
//               <a
//                 href={ad.link || '#'}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="block"
//               >
//                 {/* <img
//                   src={imgSrc}
//                   alt={ad.title || 'Advertisement'}
//                   className="w-full h-auto object-cover" */}
// {/* 
// <img
//   src={imgSrc}
//   alt={ad.title || 'Advertisement'}
//   className="max-h-[540px] sm:max-h-[520px] w-auto object-contain mx-auto"

//  */}

//  <img
//   src={imgSrc}
//   alt={ad.title || "Advertisement"}
//   className="w-full h-full object-contain"
 




//                   loading="lazy"
//                   crossOrigin="anonymous"
//                   referrerPolicy="no-referrer"
//                   onError={(e) => {
//                     e.currentTarget.onerror = null;
//                     e.currentTarget.src =
//                       'data:image/svg+xml;utf8,' +
//                       encodeURIComponent(`
//                         <svg xmlns="http://www.w3.org/2000/svg" width="600" height="200">
//                           <rect width="100%" height="100%" fill="#0f172a"/>
//                           <rect width="100%" height="100%" fill="rgba(245,158,11,0.08)"/>
//                           <text x="50%" y="50%" text-anchor="middle" fill="#f59e0b" font-size="18">
//                             Ad unavailable
//                           </text>
//                         </svg>
//                       `);
//                   }}
//                 />
//               </a>
//             )}

//             {ad.type === 'script' && ad.script && (
//               <div dangerouslySetInnerHTML={{ __html: ad.script }} />
//             )}

//             {ad.type === 'html' && ad.html && (
//               <div
//                 className="p-3"
//                 dangerouslySetInnerHTML={{ __html: ad.html }}
//               />
//             )}

//             {/* Debug URL */}
//             {ad.image && (
//               <div className="mt-2 text-xs text-[var(--credspy-muted)] break-words">
//                 <strong className="text-white">URL:</strong> {imgSrc}
//               </div>
//             )}
//           </div>
//         );
//       })}
//     </div>
//   );
// }










// import { useState, useEffect } from 'react';
// import { getAds } from '../api';
// import { proxiedImage } from '../utils/proxyImage';

// export default function AdSlot({ slot }) {
//   const [ads, setAds] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const params = {
//       slot,
//       public: 'true',
//       _ts: Date.now(), // cache bust
//     };

//     getAds(params)
//       .then((r) => {
//         console.log('ADS DATA:', r.data);
//         setAds(r.data || []);
//       })
//       .catch((err) => {
//         console.debug('AdSlot fetch error', slot, err?.message || err);
//         setAds([]);
//       })
//       .finally(() => setLoading(false));
//   }, [slot]);

//   if (loading) {
//     return (
//       <div className="animate-pulse">
//         <div className="h-32 bg-[var(--credspy-surface)] rounded-xl" />
//       </div>
//     );
//   }

//   if (!ads.length) {
//     const demoSVG =
//       'data:image/svg+xml;utf8,' +
//       encodeURIComponent(`
//         <svg xmlns="http://www.w3.org/2000/svg" width="300" height="250">
//           <rect width="100%" height="100%" fill="#0f172a" />
//           <rect width="100%" height="100%" fill="rgba(245,158,11,0.06)" />
//           <text x="50%" y="42%" text-anchor="middle" fill="#f59e0b" font-size="20">Demo Ad</text>
//           <text x="50%" y="60%" text-anchor="middle" fill="#94a3b8" font-size="12">
//             No active ads
//           </text>
//         </svg>
//       `);

//     return (
//       <div className={`ad-slot ad-slot-${slot} space-y-3 text-center`}>
//         <a
//           href="/admin/ads"
//           className="block rounded-2xl overflow-hidden border border-[var(--credspy-border)] bg-[var(--credspy-card)] shadow-md"
//         >
//           <img src={demoSVG} alt="Demo Ad" className="w-full h-auto" />
//         </a>
//         <div className="text-sm text-[var(--credspy-muted)]">
//           No ads for <strong className="text-white">{slot}</strong>.{' '}
//           <a href="/admin/ads" className="text-amber-400 hover:underline">
//             Manage ads
//           </a>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className={`ad-slot ad-slot-${slot} space-y-3`}>
//       {ads.map((ad) => {
//         const imageUrl = ad.image || '';
//         const imgSrc = imageUrl ? proxiedImage(imageUrl) : '';

//         return (
//           <div
//             key={ad._id}
//             className="rounded-2xl overflow-hidden border border-[var(--credspy-border)] bg-[var(--credspy-card)] p-3 shadow-lg hover:shadow-amber-500/20 transition-all duration-300"
//           >
//             {/* Banner Ad */}
//             {ad.type === 'banner' && imgSrc && (
//               <a
//                 href={ad.link || '#'}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="block"
//               >
//                 <img
//                   src={imgSrc}
//                   alt={ad.title || 'Advertisement'}
//                   className="w-full max-h-[420px] object-contain mx-auto transition-transform duration-500 hover:scale-105"
//                   loading="lazy"
//                   crossOrigin="anonymous"
//                   referrerPolicy="no-referrer"
//                   onError={(e) => {
//                     e.currentTarget.onerror = null;
//                     e.currentTarget.src =
//                       'data:image/svg+xml;utf8,' +
//                       encodeURIComponent(`
//                         <svg xmlns="http://www.w3.org/2000/svg" width="600" height="200">
//                           <rect width="100%" height="100%" fill="#0f172a"/>
//                           <rect width="100%" height="100%" fill="rgba(245,158,11,0.08)"/>
//                           <text x="50%" y="50%" text-anchor="middle" fill="#f59e0b" font-size="18">
//                             Ad unavailable
//                           </text>
//                         </svg>
//                       `);
//                   }}
//                 />
//               </a>
//             )}

//             {/* Script Ad */}
//             {ad.type === 'script' && ad.script && (
//               <div dangerouslySetInnerHTML={{ __html: ad.script }} />
//             )}

//             {/* HTML Ad */}
//             {ad.type === 'html' && ad.html && (
//               <div className="p-3" dangerouslySetInnerHTML={{ __html: ad.html }} />
//             )}

//             {/* Debug URL */}
//             {ad.image && (
//               <div className="mt-2 text-xs text-[var(--credspy-muted)] break-words">
//                 <strong className="text-white">URL:</strong> {imgSrc}
//               </div>
//             )}
//           </div>
//         );
//       })}
//     </div>
//   );
// }




import { useState, useEffect } from "react";
import { getAds } from "../api";
import { proxiedImage } from "../utils/proxyImage";

export default function AdSlot({ slot }) {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = {
      slot,
      public: "true",
      _ts: Date.now(),
    };

    getAds(params)
      .then((r) => {
        console.log("ADS DATA:", r.data);
        setAds(r.data || []);
      })
      .catch((err) => {
        console.debug("AdSlot fetch error", slot, err?.message || err);
        setAds([]);
      })
      .finally(() => setLoading(false));
  }, [slot]);

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-32 bg-[var(--credspy-surface)] rounded-xl" />
      </div>
    );
  }

  if (!ads.length) {
    const demoSVG =
      "data:image/svg+xml;utf8," +
      encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="300" height="250">
          <rect width="100%" height="100%" fill="#0f172a" />
          <rect width="100%" height="100%" fill="rgba(245,158,11,0.06)" />
          <text x="50%" y="42%" text-anchor="middle" fill="#f59e0b" font-size="20">Demo Ad</text>
          <text x="50%" y="60%" text-anchor="middle" fill="#94a3b8" font-size="12">
            No active ads
          </text>
        </svg>
      `);

    return (
      <div className={`ad-slot ad-slot-${slot} space-y-3 text-center`}>
        <a
          href="/admin/ads"
          className="block rounded-2xl overflow-hidden border border-[var(--credspy-border)] bg-[var(--credspy-card)] shadow-md"
        >
          <img src={demoSVG} alt="Demo Ad" className="w-full h-auto" />
        </a>
        <div className="text-sm text-[var(--credspy-muted)]">
          No ads for <strong className="text-white">{slot}</strong>.{" "}
          <a href="/admin/ads" className="text-amber-400 hover:underline">
            Manage ads
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={`ad-slot ad-slot-${slot} space-y-3`}>
      {ads.map((ad) => {
        // FIX: fallback to ad.link if ad.image is empty
        const imageUrl = ad.image || ad.link || "";
        const imgSrc = imageUrl ? proxiedImage(imageUrl) : "";

        return (
          <div
            key={ad._id}
            className="rounded-2xl overflow-hidden border border-[var(--credspy-border)] bg-[var(--credspy-card)] p-3 shadow-lg hover:shadow-amber-500/20 transition-all duration-300"
          >
             {/* {ad.type === "banner" && imgSrc && (
              <a
                href={ad.link || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
               
                  <img
  src={imgSrc}
  alt={ad.title || "Advertisement"}
  className="w-full h-full object-contain"
                  loading="lazy"
                  crossOrigin="anonymous"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "data:image/svg+xml;utf8," +
                      encodeURIComponent(`
                        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="200">
                          <rect width="100%" height="100%" fill="#0f172a"/>
                          <rect width="100%" height="100%" fill="rgba(245,158,11,0.08)"/>
                          <text x="50%" y="50%" text-anchor="middle" fill="#f59e0b" font-size="18">
                            Ad unavailable
                          </text>
                        </svg>
                      `);
                  }}
                />
              </a>
            )}  */}

{ad.type === "banner" && imgSrc && (
  <a
    href={ad.link || "#"}
    target="_blank"
    rel="noopener noreferrer"
    className="block w-full h-full"
  >
    <img
      src={imgSrc}
      alt={ad.title || "Advertisement"}
      className="w-full h-full object-contain"
      loading="lazy"
      crossOrigin="anonymous"
      referrerPolicy="no-referrer"
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src =
          "data:image/svg+xml;utf8," +
          encodeURIComponent(`
            <svg xmlns="http://www.w3.org/2000/svg" width="600" height="200">
              <rect width="100%" height="100%" fill="#0f172a"/>
              <rect width="100%" height="100%" fill="rgba(245,158,11,0.08)"/>
              <text x="50%" y="50%" text-anchor="middle" fill="#f59e0b" font-size="18">
                Ad unavailable
              </text>
            </svg>
          `);
      }}
    />
  </a>
)}



            {ad.type === "script" && ad.script && (
              <div dangerouslySetInnerHTML={{ __html: ad.script }} />
            )}

            {ad.type === "html" && ad.html && (
              <div className="p-3" dangerouslySetInnerHTML={{ __html: ad.html }} />
            )}

            {/* {imageUrl && (
              <div className="mt-2 text-xs text-[var(--credspy-muted)] break-words">
                <strong className="text-white">URL:</strong> {imgSrc}
              </div>
            )} */}
          </div>
        );
      })}
    </div>
  );
}
