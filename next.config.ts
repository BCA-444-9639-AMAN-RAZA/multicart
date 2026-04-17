import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: false,
  images:{
    remotePatterns:[
      {hostname:"lh3.googleusercontent.com"},
      {
        hostname:"res.cloudinary.com"
      }
    ]
  }
};

export default nextConfig;
