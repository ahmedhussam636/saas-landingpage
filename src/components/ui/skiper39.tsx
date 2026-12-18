"use client";

import { gsap } from "gsap";
import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Mail, Users } from "lucide-react";
import { isEmail } from "@/components/ui/overstory/canopy";
import { useLanguage } from "@/components/ui/overstory/i18n";

const CROWD_SPRITE_SRC =
  "https://cdn.21st.dev/assets/localized/abdb8990a7bef8c2f5af3e45f0a3c969c4b0603fba8be92e81347de4ea4e1ed7.png";
const STORAGE_SUBSCRIBERS_KEY = "codly_community_subscribers_v1";
const DEFAULT_CROWD_COUNT = 11;
const MAX_CROWD_COUNT = 105;

interface CommunitySubscriber {
  id: string;
  email: string;
  label: string;
  initials: string;
  toneIdx: number;
  avatar?: string;
}

const AVATAR_TONES = [
  { bg: "#3d6a12", fg: "#edf1e6" },
  { bg: "#c4dc52", fg: "#10150d" },
  { bg: "#1c2d1e", fg: "#e3efab" },
  { bg: "#5a7f24", fg: "#f4f6f0" },
  { bg: "#8c6228", fg: "#fff7e6" },
  { bg: "#2c4c63", fg: "#e9f3fa" },
  { bg: "#6c3f63", fg: "#f9edf7" },
];

const INITIAL_SUBSCRIBERS: CommunitySubscriber[] = [
  { id: "sub-1", email: "ahmedsteet600@gmail.com", label: "Ahmed Hussam", initials: "AH", toneIdx: 0, avatar: "/team/ahmed-hussam-home.webp" },
  { id: "sub-2", email: "ebrahiimkhaled5@gmail.com", label: "Ebrahim Khaled", initials: "EK", toneIdx: 1, avatar: "/team/ebrahim-khaled.webp" },
  { id: "sub-3", email: "mahmoudwaleed433@gmail.com", label: "Mahmoud Waleed", initials: "MW", toneIdx: 2, avatar: "/team/mahmoud-waleed-home.webp" },
  { id: "sub-4", email: "omarraouf1899@gmail.com", label: "Omar Abd El Raouf", initials: "OA", toneIdx: 3, avatar: "/team/omar-abd-el-raouf.webp" },
  { id: "sub-5", email: "mahmoud.elshafiy294@gmail.com", label: "Mahmoud Elshafiy", initials: "ME", toneIdx: 4, avatar: "/team/mahmoud-elshafiy.webp" },
  { id: "sub-6", email: "sara@sanad.app", label: "Sara", initials: "SA", toneIdx: 1 },
  { id: "sub-7", email: "kareem@madarek.eg", label: "Kareem", initials: "KM", toneIdx: 0 },
  { id: "sub-8", email: "maya@scribeai.io", label: "Maya", initials: "MS", toneIdx: 5 },
  { id: "sub-9", email: "youssef@nawaa.eg", label: "Youssef", initials: "YN", toneIdx: 2 },
  { id: "sub-10", email: "daniel@salesive.com", label: "Daniel", initials: "DS", toneIdx: 4 },
  { id: "sub-11", email: "nadia@promptgrid.ai", label: "Nadia", initials: "NP", toneIdx: 6 },
];

function createSubscriberFromEmail(rawEmail: string): CommunitySubscriber {
  const normalized = rawEmail.trim().toLowerCase();
  const localPart = normalized.split("@")[0] || normalized;
  const parts = localPart.split(/[._-]+/).filter(Boolean);
  const displayName =
    parts.map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(" ") || "Community Member";
  const initials =
    parts.length >= 2
      ? (parts[0][0] + parts[1][0]).toUpperCase()
      : localPart.slice(0, 2).toUpperCase();
  let hash = 0;
  for (let i = 0; i < normalized.length; i++) {
    hash = (hash * 31 + normalized.charCodeAt(i)) >>> 0;
  }
  return {
    id: `sub-${Date.now()}-${hash.toString(36)}`,
    email: normalized,
    label: displayName,
    initials: initials || "CM",
    toneIdx: hash % AVATAR_TONES.length,
  };
}

