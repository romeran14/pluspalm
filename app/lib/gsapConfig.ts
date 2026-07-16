"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {ScrollSmoother} from "gsap/ScrollSmoother"; 
import { useGSAP } from "@gsap/react";
import DrawSVGPlugin from "gsap/DrawSVGPlugin";
import { Observer } from "gsap/Observer";
//@ts-expect-error dev
if (typeof window !== "undefined" && !gsap.core.globals()["ScrollTrigger"]  && !gsap.core.globals()["ScrollSmoother"] && !gsap.core.globals()["useGSAP"] && !gsap.core.globals()["DrawSVGPlugin"] && !gsap.core.globals()["Observer"]) {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother, useGSAP, DrawSVGPlugin, Observer);
}
export { gsap, ScrollTrigger, ScrollSmoother, useGSAP, DrawSVGPlugin, Observer};