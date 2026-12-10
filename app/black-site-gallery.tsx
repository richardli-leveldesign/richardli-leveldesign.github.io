"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "./i18n";

declare global {
  interface Window {
    YT?: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

type GalleryItem = {
  type: "video" | "image";
  src: string;
  bilibiliSrc?: string;
  thumbnail: string;
  alt: string;
};

const blackSiteGalleryItems: GalleryItem[] = [
  {
    type: "video" as const,
    src: "https://www.youtube.com/embed/7fnmoxMbTj8?enablejsapi=1&origin=https%3A%2F%2Frichardli-leveldesign.github.io&rel=0&vq=hd720",
    bilibiliSrc: "https://player.bilibili.com/player.html?bvid=BV12mgi6GESd&page=1&high_quality=1&danmaku=0&autoplay=0",
    thumbnail: "https://img.youtube.com/vi/7fnmoxMbTj8/hqdefault.jpg",
    alt: "Black Site video",
  },
  ...Array.from({ length: 19 }, (_, index) => ({
    type: "image" as const,
    src: `/black-site-gallery/Screenshot%20${index + 1}.jpg`,
    thumbnail: `/black-site-gallery/Screenshot%20${index + 1}.jpg`,
    alt: `Black Site gallery image ${index + 1}`,
  })),
];

const killTheMakersGalleryImageNames = [
  "RLi_TGP1_KilltheMakers_Screenshot_03.jpg",
  "RLi_TGP1_KilltheMakers_Screenshot_04.jpg",
  "RLi_TGP1_KilltheMakers_Screenshot_05.jpg",
  "RLi_TGP1_KilltheMakers_Screenshot_06.jpg",
  "RLi_TGP1_KilltheMakers_Screenshot_07.jpg",
  "RLi_TGP1_KilltheMakers_Screenshot_08.jpg",
  "RLi_TGP1_KilltheMakers_Screenshot_09.jpg",
  "HolcombW_TGP1_KilltheMakers_Screenshot_010.jpg",
  "HolcombW_TGP1_KilltheMakers_Screenshot_08.jpg",
  "HolcombW_TGP1_KilltheMakers_Screenshot_09.jpg",
];

const killTheMakersGalleryItems: GalleryItem[] = [
  {
    type: "video" as const,
    src: "/kill-the-makers-walkthrough.mp4",
    thumbnail: "/kill-the-makers-header-capsule.png",
    alt: "Kill the Makers walkthrough video",
  },
  ...killTheMakersGalleryImageNames.map((name, index) => ({
  type: "image" as const,
  src: `/kill-the-makers-gallery/${name}`,
  thumbnail: `/kill-the-makers-gallery/${name}`,
  alt: `Kill the Makers gallery image ${index + 1}`,
  })),
];

const hamsterballinGalleryImageNames = [
  "Hamsterballin 1-player racing.jpg",
  "Hamsterballin 2-player split screen.jpg",
  "Hamsterballin 4-player character select screen.jpg",
  "Hamsterballin 4-player split screen.jpg",
  "Hamsterballin Cabelway Entrance.jpg",
  "Hamsterballin Cableway Track 2.jpg",
  "Hamsterballin Character - Green Solidier.jpg",
  "Hamsterballin D20.jpg",
  "Hamsterballin Hidden Cabelway Entrance.jpg",
  "Hamsterballin Menu Screen.jpg",
  "Hamsterballin Pickup Balls.jpg",
  "Hamsterballin Podium Happy Dance.jpg",
  "Hamsterballin Shield.jpg",
  "Hamsterballin Speed Boost.jpg",
  "Hamsterballin Tack 03 Gatcha Dispenser.jpg",
  "Hamsterballin Track 03 Cabelway Shortcut.jpg",
  "Hamsterballin Track 1 Flythrough.jpg",
  "Hamsterballin Track 2.jpg",
  "Hamsterballin Wavey Road.jpg",
];

const hamsterballinGalleryItems: GalleryItem[] = [
  {
    type: "video" as const,
    src: "https://www.youtube.com/embed/gUAml3nPHnU?enablejsapi=1&origin=https%3A%2F%2Frichardli-leveldesign.github.io&rel=0&vq=hd720",
    bilibiliSrc: "https://player.bilibili.com/player.html?bvid=BV11Ugi6rE2X&page=1&high_quality=1&danmaku=0&autoplay=0",
    thumbnail: "https://img.youtube.com/vi/gUAml3nPHnU/hqdefault.jpg",
    alt: "Hamsterballin' gameplay video",
  },
  ...hamsterballinGalleryImageNames.map((name, index) => ({
    type: "image" as const,
    src: `/hamsterballin-gallery/${encodeURIComponent(name)}`,
    thumbnail: `/hamsterballin-gallery/${encodeURIComponent(name)}`,
    alt: `Hamsterballin' gallery image ${index + 1}: ${name.replace(/^Hamsterballin\s*/, "").replace(/\.jpg$/, "")}`,
  })),
];

const fireflyGalleryImageNames = [
  "image7.png",
  "image8.png",
  "image9.png",
  "image10.png",
  "image11.png",
  "image12.png",
  "image13.png",
  "image14.png",
  "image15.png",
  "image16.jpeg",
  "image17.jpeg",
  "image18.jpeg",
  "image19.jpeg",
  "image20.jpeg",
  "image21.jpeg",
  "image22.jpeg",
];

const fireflyGalleryItems: GalleryItem[] = [
  {
    type: "video" as const,
    src: "https://www.youtube.com/embed/N-Jp-nm15Kg?enablejsapi=1&origin=https%3A%2F%2Frichardli-leveldesign.github.io&rel=0&vq=hd720",
    bilibiliSrc: "https://player.bilibili.com/player.html?bvid=BV12mgi6GEH2&page=1&high_quality=1&danmaku=0&autoplay=0",
    thumbnail: "https://img.youtube.com/vi/N-Jp-nm15Kg/hqdefault.jpg",
    alt: "Starfield: Firefly video",
  },
  ...fireflyGalleryImageNames.map((name, index) => ({
    type: "image" as const,
    src: `/firefly-gallery/${name}`,
    thumbnail: `/firefly-gallery/${name}`,
    alt: `Starfield: Firefly gallery image ${index + 1}`,
  })),
];

const pitStopGalleryImageNames = Array.from({ length: 15 }, (_, index) => `image${index + 9}.jpeg`);

const pitStopGalleryItems: GalleryItem[] = [
  {
    type: "video" as const,
    src: "https://www.youtube.com/embed/QWvhKCl7WyE?enablejsapi=1&origin=https%3A%2F%2Frichardli-leveldesign.github.io&rel=0&vq=hd720",
    bilibiliSrc: "https://player.bilibili.com/player.html?bvid=BV1Uygi65EKV&page=1&high_quality=1&danmaku=0&autoplay=0",
    thumbnail: "https://img.youtube.com/vi/QWvhKCl7WyE/hqdefault.jpg",
    alt: "Half-Life 2: Pit Stop video",
  },
  ...pitStopGalleryImageNames.map((name, index) => ({
    type: "image" as const,
    src: `/pit-stop-gallery/${name}`,
    thumbnail: `/pit-stop-gallery/${name}`,
    alt: `Half-Life 2: Pit Stop gallery image ${index + 1}`,
  })),
];

const quakeSplitGalleryItems: GalleryItem[] = [
  {
    type: "video" as const,
    src: "https://www.youtube.com/embed/rH4ZXPUQPJ4?enablejsapi=1&origin=https%3A%2F%2Frichardli-leveldesign.github.io&rel=0&vq=hd720",
    bilibiliSrc: "https://player.bilibili.com/player.html?bvid=BV1Dzgi6mEKg&page=1&high_quality=1&danmaku=0&autoplay=0",
    thumbnail: "https://img.youtube.com/vi/rH4ZXPUQPJ4/hqdefault.jpg",
    alt: "Quake 3: The Split gameplay video",
  },
  ...Array.from({ length: 15 }, (_, index) => {
    const imageNumber = index + 7;
    return {
      type: "image" as const,
      src: `/quake-3-details/image${imageNumber}.jpeg`,
      thumbnail: `/quake-3-details/image${imageNumber}.jpeg`,
      alt: `Quake 3: The Split gallery image ${index + 1}`,
    };
  }),
];

export function BlackSiteGallery({ items = blackSiteGalleryItems, kind = "blacksite" }: { items?: GalleryItem[]; kind?: "blacksite" | "killTheMakers" | "hamsterballin" | "firefly" | "pitStop" | "quakeSplit" | "overload" }) {
  const { dictionary, locale } = useLanguage();
  const content = dictionary as any;
  const galleryTitle = content.gallery[kind] || content.projects[kind]?.title || content.projects["quake-3-the-split"]?.title;
  const galleryImages = items.map((item, index) => ({
    ...item,
    src: locale === "zh" && item.bilibiliSrc ? item.bilibiliSrc : item.src,
    alt: content.projects[kind]?.galleryAlts?.[index] ?? `${galleryTitle} ${item.type === "video" ? content.gallery.video : content.gallery.image} ${index + 1}`,
  }));
  const [current, setCurrent] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const playerRef = useRef<any>(null);

  const previous = () => setCurrent((index) => (index - 1 + galleryImages.length) % galleryImages.length);
  const next = () => setCurrent((index) => (index + 1) % galleryImages.length);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    const frame = window.requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: "auto" }));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (galleryImages[current].type === "video") return;

    const timer = window.setTimeout(() => {
      setCurrent((index) => (index + 1) % galleryImages.length);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [current, videoPlaying]);

  useEffect(() => {
    setVideoPlaying(false);
    playerRef.current?.destroy?.();
    playerRef.current = null;

    if (galleryImages[current].type !== "video" || galleryImages[current].src.startsWith("/") || !galleryImages[current].src.includes("youtube.com")) return;

    let active = true;
    const createPlayer = () => {
      if (!active || !window.YT?.Player) return;
      playerRef.current = new window.YT.Player("blacksite-youtube-player", {
        events: {
          onReady: (event: any) => event.target.setPlaybackQuality?.("hd720"),
          onStateChange: (event: any) => {
            if (event.data === 1) setVideoPlaying(true);
            if (event.data === 2) setVideoPlaying(false);
            if (event.data === 0) {
              setVideoPlaying(false);
              setCurrent((index) => (index + 1) % galleryImages.length);
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      createPlayer();
    } else {
      const previousReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previousReady?.();
        createPlayer();
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(script);
      }
    }

    return () => {
      active = false;
      playerRef.current?.destroy?.();
      playerRef.current = null;
    };
  }, [current, locale]);

  return (
    <div className="blacksite-gallery" aria-label={`${galleryTitle} ${content.labels.gallery}`}>
      <div className="blacksite-gallery-frame" aria-live="polite">
        {galleryImages[current].type === "video" ? (
          galleryImages[current].src.startsWith("/") ? (
            <video className="blacksite-gallery-video" controls playsInline preload="metadata" onEnded={next}>
              <source src={galleryImages[current].src} type="video/mp4" />
              {content.labels.browserVideoUnsupported}
            </video>
          ) : galleryImages[current].src.includes("youtube.com") ? (
            <iframe key={galleryImages[current].src} id="blacksite-youtube-player" className="blacksite-gallery-video" src={galleryImages[current].src} title={galleryImages[current].alt} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
          ) : (
            <iframe className="blacksite-gallery-video" src={galleryImages[current].src} title={galleryImages[current].alt} allow="fullscreen" allowFullScreen />
          )
        ) : (
          <img src={galleryImages[current].src} alt={galleryImages[current].alt} />
        )}
        <button className="gallery-arrow gallery-arrow-left" type="button" onClick={previous} aria-label={content.labels.previous}>←</button>
        <button className="gallery-arrow gallery-arrow-right" type="button" onClick={next} aria-label={content.labels.next}>→</button>
      </div>
      <div className="blacksite-gallery-thumbnails" aria-label={content.labels.chooseGallery}>
        {galleryImages.map((image, index) => (
          <button
            key={image.src}
            className={`gallery-thumbnail${index === current ? " is-active" : ""}`}
            type="button"
            onClick={() => setCurrent(index)}
            aria-label={`${content.labels.showGallery} ${index + 1}`}
            aria-current={index === current ? "true" : undefined}
          >
            <img src={image.thumbnail} alt="" />
          </button>
        ))}
      </div>
      <div className="blacksite-gallery-meta">
        <span>{String(current + 1).padStart(2, "0")} / {String(galleryImages.length).padStart(2, "0")}</span>
        <span>{content.labels.autoPlay}</span>
      </div>
    </div>
  );
}

export function KillTheMakersGallery() {
  return <BlackSiteGallery items={killTheMakersGalleryItems} kind="killTheMakers" />;
}

export function HamsterballinGallery() {
  return <BlackSiteGallery items={hamsterballinGalleryItems} kind="hamsterballin" />;
}

export function FireflyGallery() {
  return <BlackSiteGallery items={fireflyGalleryItems} kind="firefly" />;
}

export function PitStopGallery() {
  return <BlackSiteGallery items={pitStopGalleryItems} kind="pitStop" />;
}

export function QuakeSplitGallery() {
  return <BlackSiteGallery items={quakeSplitGalleryItems} kind="quakeSplit" />;
}

const overloadGalleryItems: GalleryItem[] = [
  {
    type: "video",
    src: "https://www.youtube.com/embed/624x73BOBSc?enablejsapi=1&origin=https%3A%2F%2Fwww.ruichili.net&rel=0",
    bilibiliSrc: "https://player.bilibili.com/player.html?bvid=BV14BC6zDEh4&page=1&high_quality=1&danmaku=0&autoplay=0",
    thumbnail: "/overload/overview.jpg",
    alt: "Overload video",
  },
  ...[5, 6, 7, 8, 3, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18].map((number) => {
    const src = `/overload/image${number}.jpg`;
    return { type: "image" as const, src, thumbnail: src, alt: "" };
  }),
];

export function OverloadGallery() {
  return <BlackSiteGallery items={overloadGalleryItems} kind="overload" />;
}