function readStoredSubscribers(): CommunitySubscriber[] {
  if (typeof window === "undefined") return INITIAL_SUBSCRIBERS;
  try {
    const raw = window.localStorage.getItem(STORAGE_SUBSCRIBERS_KEY);
    if (!raw) return INITIAL_SUBSCRIBERS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length >= DEFAULT_CROWD_COUNT) {
      return parsed.filter(
        (item): item is CommunitySubscriber =>
          Boolean(item && typeof item.id === "string" && typeof item.email === "string" && typeof item.initials === "string"),
      );
    }
  } catch {
    // ignore storage errors
  }
  return INITIAL_SUBSCRIBERS;
}

interface CrowdCanvasProps {
  src: string;
  rows?: number;
  cols?: number;
  count?: number;
  onSpawnWalker?: () => void;
  stageRef?: React.RefObject<HTMLDivElement | null>;
  interactionRef?: React.RefObject<HTMLDivElement | null>;
}

const CrowdCanvas = ({
  src,
  rows = 15,
  cols = 7,
  count = DEFAULT_CROWD_COUNT,
  onSpawnWalker,
  stageRef,
  interactionRef,
}: CrowdCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const countRef = useRef(count);
  const onSpawnRef = useRef(onSpawnWalker);
  const syncCountRef = useRef<((nextCount: number) => void) | null>(null);

  countRef.current = count;
  onSpawnRef.current = onSpawnWalker;

  useEffect(() => {
    syncCountRef.current?.(count);
  }, [count]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let alive = true;
    const config = {
      src,
      rows,
      cols,
    };

    const randomRange = (min: number, max: number) =>
      min + Math.random() * (max - min);
    const randomIndex = (array: unknown[]) => randomRange(0, array.length) | 0;
    const removeFromArray = <T,>(array: T[], i: number): T =>
      array.splice(i, 1)[0];
    const removeItemFromArray = <T,>(array: T[], item: T): T =>
      removeFromArray(array, array.indexOf(item));
    const removeRandomFromArray = <T,>(array: T[]): T =>
      removeFromArray(array, randomIndex(array));

    type Peep = {
      image: HTMLImageElement;
      rect: number[];
      width: number;
      height: number;
      drawArgs: [
        HTMLImageElement,
        number,
        number,
        number,
        number,
        number,
        number,
        number,
        number,
      ];
      x: number;
      y: number;
      anchorY: number;
      scaleX: number;
      baseSpeed: number;
      dodgeX: number;
      hoverY: number;
      jumpY: number;
      jumpVel: number;
      tilt: number;
      hoverGlow: number;
      walk: gsap.core.Timeline | null;
      setRect: (rect: number[]) => void;
      render: (context: CanvasRenderingContext2D, scale: number) => void;
    };

    type Ripple = {
      x: number;
      y: number;
      radius: number;
      alpha: number;
    };

    const stage = {
      width: 0,
      height: 0,
    };

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    let pendingSpawn: { x: number; y: number } | null = null;
    const ripples: Ripple[] = [];
    const allPeeps: Peep[] = [];
    const availablePeeps: Peep[] = [];
    const crowd: Peep[] = [];

    const getDisplayScale = (peepHeight: number) => {
      if (stage.height <= 0 || peepHeight <= 0) return 1;
      const targetHeight = stage.height * (stage.width < 640 ? 0.38 : 0.44);
      return Math.min(1, targetHeight / peepHeight);
    };

    const resetPeep = ({
      stage: st,
      peep,
    }: {
      stage: { width: number; height: number };
      peep: Peep;
    }) => {
      const displayScale = getDisplayScale(peep.height);
      const drawnH = peep.height * displayScale;
      const drawnW = peep.width * displayScale;
      const direction = Math.random() > 0.5 ? 1 : -1;
      const minTop = st.height * (st.width < 640 ? 0.54 : 0.48);
      const bottomY = Math.max(minTop, st.height - drawnH);
      const depthBand = Math.max(6, Math.min(28, bottomY - minTop));
      const offsetY = depthBand * gsap.parseEase("power2.in")(Math.random());
      const startY = Math.max(minTop, bottomY - offsetY);
      let startX: number;
      let endX: number;

      if (direction === 1) {
        startX = -drawnW;
        endX = st.width + drawnW;
        peep.scaleX = 1;
      } else {
        startX = st.width + drawnW;
        endX = -drawnW;
        peep.scaleX = -1;
      }

      peep.x = startX;
      peep.y = startY;
      peep.anchorY = startY;

      return {
        startX,
        startY,
        endX,
      };
    };

    const normalWalk = ({
      peep,
      props,
    }: {
      peep: Peep;
      props: { startX: number; startY: number; endX: number };
    }) => {
      const { startY, endX } = props;
      const xDuration = 10;
      const yDuration = 0.25;
      const baseSpeed = randomRange(0.55, 1.35);
      peep.baseSpeed = baseSpeed;

      const tl = gsap.timeline();
      tl.timeScale(baseSpeed);
      tl.to(
        peep,
        {
          duration: xDuration,
          x: endX,
          ease: "none",
        },
        0,
      );
      tl.to(
        peep,
        {
          duration: yDuration,
          repeat: Math.floor(xDuration / yDuration),
          yoyo: true,
          y: startY - 7,
        },
        0,
      );

      return tl;
    };

    const createPeep = ({
      image,
      rect,
    }: {
      image: HTMLImageElement;
      rect: number[];
    }): Peep => {
      const peep: Peep = {
        image,
        rect: [],
        width: 0,
        height: 0,
        drawArgs: [image, 0, 0, 0, 0, 0, 0, 0, 0],
        x: 0,
        y: 0,
        anchorY: 0,
        scaleX: 1,
        baseSpeed: 1,
        dodgeX: 0,
        hoverY: 0,
        jumpY: 0,
        jumpVel: 0,
        tilt: 0,
        hoverGlow: 0,
        walk: null,
        setRect: (nextRect: number[]) => {
          peep.rect = nextRect;
          peep.width = nextRect[2];
          peep.height = nextRect[3];
          peep.drawArgs = [
            peep.image,
            nextRect[0],
            nextRect[1],
            nextRect[2],
            nextRect[3],
            0,
            0,
            peep.width,
            peep.height,
          ];
        },
        render: (context: CanvasRenderingContext2D, scale: number) => {
          const drawnW = peep.width * scale;
          const drawnH = peep.height * scale;
          const totalLift = peep.hoverY + peep.jumpY;
          const footX = peep.x + peep.dodgeX + (peep.scaleX === -1 ? -drawnW * 0.5 : drawnW * 0.5);
          const footY = peep.anchorY + drawnH - 4;
          const shadowScale = Math.max(0.45, 1 + totalLift / 90);

          context.save();
          context.beginPath();
          context.ellipse(
            footX,
            footY,
            Math.max(12, drawnW * 0.34 * shadowScale),
            Math.max(4, 6 * shadowScale),
            0,
            0,
            Math.PI * 2,
          );
          context.fillStyle =
            peep.hoverGlow > 0.05
              ? `rgba(140, 188, 36, ${(0.18 + peep.hoverGlow * 0.25).toFixed(2)})`
              : `rgba(16, 21, 13, ${(0.12 * shadowScale).toFixed(2)})`;
          context.fill();
          context.restore();

          context.save();
          const drawX = peep.x + peep.dodgeX;
          const drawY = peep.y + totalLift;
          const pivotOffsetX = peep.scaleX === -1 ? -drawnW * 0.5 : drawnW * 0.5;
          context.translate(drawX + pivotOffsetX, drawY + drawnH);
          context.rotate(peep.tilt);
          context.translate(-pivotOffsetX, -drawnH);
          context.scale(peep.scaleX * scale, scale);
          context.drawImage(...peep.drawArgs);
          context.restore();
        },
      };

      peep.setRect(rect);
      return peep;
    };

    const img = document.createElement("img");

    const addPeepToCrowd = (
      randomStart = false,
      spawnAt?: { x: number; y: number } | null,
    ): Peep | null => {
      if (!availablePeeps.length || stage.width <= 0) return null;
      const peep = removeRandomFromArray(availablePeeps);
      const resetProps = resetPeep({
        peep,
        stage,
      });

      const walk = normalWalk({
        peep,
        props: resetProps,
      }).eventCallback("onComplete", () => {
        if (!alive) return;
        removePeepFromCrowd(peep);
        addPeepToCrowd(false);
      });

      peep.walk = walk;
      peep.dodgeX = 0;
      peep.hoverY = 0;
      peep.tilt = 0;
      peep.hoverGlow = 0;

      if (spawnAt) {
        const displayScale = getDisplayScale(peep.height);
        const drawnW = peep.width * displayScale;
        const drawnH = peep.height * displayScale;
        const clampedX = Math.max(
          -drawnW * 0.2,
          Math.min(stage.width + drawnW * 0.2, spawnAt.x - drawnW * 0.5),
        );
        const totalSpan = resetProps.endX - resetProps.startX;
        const progress =
          Math.abs(totalSpan) > 1
            ? Math.max(0.03, Math.min(0.92, (clampedX - resetProps.startX) / totalSpan))
            : 0.25;
        walk.progress(progress);
        const minTop = stage.height * (stage.width < 640 ? 0.54 : 0.48);
        const clampedY = Math.max(
          minTop,
          Math.min(stage.height - drawnH, spawnAt.y - drawnH * 0.65),
        );
        peep.anchorY = clampedY;
        peep.y = clampedY;
        peep.jumpY = -36;
        peep.jumpVel = -2.5;
      } else {
        peep.jumpY = 0;
        peep.jumpVel = 0;
        if (randomStart) {
          walk.progress(randomRange(0.12, 0.85));
        }
      }

      crowd.push(peep);
      crowd.sort((a, b) => a.anchorY - b.anchorY);

      return peep;
    };

    const removePeepFromCrowd = (peep: Peep) => {
      if (crowd.includes(peep)) {
        removeItemFromArray(crowd, peep);
      }
      if (!availablePeeps.includes(peep)) {
        availablePeeps.push(peep);
      }
    };

    const syncCrowdCount = (target: number) => {
      if (!alive || !allPeeps.length || stage.width <= 0) return;
      const clamped = Math.max(0, Math.min(target, allPeeps.length));
      while (crowd.length < clamped && availablePeeps.length > 0) {
        addPeepToCrowd(false, pendingSpawn);
        pendingSpawn = null;
      }
      while (crowd.length > clamped && crowd.length > 0) {
        const removed = crowd.pop();
        if (removed) {
          removed.walk?.kill();
          removed.walk = null;
          if (!availablePeeps.includes(removed)) {
            availablePeeps.push(removed);
          }
        }
      }
    };

    syncCountRef.current = syncCrowdCount;

    const createPeeps = () => {
      const { rows: r, cols: c } = config;
      const { naturalWidth: width, naturalHeight: height } = img;
      if (!width || !height) return;
      const total = r * c;
      const rectWidth = width / r;
      const rectHeight = height / c;

      for (let i = 0; i < total; i++) {
        allPeeps.push(
          createPeep({
            image: img,
            rect: [
              (i % r) * rectWidth,
              ((i / r) | 0) * rectHeight,
              rectWidth,
              rectHeight,
            ],
          }),
        );
      }
    };

    const initCrowd = () => {
      const initial = Math.max(
        0,
        Math.min(countRef.current, availablePeeps.length),
      );
      for (let i = 0; i < initial; i++) {
        addPeepToCrowd(true);
      }
    };

    const resize = () => {
      if (!alive) return;
      const w = canvas.clientWidth || canvas.parentElement?.clientWidth || 0;
      const h = canvas.clientHeight || canvas.parentElement?.clientHeight || 0;
      if (w <= 0 || h <= 0) return;

      stage.width = w;
      stage.height = h;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(stage.width * dpr);
      canvas.height = Math.floor(stage.height * dpr);

      crowd.forEach((peep) => {
        peep.walk?.kill();
        peep.walk = null;
      });
      crowd.length = 0;
      availablePeeps.length = 0;
      availablePeeps.push(...allPeeps);

      if (allPeeps.length) {
        initCrowd();
      }
    };

    const render = () => {
      if (!alive || stage.width <= 0 || stage.height <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(dpr, dpr);

      // Update and render click ripples on the ground
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rip = ripples[i];
        rip.radius += 2.6;
        rip.alpha *= 0.92;
        if (rip.alpha < 0.02) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(rip.x, rip.y, rip.radius, rip.radius * 0.38, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(111, 154, 42, ${rip.alpha.toFixed(2)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();
      }

      const interactRadius = 125;

      for (let i = 0; i < crowd.length; i++) {
        const peep = crowd[i];
        const scale = getDisplayScale(peep.height);
        const drawnW = peep.width * scale;
        const drawnH = peep.height * scale;
        const centerX =
          peep.x +
          peep.dodgeX +
          (peep.scaleX === -1 ? -drawnW * 0.5 : drawnW * 0.5);
        const centerY = peep.y + drawnH * 0.55;

        let targetDodgeX = 0;
        let targetHoverY = 0;
        let targetTilt = 0;
        let targetGlow = 0;
        let targetSpeed = peep.baseSpeed;

        if (pointer.active) {
          const dx = centerX - pointer.x;
          const dy = centerY - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < interactRadius) {
            const influence = 1 - dist / interactRadius;
            const dirX = dx === 0 ? 1 : Math.sign(dx);
            targetDodgeX = dirX * influence * 28;
            targetHoverY = -influence * 14;
            targetTilt = dirX * influence * 0.13;
            targetGlow = influence;
            targetSpeed = peep.baseSpeed * (1 + influence * 1.15);
          }
        }

        peep.dodgeX += (targetDodgeX - peep.dodgeX) * 0.14;
        peep.hoverY += (targetHoverY - peep.hoverY) * 0.16;
        peep.tilt += (targetTilt - peep.tilt) * 0.16;
        peep.hoverGlow += (targetGlow - peep.hoverGlow) * 0.15;

        if (peep.jumpY !== 0 || peep.jumpVel !== 0) {
          peep.jumpVel += 0.58;
          peep.jumpY += peep.jumpVel;
          if (peep.jumpY >= 0) {
            peep.jumpY = 0;
            peep.jumpVel = 0;
          }
        }

        if (peep.walk) {
          const currentScale = peep.walk.timeScale();
          peep.walk.timeScale(currentScale + (targetSpeed - currentScale) * 0.12);
        }

        peep.render(ctx, scale);
      }

      ctx.restore();
    };

    const getCanvasCoords = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      const { x, y } = getCanvasCoords(e.clientX, e.clientY);
      pointer.x = x;
      pointer.y = y;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onStageClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-crowd-controls]")) return;

      const { x, y } = getCanvasCoords(e.clientX, e.clientY);
      ripples.push({ x, y, radius: 10, alpha: 0.72 });

      let hitAny = false;
      for (let i = 0; i < crowd.length; i++) {
        const peep = crowd[i];
        const scale = getDisplayScale(peep.height);
        const drawnW = peep.width * scale;
        const drawnH = peep.height * scale;
        const centerX =
          peep.x +
          peep.dodgeX +
          (peep.scaleX === -1 ? -drawnW * 0.5 : drawnW * 0.5);
        const centerY = peep.y + drawnH * 0.5;
        const dist = Math.hypot(centerX - x, centerY - y);

        if (dist < Math.max(54, drawnW * 0.75)) {
          peep.jumpVel = -10.5;
          peep.tilt = (Math.random() - 0.5) * 0.35;
          hitAny = true;
        } else if (dist < 140) {
          peep.jumpVel = Math.min(peep.jumpVel, -5.2);
        }
      }

      if (!hitAny && crowd.length > 0) {
        const randomPeep = crowd[(Math.random() * crowd.length) | 0];
        if (randomPeep) randomPeep.jumpVel = -8.5;
      }
    };

    let tickerActive = false;
    let isVisible = true;
    const syncTicker = () => {
      if (!alive || !allPeeps.length) return;
      if (isVisible && !tickerActive) {
        gsap.ticker.add(render);
        tickerActive = true;
      } else if (!isVisible && tickerActive) {
        gsap.ticker.remove(render);
        tickerActive = false;
      }
    };

    const onLoad = () => {
      if (!alive) return;
      createPeeps();
      resize();
      syncTicker();
    };

    const targetEl: HTMLElement = stageRef?.current || canvas;
    const hitEl: HTMLElement = interactionRef?.current || targetEl;
    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              isVisible = Boolean(entries[0]?.isIntersecting);
              syncTicker();
            },
            { rootMargin: "200px 0px" },
          )
        : null;
    io?.observe(targetEl);

    img.onload = onLoad;
    img.src = config.src;

    window.addEventListener("resize", resize);
    hitEl.addEventListener("pointermove", onPointerMove);
    hitEl.addEventListener("pointerleave", onPointerLeave);
    hitEl.addEventListener("click", onStageClick);

    return () => {
      alive = false;
      syncCountRef.current = null;
      io?.disconnect();
      img.onload = null;
      window.removeEventListener("resize", resize);
      hitEl.removeEventListener("pointermove", onPointerMove);
      hitEl.removeEventListener("pointerleave", onPointerLeave);
      hitEl.removeEventListener("click", onStageClick);
      gsap.ticker.remove(render);
      tickerActive = false;
      crowd.forEach((peep) => {
        peep.walk?.kill();
        peep.walk = null;
      });
      crowd.length = 0;
      availablePeeps.length = 0;
      allPeeps.length = 0;
    };
  }, [src, rows, cols, stageRef, interactionRef]);

  const { isAr } = useLanguage();
  return (
    <canvas
      ref={canvasRef}
      className="block h-full w-full"
      aria-label={isAr ? `مشهد تفاعلي لـ ${count} أعضاء في المجتمع` : `Animated crowd of ${count} community members walking`}
    />
  );
};

