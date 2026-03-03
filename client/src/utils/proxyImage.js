// // export function proxiedImage(src) {
// //   if (!src) return src;
// //   try {
// //     const u = new URL(src);
// //     if (u.hostname === 'res.cloudinary.com') {
// //       return `/api/proxy?url=${encodeURIComponent(src)}`;
// //     }
// //   } catch (e) {
// //     // not an absolute URL
// //   }
// //   return src;
// // }



// // export function proxiedImage(src) {
// //   if (!src) return "";

// //   // Cloudinary images
// //   if (src.includes("res.cloudinary.com")) {
// //     return `/api/proxy?url=${encodeURIComponent(src)}`;
// //   }

// //   // If already full URL
// //   if (src.startsWith("http")) {
// //     return src;
// //   }

// //   // Local uploaded image
// //   return `${import.meta.env.VITE_API_URL}/${src}`;
// // }




// // export function proxiedImage(src) {
// //   if (!src) return "";

// //   // If full URL (Cloudinary etc)
// //   if (src.startsWith("http")) {
// //     return src;
// //   }

// //   // Local uploaded image
// //   return `${import.meta.env.VITE_API_URL}/${src}`;
// // }



// export function proxiedImage(src) {
//   if (!src) return "";

//   // External URL
//   if (src.startsWith("http")) return src;

//   // Local uploaded image
//   const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

//   // Ensure no double slashes
//   return src.startsWith("/") ? `${baseUrl}${src}` : `${baseUrl}/${src}`;
// }




// frontend/src/utils/proxyImage.js
export function proxiedImage(src) {
  if (!src) return "";

  // External URL (Cloudinary, etc)
  if (src.startsWith("http")) {
    // Use proxy for all external URLs
    return `/api/proxy/image?url=${encodeURIComponent(src)}`;
  }

  // Local uploaded image
  const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

  // Construct full URL and use proxy
  const fullUrl = src.startsWith("/") ? `${baseUrl}${src}` : `${baseUrl}/${src}`;
  return `/api/proxy/image?url=${encodeURIComponent(fullUrl)}`;
}
