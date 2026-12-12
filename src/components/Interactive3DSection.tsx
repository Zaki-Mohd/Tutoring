"use client";

import React, { useEffect, useRef, useState } from "react";
import { Atom, Box, HeartPulse, Pause, Play, RotateCcw } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { useTheme } from "@/components/Providers";
import { useSectionGsap } from "@/components/GsapEffects";

type ModelId = "atom" | "heart" | "geometry";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

function rotatePoint(p: Vec3, rx: number, ry: number): Vec3 {
  // Rotate around Y
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  // Rotate around X
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

function project(p: Vec3, cx: number, cy: number, scale: number) {
  const fov = 4.2;
  const factor = fov / (fov + p.z);
  return {
    x: cx + p.x * scale * factor,
    y: cy + p.y * scale * factor,
    z: p.z,
    factor,
  };
}

// Precompute 3D icosahedron vertices & edges for Geometry model
const PHI = (1 + Math.sqrt(5)) / 2;
const RAW_ICO: Vec3[] = [
  { x: -1, y: PHI, z: 0 },
  { x: 1, y: PHI, z: 0 },
  { x: -1, y: -PHI, z: 0 },
  { x: 1, y: -PHI, z: 0 },
  { x: 0, y: -1, z: PHI },
  { x: 0, y: 1, z: PHI },
  { x: 0, y: -1, z: -PHI },
  { x: 0, y: 1, z: -PHI },
  { x: PHI, y: 0, z: -1 },
  { x: PHI, y: 0, z: 1 },
  { x: -PHI, y: 0, z: -1 },
  { x: -PHI, y: 0, z: 1 },
].map((v) => {
  const len = Math.hypot(v.x, v.y, v.z);
  return { x: v.x / len, y: v.y / len, z: v.z / len };
});

const ICO_EDGES: [number, number][] = [];
for (let i = 0; i < RAW_ICO.length; i++) {
  for (let j = i + 1; j < RAW_ICO.length; j++) {
    const d = Math.hypot(
      RAW_ICO[i].x - RAW_ICO[j].x,
      RAW_ICO[i].y - RAW_ICO[j].y,
      RAW_ICO[i].z - RAW_ICO[j].z
    );
    if (d < 1.15) ICO_EDGES.push([i, j]);
  }
}

// Anatomical 3D Heart builder helpers
interface HeartFacet {
  pts: Vec3[];
  color: string;
  part: "atrium" | "ventricle" | "aorta" | "vein";
}

function buildTubeFacets(
  centerline: Vec3[],
  radii: number[],
  sides: number,
  color: string,
  part: HeartFacet["part"]
): HeartFacet[] {
  const facets: HeartFacet[] = [];
  const rings: Vec3[][] = [];

  for (let i = 0; i < centerline.length; i++) {
    const curr = centerline[i];
    const prev = centerline[Math.max(0, i - 1)];
    const next = centerline[Math.min(centerline.length - 1, i + 1)];
    const tx = next.x - prev.x;
    const ty = next.y - prev.y;
    const tz = next.z - prev.z;
    const tLen = Math.hypot(tx, ty, tz) || 1;
    const tangent = { x: tx / tLen, y: ty / tLen, z: tz / tLen };

    const up =
      Math.abs(tangent.y) < 0.9
        ? { x: 0, y: 1, z: 0 }
        : { x: 1, y: 0, z: 0 };

    // n = tangent x up
    const nx = tangent.y * up.z - tangent.z * up.y;
    const ny = tangent.z * up.x - tangent.x * up.z;
    const nz = tangent.x * up.y - tangent.y * up.x;
    const nLen = Math.hypot(nx, ny, nz) || 1;
    const n = { x: nx / nLen, y: ny / nLen, z: nz / nLen };

    // b = tangent x n
    const b = {
      x: tangent.y * n.z - tangent.z * n.y,
      y: tangent.z * n.x - tangent.x * n.z,
      z: tangent.x * n.y - tangent.y * n.x,
    };

    const r = radii[i];
    const ring: Vec3[] = [];
    for (let s = 0; s < sides; s++) {
      const a = (s / sides) * Math.PI * 2;
      const ca = Math.cos(a) * r;
      const sa = Math.sin(a) * r;
      ring.push({
        x: curr.x + n.x * ca + b.x * sa,
        y: curr.y + n.y * ca + b.y * sa,
        z: curr.z + n.z * ca + b.z * sa,
      });
    }
    rings.push(ring);
  }

  for (let i = 0; i < rings.length - 1; i++) {
    for (let s = 0; s < sides; s++) {
      const sNext = (s + 1) % sides;
      facets.push({
        pts: [
          rings[i][s],
          rings[i][sNext],
          rings[i + 1][sNext],
          rings[i + 1][s],
        ],
        color,
        part,
      });
    }
  }
  return facets;
}

function buildEllipsoidFacets(
  center: Vec3,
  rx: number,
  ry: number,
  rz: number,
  taperBottom: number,
  tiltZ: number,
  uSteps: number,
  vSteps: number,
  color: string,
  part: HeartFacet["part"]
): HeartFacet[] {
  const facets: HeartFacet[] = [];
  const cosT = Math.cos(tiltZ);
  const sinT = Math.sin(tiltZ);

  const grid: Vec3[][] = [];
  for (let i = 0; i <= uSteps; i++) {
    const phi = (i / uSteps) * Math.PI; // 0 (top) -> PI (bottom)
    const taper = 1 - (phi / Math.PI) * taperBottom;
    const row: Vec3[] = [];
    for (let j = 0; j <= vSteps; j++) {
      const theta = (j / vSteps) * Math.PI * 2;
      const lx = Math.sin(phi) * Math.cos(theta) * rx * taper;
      const ly = -Math.cos(phi) * ry;
      const lz = Math.sin(phi) * Math.sin(theta) * rz * taper;

      // Tilt in XY plane
      const tx = lx * cosT - ly * sinT + center.x;
      const ty = lx * sinT + ly * cosT + center.y;
      row.push({ x: tx, y: ty, z: lz + center.z });
    }
    grid.push(row);
  }

  for (let i = 0; i < uSteps; i++) {
    for (let j = 0; j < vSteps; j++) {
      facets.push({
        pts: [
          grid[i][j],
          grid[i][j + 1],
          grid[i + 1][j + 1],
          grid[i + 1][j],
        ],
        color,
        part,
      });
    }
  }
  return facets;
}

const ANATOMICAL_HEART_FACETS: HeartFacet[] = [
  // Left Ventricle (muscular apex pointing down-right in viewer's view = anatomical left)
  ...buildEllipsoidFacets(
    { x: 0.2, y: 0.34, z: -0.02 },
    0.48,
    0.72,
    0.44,
    0.58,
    -0.28,
    11,
    14,
    "#C81E32",
    "ventricle"
  ),
  // Right Ventricle (anterior-left side in viewer's view)
  ...buildEllipsoidFacets(
    { x: -0.22, y: 0.24, z: 0.12 },
    0.42,
    0.58,
    0.38,
    0.48,
    -0.22,
    10,
    12,
    "#DC2F45",
    "ventricle"
  ),
  // Right Atrium
  ...buildEllipsoidFacets(
    { x: -0.38, y: -0.24, z: 0.06 },
    0.3,
    0.27,
    0.28,
    0.1,
    0.1,
    8,
    10,
    "#A61B2B",
    "atrium"
  ),
  // Left Atrium
  ...buildEllipsoidFacets(
    { x: 0.32, y: -0.26, z: -0.14 },
    0.28,
    0.25,
    0.26,
    0.1,
    -0.1,
    8,
    10,
    "#B32033",
    "atrium"
  ),
  // Aortic Arch (rising and curving over to the left)
  ...buildTubeFacets(
    [
      { x: 0.05, y: -0.18, z: 0.04 },
      { x: 0.04, y: -0.46, z: 0.04 },
      { x: 0.08, y: -0.74, z: 0.0 },
      { x: 0.22, y: -0.84, z: -0.06 },
      { x: 0.36, y: -0.74, z: -0.14 },
      { x: 0.4, y: -0.48, z: -0.2 },
    ],
    [0.15, 0.15, 0.145, 0.14, 0.13, 0.12],
    10,
    "#E03E4E",
    "aorta"
  ),
  // Three aortic arch branches (Brachiocephalic, Carotid, Subclavian)
  ...buildTubeFacets(
    [
      { x: 0.08, y: -0.74, z: 0.0 },
      { x: 0.02, y: -1.02, z: 0.02 },
    ],
    [0.065, 0.055],
    7,
    "#E03E4E",
    "aorta"
  ),
  ...buildTubeFacets(
    [
      { x: 0.2, y: -0.82, z: -0.05 },
      { x: 0.21, y: -1.08, z: -0.04 },
    ],
    [0.055, 0.045],
    7,
    "#E03E4E",
    "aorta"
  ),
  ...buildTubeFacets(
    [
      { x: 0.32, y: -0.78, z: -0.11 },
      { x: 0.37, y: -1.04, z: -0.12 },
    ],
    [0.055, 0.045],
    7,
    "#E03E4E",
    "aorta"
  ),
  // Superior Vena Cava (deoxygenated blue-slate vessel)
  ...buildTubeFacets(
    [
      { x: -0.38, y: -0.32, z: 0.02 },
      { x: -0.36, y: -0.68, z: 0.0 },
      { x: -0.35, y: -0.96, z: -0.02 },
    ],
    [0.13, 0.125, 0.12],
    9,
    "#2E66A8",
    "vein"
  ),
  // Pulmonary Trunk (anterior blue-violet vessel curving right)
  ...buildTubeFacets(
    [
      { x: -0.08, y: -0.12, z: 0.22 },
      { x: -0.02, y: -0.4, z: 0.2 },
      { x: 0.12, y: -0.54, z: 0.14 },
      { x: 0.38, y: -0.56, z: 0.08 },
    ],
    [0.13, 0.12, 0.11, 0.095],
    9,
    "#3B78BD",
    "vein"
  ),
];

const HEART_CALLOUTS: { label: string; pos: Vec3 }[] = [
  { label: "Aorta", pos: { x: 0.24, y: -0.96, z: -0.06 } },
  { label: "Vena Cava", pos: { x: -0.45, y: -0.82, z: 0.02 } },
  { label: "Right Atrium", pos: { x: -0.56, y: -0.22, z: 0.1 } },
  { label: "Left Ventricle", pos: { x: 0.5, y: 0.45, z: 0.1 } },
];

export function Interactive3DSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  const [activeModel, setActiveModel] = useState<ModelId>("atom");
  const [autoRotate, setAutoRotate] = useState(true);

  const rotationRef = useRef({ rx: 0.35, ry: 0.4 });
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 0,
    y: 0,
  });

  useSectionGsap(sectionRef);

  const currentModel =
    siteConfig.interactive3D.models.find((m) => m.id === activeModel) ??
    siteConfig.interactive3D.models[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animId = 0;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);
    const ro =
      typeof ResizeObserver !== "undefined" && canvas.parentElement
        ? new ResizeObserver(resize)
        : null;
    if (ro && canvas.parentElement) {
      ro.observe(canvas.parentElement);
    }

    const render = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const cx = w / 2;
      const cy = h / 2;
      const scale = Math.min(w, h) * 0.32;

      ctx.clearRect(0, 0, w, h);

      if (autoRotate && !dragRef.current.active && !prefersReduced) {
        rotationRef.current.ry += 0.009;
      }
      time += prefersReduced ? 0 : 0.04;

      const { rx, ry } = rotationRef.current;
      const isDark = theme === "dark";
      const primaryStroke = isDark ? "#F5F7F2" : "#141517";
      const subtleStroke = isDark
        ? "rgba(245, 247, 242, 0.22)"
        : "rgba(20, 21, 23, 0.18)";
      const lime = "#C6F932";
      const limeText = isDark ? "#C6F932" : "#4E6E00";

      if (activeModel === "atom") {
        // 3 tilted 3D orbital rings
        const tilts = [
          { ax: 0.4, az: 0.2 },
          { ax: -0.6, az: 1.1 },
          { ax: 0.85, az: -0.95 },
        ];

        tilts.forEach((tilt, ringIdx) => {
          const ringPts: { x: number; y: number; z: number }[] = [];
          const steps = 64;
          for (let i = 0; i <= steps; i++) {
            const a = (i / steps) * Math.PI * 2;
            let p: Vec3 = { x: Math.cos(a) * 1.15, y: Math.sin(a) * 1.15, z: 0 };
            // Tilt ring
            const y1 = p.y * Math.cos(tilt.ax) - p.z * Math.sin(tilt.ax);
            const z1 = p.y * Math.sin(tilt.ax) + p.z * Math.cos(tilt.ax);
            const x2 = p.x * Math.cos(tilt.az) - y1 * Math.sin(tilt.az);
            const y2 = p.x * Math.sin(tilt.az) + y1 * Math.cos(tilt.az);
            p = rotatePoint({ x: x2, y: y2, z: z1 }, rx, ry);
            ringPts.push(project(p, cx, cy, scale));
          }

          ctx.beginPath();
          ringPts.forEach((pt, idx) => {
            if (idx === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          });
          ctx.strokeStyle = subtleStroke;
          ctx.lineWidth = 1.6;
          ctx.stroke();

          // Orbiting electron
          const ea = time * (1.1 + ringIdx * 0.25) + ringIdx * 2.1;
          const ep0: Vec3 = {
            x: Math.cos(ea) * 1.15,
            y: Math.sin(ea) * 1.15,
            z: 0,
          };
          const ey1 = ep0.y * Math.cos(tilt.ax);
          const ez1 = ep0.y * Math.sin(tilt.ax);
          const ex2 = ep0.x * Math.cos(tilt.az) - ey1 * Math.sin(tilt.az);
          const ey2 = ep0.x * Math.sin(tilt.az) + ey1 * Math.cos(tilt.az);
          const ep = project(
            rotatePoint({ x: ex2, y: ey2, z: ez1 }, rx, ry),
            cx,
            cy,
            scale
          );

          ctx.beginPath();
          ctx.arc(ep.x, ep.y, 7 * ep.factor, 0, Math.PI * 2);
          ctx.fillStyle = lime;
          ctx.fill();
          ctx.strokeStyle = "#141517";
          ctx.lineWidth = 1.5;
          ctx.stroke();
        });

        // 3D Nucleus cluster
        const nucleus = [
          { x: 0, y: 0, z: 0, c: lime },
          { x: 0.14, y: 0.1, z: 0.08, c: primaryStroke },
          { x: -0.13, y: 0.09, z: -0.06, c: primaryStroke },
          { x: 0.04, y: -0.14, z: 0.1, c: lime },
          { x: -0.08, y: -0.1, z: -0.11, c: primaryStroke },
        ]
          .map((n) => ({
            ...project(rotatePoint(n, rx, ry), cx, cy, scale),
            c: n.c,
          }))
          .sort((a, b) => b.z - a.z);

        nucleus.forEach((n) => {
          ctx.beginPath();
          ctx.arc(n.x, n.y, 10 * n.factor, 0, Math.PI * 2);
          ctx.fillStyle = n.c;
          ctx.fill();
          ctx.strokeStyle = isDark ? "#0E0F11" : "#FFFFFF";
          ctx.lineWidth = 1.5;
          ctx.stroke();
        });
      } else if (activeModel === "heart") {
        // Realistic two-phase cardiac cycle ("lub-dub")
        const cycle = (time * 0.55) % (Math.PI * 2);
        const atrialPulse = 1 + Math.max(0, Math.sin(cycle)) * 0.05;
        const ventricularPulse =
          1 + Math.max(0, Math.sin(cycle - 0.55)) * 0.075;

        const light = { x: -0.4, y: -0.6, z: -0.7 };
        const lLen = Math.hypot(light.x, light.y, light.z);
        const lDir = { x: light.x / lLen, y: light.y / lLen, z: light.z / lLen };

        const transformedFacets = ANATOMICAL_HEART_FACETS.map((facet) => {
          const pulse =
            facet.part === "atrium"
              ? atrialPulse
              : facet.part === "ventricle"
                ? ventricularPulse
                : 1 + (ventricularPulse - 1) * 0.35;

          const rotPts = facet.pts.map((p) =>
            rotatePoint(
              { x: p.x * pulse, y: p.y * pulse, z: p.z * pulse },
              rx,
              ry
            )
          );

          // Face normal for shading
          const v1 = {
            x: rotPts[1].x - rotPts[0].x,
            y: rotPts[1].y - rotPts[0].y,
            z: rotPts[1].z - rotPts[0].z,
          };
          const v2 = {
            x: rotPts[2].x - rotPts[0].x,
            y: rotPts[2].y - rotPts[0].y,
            z: rotPts[2].z - rotPts[0].z,
          };
          const nx = v1.y * v2.z - v1.z * v2.y;
          const ny = v1.z * v2.x - v1.x * v2.z;
          const nz = v1.x * v2.y - v1.y * v2.x;
          const nLen = Math.hypot(nx, ny, nz) || 1;
          const shade =
            0.58 +
            0.42 *
              Math.max(
                0,
                (nx / nLen) * lDir.x +
                  (ny / nLen) * lDir.y +
                  (nz / nLen) * lDir.z
              );

          const projPts = rotPts.map((rp) =>
            project(rp, cx, cy + 10, scale * 1.08)
          );
          const avgZ =
            projPts.reduce((acc, p) => acc + p.z, 0) / projPts.length;

          return { projPts, avgZ, color: facet.color, shade };
        }).sort((a, b) => b.avgZ - a.avgZ);

        transformedFacets.forEach(({ projPts, color, shade }) => {
          const r = parseInt(color.slice(1, 3), 16);
          const g = parseInt(color.slice(3, 5), 16);
          const b = parseInt(color.slice(5, 7), 16);

          ctx.beginPath();
          projPts.forEach((p, idx) => {
            if (idx === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          });
          ctx.closePath();
          ctx.fillStyle = `rgb(${Math.min(255, Math.round(r * shade))}, ${Math.min(255, Math.round(g * shade))}, ${Math.min(255, Math.round(b * shade))})`;
          ctx.fill();
          ctx.strokeStyle = "rgba(0,0,0,0.08)";
          ctx.lineWidth = 0.5;
          ctx.stroke();
        });

        // 3D Anatomical Callouts
        ctx.font = "600 11px ui-sans-serif, system-ui, sans-serif";
        HEART_CALLOUTS.forEach((c) => {
          const rp = rotatePoint(c.pos, rx, ry);
          if (rp.z > 0.35) return; // hide labels behind the heart
          const pp = project(rp, cx, cy + 10, scale * 1.08);
          ctx.fillStyle = isDark ? "#F5F7F2" : "#141517";
          ctx.fillText(c.label, pp.x + 6, pp.y + 3);
          ctx.beginPath();
          ctx.arc(pp.x, pp.y, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = lime;
          ctx.fill();
        });

        ctx.fillStyle = limeText;
        ctx.font = "600 11px ui-monospace, monospace";
        ctx.fillText("ANATOMICAL 3D HEART • LUB-DUB CYCLE", 16, h - 16);
      } else {
        // 3D Icosahedron Geometry
        const verts = RAW_ICO.map((v) =>
          project(rotatePoint(v, rx, ry), cx, cy, scale * 1.1)
        );

        ICO_EDGES.forEach(([i, j]) => {
          const a = verts[i];
          const b = verts[j];
          const avgZ = (a.z + b.z) / 2;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = avgZ < 0 ? primaryStroke : subtleStroke;
          ctx.lineWidth = avgZ < 0 ? 2.2 : 1.2;
          ctx.stroke();
        });

        verts.forEach((v) => {
          ctx.beginPath();
          ctx.arc(v.x, v.y, 5 * v.factor, 0, Math.PI * 2);
          ctx.fillStyle = lime;
          ctx.fill();
          ctx.strokeStyle = "#141517";
          ctx.lineWidth = 1.4;
          ctx.stroke();
        });
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      ro?.disconnect();
    };
  }, [activeModel, autoRotate, theme]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { active: true, x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    rotationRef.current.ry += dx * 0.01;
    rotationRef.current.rx += dy * 0.01;
    dragRef.current.x = e.clientX;
    dragRef.current.y = e.clientY;
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const modelIcons: Record<ModelId, React.ElementType> = {
    atom: Atom,
    heart: HeartPulse,
    geometry: Box,
  };

  return (
    <section
      ref={sectionRef}
      id="interactive-3d"
      className="py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left: Explanation & Model Switcher */}
          <div data-gsap="left" className="min-w-0 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#587A00] dark:text-[#C6F932]">
              {siteConfig.interactive3D.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#141517] sm:text-4xl dark:text-[#F5F7F2]">
              {siteConfig.interactive3D.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#52565E] dark:text-[#A1A6B0]">
              {siteConfig.interactive3D.description}
            </p>

            {/* Model tabs */}
            <div className="mt-7 space-y-2.5">
              {siteConfig.interactive3D.models.map((model) => {
                const Icon = modelIcons[model.id];
                const isActive = activeModel === model.id;
                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => setActiveModel(model.id)}
                    className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all ${
                      isActive
                        ? "border-[#141517] bg-[#141517] text-white dark:border-[#C6F932] dark:bg-[#16181C]"
                        : "border-[#141517]/10 bg-white text-[#141517] hover:border-[#141517]/30 dark:border-white/10 dark:bg-[#16181C] dark:text-[#F5F7F2] dark:hover:border-white/25"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        isActive
                          ? "bg-[#C6F932] text-[#141517]"
                          : "bg-[#F8F9F7] text-[#141517] dark:bg-[#0E0F11] dark:text-[#C6F932]"
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-heading text-sm font-bold">
                          {model.label}
                        </span>
                        <span
                          className={`text-[11px] font-semibold ${
                            isActive
                              ? "text-[#C6F932]"
                              : "text-[#587A00] dark:text-[#C6F932]"
                          }`}
                        >
                          {model.subject}
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-xs leading-relaxed ${
                          isActive
                            ? "text-[#A1A6B0]"
                            : "text-[#52565E] dark:text-[#A1A6B0]"
                        }`}
                      >
                        {model.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Interactive 3D Canvas */}
          <div data-gsap="right" className="min-w-0 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#141517]/12 bg-white shadow-sm dark:border-white/12 dark:bg-[#16181C]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#141517]/10 px-4 py-3 sm:px-5 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#C6F932]" />
                  <span className="font-heading text-sm font-bold text-[#141517] dark:text-[#F5F7F2]">
                    {currentModel.label}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAutoRotate((prev) => !prev)}
                    aria-label={autoRotate ? "Pause 3D rotation" : "Play 3D rotation"}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#141517]/12 px-2.5 py-1.5 text-xs font-semibold text-[#141517] hover:bg-[#F8F9F7] dark:border-white/12 dark:text-[#F5F7F2] dark:hover:bg-[#1E2126]"
                  >
                    {autoRotate ? (
                      <>
                        <Pause className="h-3.5 w-3.5" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" />
                        <span>Rotate</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      rotationRef.current = { rx: 0.35, ry: 0.4 };
                    }}
                    aria-label="Reset 3D angle"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#141517]/12 px-2.5 py-1.5 text-xs font-semibold text-[#141517] hover:bg-[#F8F9F7] dark:border-white/12 dark:text-[#F5F7F2] dark:hover:bg-[#1E2126]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Reset</span>
                  </button>
                </div>
              </div>

              <div className="relative h-[300px] w-full bg-[#F8F9F7] sm:h-[380px] dark:bg-[#0E0F11]">
                <canvas
                  ref={canvasRef}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  aria-label={`Interactive 3D ${currentModel.label} model`}
                  className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
                />
                <span className="pointer-events-none absolute right-4 bottom-3 rounded-md bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[#52565E] shadow-sm dark:bg-[#16181C]/90 dark:text-[#A1A6B0]">
                  {siteConfig.interactive3D.dragHint}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
