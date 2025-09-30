import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    // domains: ["images.pexels.com"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com",
      }
     
    ]
  }
};
module.exports = {
  images:{
    domains:["links.papareact.com","image.tmdb.org","images.pexels.com"],    
    
    }
}
export default nextConfig;
 