interface Skiper39Props {
  uid?: string;
}

const Skiper39 = ({ uid = "crowd" }: Skiper39Props) => {
  const { isAr, dir } = useLanguage();
  const [subscribers, setSubscribers] = useState<CommunitySubscriber[]>(readStoredSubscribers);
  const [emailInput, setEmailInput] = useState("");
  const [statusMsg, setStatusMsg] = useState<{ kind: "error" | "ok" | "info"; text: string } | null>(null);
  const crowdCount = Math.min(subscribers.length, MAX_CROWD_COUNT);

  const stageRef = useRef<HTMLDivElement>(null);
  const interactionRef = useRef<HTMLDivElement>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = emailInput.trim();
    if (!isEmail(trimmed)) {
      setStatusMsg({
        kind: "error",
        text: isAr ? "من فضلك أدخل بريداً إلكترونياً صحيحاً." : "Please enter a valid email address.",
      });
      return;
    }
    const normalized = trimmed.toLowerCase();
    if (subscribers.some((s) => s.email.toLowerCase() === normalized)) {
      setStatusMsg({
        kind: "info",
        text: isAr ? "أنت مسجّل معنا بالفعل ولك أفاتار في المجتمع." : "You're already subscribed with an active avatar.",
      });
      return;
    }

    const created = createSubscriberFromEmail(normalized);
    const next = [created, ...subscribers];
    setSubscribers(next);
    setEmailInput("");
    setStatusMsg({
      kind: "ok",
      text: isAr
        ? `أهلاً بك! تم إنشاء الأفاتار الخاص بك وأصبح العدد ${next.length}.`
        : `Welcome aboard! Your avatar is live — now ${next.length} members.`,
    });
    try {
      window.localStorage.setItem(STORAGE_SUBSCRIBERS_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const visibleAvatars = subscribers.slice(0, 11);
  const extraCount = Math.max(0, subscribers.length - visibleAvatars.length);

  return (
    <section
      dir={dir}
      className="relative flex w-full flex-col items-center justify-center overflow-hidden border-t pt-16 pb-0 sm:pt-20"
      style={{
        borderColor: "var(--ovs-line)",
        background:
          "linear-gradient(180deg, var(--ovs-card) 0%, color-mix(in oklab, var(--ovs-ink) 4%, var(--ovs-paper)) 100%)",
      }}
      data-sec="crowd"
      aria-labelledby={uid + "crowd-h"}
    >
      <div
        ref={stageRef}
        className="relative flex min-h-[590px] w-full flex-col items-center overflow-hidden sm:min-h-[640px] lg:min-h-[690px]"
      >
        {/* Text overlay above the canvas */}
        <div className="relative z-20 flex w-full max-w-3xl flex-col items-center px-5 pt-2 text-center sm:px-8 sm:pt-4">
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 14px",
              borderRadius: "999px",
              border: "1px solid var(--ovs-line)",
              backgroundColor: "var(--ovs-paper)",
              color: "var(--ovs-ink2)",
              fontSize: "12.5px",
              fontWeight: 600,
            }}
          >
            <Users
              className="size-3.5"
              style={{ color: "var(--ovs-accent)" }}
            />
            <span className="tabular-nums">
              {isAr
                ? `${crowdCount} عضو نشط`
                : `${crowdCount} members active`}
            </span>
          </div>

          <h2
            id={uid + "crowd-h"}
            style={{
              marginTop: "14px",
              fontSize: "clamp(28px, 3.8vw, 48px)",
              lineHeight: isAr ? 1.18 : 1.05,
              letterSpacing: isAr ? "0" : "-0.04em",
              fontWeight: 500,
              color: "var(--ovs-ink)",
            }}
          >
            {isAr ? "انضم إلى مجتمعنا" : "Join our community"}
          </h2>

          <p
            style={{
              marginTop: "10px",
              maxWidth: "46ch",
              fontSize: "clamp(14px, 1.15vw, 16px)",
              lineHeight: 1.5,
              color: "var(--ovs-ink2)",
            }}
          >
            {isAr
              ? "اشترك ببريدك الإلكتروني ليحصل كل مشترك على أفاتار خاص به وينضم مباشرة إلى مجتمعنا بدءاً من 11 عضواً."
              : "Subscribe with your email to claim your own avatar and join the growing community starting from 11 builders."}
          </p>

          {/* Avatar stack for community subscribers */}
          <div
            data-crowd-controls
            className="pointer-events-auto mt-4 flex flex-wrap items-center justify-center gap-2.5"
            aria-label={isAr ? "أفاتارات المشتركين في المجتمع" : "Subscribed member avatars"}
          >
            <div className="flex items-center -space-x-2 rtl:space-x-reverse">
              {visibleAvatars.map((sub) => {
                const tone = AVATAR_TONES[sub.toneIdx % AVATAR_TONES.length];
                return sub.avatar ? (
                  <img
                    key={sub.id}
                    src={sub.avatar}
                    alt={sub.label.includes("@") ? (isAr ? "عضو في المجتمع" : "Community member") : sub.label}
                    loading="lazy"
                    decoding="async"
                    className="size-9 rounded-full border-2 object-cover object-top shadow-xs transition-transform duration-150 hover:z-10 hover:scale-110"
                    style={{ borderColor: "var(--ovs-paper)" }}
                  />
                ) : (
                  <span
                    key={sub.id}
                    aria-label={isAr ? "عضو في المجتمع" : "Community member"}
                    className="grid size-9 place-items-center rounded-full border-2 text-[11px] font-bold tracking-tight shadow-xs transition-transform duration-150 hover:z-10 hover:scale-110"
                    style={{
                      borderColor: "var(--ovs-paper)",
                      backgroundColor: tone.bg,
                      color: tone.fg,
                    }}
                  >
                    {sub.initials}
                  </span>
                );
              })}
              {extraCount > 0 ? (
                <span
                  className="grid size-9 place-items-center rounded-full border-2 text-[11px] font-bold tabular-nums shadow-xs"
                  style={{
                    borderColor: "var(--ovs-paper)",
                    backgroundColor: "var(--ovs-soft, #c4dc52)",
                    color: "#10150d",
                  }}
                >
                  +{extraCount}
                </span>
              ) : null}
            </div>
          </div>

          {/* Email subscription form */}
          <form
            data-crowd-controls
            onSubmit={handleSubscribe}
            noValidate
            className="pointer-events-auto mt-4 flex w-full max-w-md flex-col items-center gap-2"
          >
            <div
              className="flex w-full items-center gap-1.5 rounded-full border p-1.5 shadow-sm"
              style={{
                borderColor: "var(--ovs-line)",
                backgroundColor: "var(--ovs-card)",
              }}
            >
              <label htmlFor={uid + "-crowd-email"} className="sr-only">
                {isAr ? "البريد الإلكتروني للاشتراك" : "Email address to join"}
              </label>
              <span className="ps-3 text-[var(--ovs-ink2)]" aria-hidden="true">
                <Mail className="size-4" />
              </span>
              <input
                id={uid + "-crowd-email"}
                type="email"
                value={emailInput}
                onChange={(e) => {
                  setEmailInput(e.target.value);
                  if (statusMsg) setStatusMsg(null);
                }}
                placeholder={isAr ? "أدخل بريدك الإلكتروني..." : "you@company.com"}
                className="min-w-0 flex-1 bg-transparent px-2 py-1.5 text-sm outline-none placeholder:text-[var(--ovs-ink2)]/70"
                style={{ color: "var(--ovs-ink)" }}
              />
              <button
                type="submit"
                className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 text-[13px] font-semibold transition-transform active:scale-95"
                style={{
                  backgroundColor: "var(--ovs-soft, #c4dc52)",
                  color: "#10150d",
                }}
              >
                <span>{isAr ? "اشترك الآن" : "Subscribe"}</span>
                <ArrowRight className={`size-3.5 ${isAr ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
            </div>

            {statusMsg ? (
              <p
                role="status"
                aria-live="polite"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
                style={{
                  backgroundColor: "var(--ovs-paper)",
                  border: "1px solid var(--ovs-line)",
                  color:
                    statusMsg.kind === "error"
                      ? "#b91c1c"
                      : "var(--ovs-accent, #3d6a12)",
                }}
              >
                {statusMsg.kind === "ok" ? <Check className="size-3.5" aria-hidden="true" /> : null}
                <span>{statusMsg.text}</span>
              </p>
            ) : null}
          </form>
        </div>

        {/* Clickable crowd interaction area strictly below the email input */}
        <div
          ref={interactionRef}
          className="relative z-10 min-h-[230px] w-full flex-1 cursor-pointer sm:min-h-[260px]"
          aria-hidden="true"
        />

        {/* Full-screen-width canvas */}
        <div className="pointer-events-none absolute inset-0 w-full">
          <CrowdCanvas
            src={CROWD_SPRITE_SRC}
            rows={15}
            cols={7}
            count={crowdCount}
            stageRef={stageRef}
            interactionRef={interactionRef}
          />
        </div>
      </div>
    </section>
  );
};

export { CrowdCanvas, Skiper39 };
export default Skiper39;
