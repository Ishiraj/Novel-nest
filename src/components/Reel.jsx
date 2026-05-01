import { useRef, useState } from "react";
import "./Reel.css";

const reelData = [
  { id: 1, video: "/reels/reel.1.mp4", title: "Book Reel 1", subtitle: "A world of stories" },
  { id: 2, video: "/reels/reel.2.mp4", title: "Book Reel 2", subtitle: "Find your next read" },
  { id: 3, video: "/reels/reel.3.mp4", title: "Book Reel 3", subtitle: "Cozy reading vibes" },
  { id: 4, video: "/reels/reel.4.mp4", title: "Book Reel 4", subtitle: "Novel Nest loves you" },
  { id: 5, video: "/reels/reel.5.mp4", title: "Book Reel 5", subtitle: "Escape into books" },
];

export default function Reel() {
  const video = useRef([]);
  const [activeIndex, setActiveIndex] = useState(null);

  const handleMouseEnter = (index) => {
    setActiveIndex(index);
    video.current[index]?.play();
  };

  const handleMouseLeave = (index) => {
    setActiveIndex(null);
    video.current[index]?.pause();
  };

  return (
    <div className="reels-container">

      {/* header */}
      <div className="reels-header">
        <div>
          <p className="reels-label">Watch & Discover</p>
          <h2 className="reels-title">Book Reels</h2>
        </div>
        <p className="reels-subtitle">Hover to play</p>
      </div>

      {/* reels row */}
      <div className="reels-wrapper">
        {reelData.map((reel, index) => (
          <div
            key={reel.id}
            className={`reel-card ${activeIndex === index ? "reel-card-active" : ""}`}
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={() => handleMouseLeave(index)}
          >

            {/* play icon */}
            <div className={`reel-play-icon ${activeIndex === index ? "reel-play-hidden" : ""}`}>
              ▶
            </div>

            {/* number badge */}
            <div className="reel-number">{String(index + 1).padStart(2, "0")}</div>

            {/* video */}
            <video
              ref={(el) => (video.current[index] = el)}
              src={reel.video}
              muted
              loop
              playsInline
              className="reel-video"
            />

            {/* overlay */}
            <div className="reel-overlay">
              <p className="reel-overlay-subtitle">{reel.subtitle}</p>
              <p className="reel-overlay-title">{reel.title}</p>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}