"use client";

import React, { useId } from "react";

interface RibbonCurveProps {
  className?: string;
  flipY?: boolean;
}

export function RibbonCurve({ className = "", flipY = false }: RibbonCurveProps) {
  const uid = useId().replace(/:/g, "");
  const grad1 = `yf-ribbon-grad-1-${uid}`;
  const grad2 = `yf-ribbon-grad-2-${uid}`;
  const grad3 = `yf-ribbon-grad-3-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 415 1920 365"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`${flipY ? "-scale-y-100" : ""} ${className}`}
    >
      <defs>
        <linearGradient
          id={grad1}
          x1="-6926.107"
          y1="-1465.703"
          x2="-5984.056"
          y2="-1465.703"
          gradientTransform="translate(-4718.539 2009.92) scale(-1 1)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#fff" />
          <stop offset=".659" stopColor="#57c9ee" />
          <stop offset="1" stopColor="#00ade6" />
        </linearGradient>
        <linearGradient
          id={grad2}
          x1="4710.215"
          y1="-1458.13"
          x2="5764.424"
          y2="-1458.13"
          gradientTransform="translate(-5033.812 2009.92)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#fff" />
          <stop offset=".659" stopColor="#57c9ee" />
          <stop offset="1" stopColor="#00ade6" />
        </linearGradient>
        <linearGradient
          id={grad3}
          x1="2585.739"
          y1="-1325.646"
          x2="3026.848"
          y2="-1325.646"
          gradientTransform="translate(-1923.302 1947.86) rotate(2.249)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#fff" />
          <stop offset=".117" stopColor="#fafdfe" />
          <stop offset=".241" stopColor="#edf9fd" />
          <stop offset=".37" stopColor="#d8f2fb" />
          <stop offset=".5" stopColor="#bae9f8" />
          <stop offset=".632" stopColor="#94dcf4" />
          <stop offset=".766" stopColor="#65cdef" />
          <stop offset=".899" stopColor="#2ebcea" />
          <stop offset="1" stopColor="#00ade6" />
        </linearGradient>
      </defs>
      <path
        fill="#fcc906"
        d="M845.993 756.299s197.939 17.035 432.665-88.881c210.572-95.018 401.625-191.124 627.133-192.214 0 0-134.531 2.616-402.024 129.472-267.492 126.855-491.345 202.782-657.254 151.546l-.52.077Z"
      />
      <path
        fill={`url(#${grad1})`}
        d="M1920 423.214c-76.337 9.742-169.963 28.158-277.971 64.582-198.216 66.847-376.512 177.425-376.512 177.425s230.511-120.406 471.85-179.023C1804.78 469.825 1866.06 463.58 1920 461.851v-38.637Z"
      />
      <path
        fill="#fcc906"
        d="M654.731 656.44C458.145 578.607 189.995 477.634-2.174 461.415v16.266c83.54 13.428 251.32 37.028 452.281 117.514 278.46 111.525 449.912 172.538 615.821 121.302 0 0-151.812 42.641-411.197-60.057Z"
      />
      <path
        fill={`url(#${grad2})`}
        d="M-1.792 426.591c76.337 9.742 169.738 28.568 277.97 64.582 205.148 68.262 454.433 185.816 454.433 185.816s-297.611-120.81-549.77-187.414c-66.878-17.664-118.886-25.182-182.633-33.072v-29.912Z"
      />
      <path
        fill={`url(#${grad3})`}
        d="M845.993 756.093s138.728 19.089 308.316-41.305c0 0-141.035 44.637-308.316 41.305Z"
      />
    </svg>
  );
}
