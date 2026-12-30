"use client";
import { useState } from "react";

export default function Invitation() {
  const [open, setOpen] = useState(false);
  return (
    <div className={`invite${open ? " open" : ""}`} aria-hidden={open} onClick={() => setOpen(true)}>
      <div className="env-wrap">
        <p className="hello">Vous êtes invité·e·s<br />à notre mariage</p>
        <div className="env">
          <span className="flap" />
          <span className="seal"><img src="/img/triskele.png" width={1024} height={1024} alt="" /></span>
        </div>
        <p className="cta">Cliquez ici</p>
      </div>
    </div>
  );
}
