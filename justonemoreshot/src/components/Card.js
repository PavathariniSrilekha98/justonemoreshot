import { useState } from "react";

function Card({ img }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* 🔥 IMAGE */}
      <div className="card" onClick={() => setOpen(true)}>
        <img src={img} alt="gallery" />
      </div>

      {/* 🔥 FULLSCREEN PREVIEW */}
      {open && (
        <div className="lightbox" onClick={() => setOpen(false)}>
          <img src={img} className="lightbox-img" />
        </div>
      )}
    </>
  );
}

export default Card;