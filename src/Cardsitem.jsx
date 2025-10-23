import React from "react";

const cardStyle = {
  position: "relative",
  overflow: "hidden",
  flex: 1,
  minWidth: 200,
  padding: "16px",
  borderRadius: "14px",
  background: "#606060b7",
  boxShadow: "0 6px 18px rgba(0,0,0,0.18)",
  border: "1px solid #373737ff",
};

const imgBase = {
  position: "absolute",
  zIndex: 0,
  pointerEvents: "none",
  // opacity: 0.25,               // ปรับโปร่งใสได้
  filter: "drop-shadow(0 4px 12px rgba(0,0,0,.35))",
};

const titleWrap = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "8px 12px",
  borderRadius: "12px",
  background: "linear-gradient(135deg, rgba(255,255,255,0.22), rgba(255,255,255,0.06))",
  border: "1px solid rgba(255,255,255,0.35)",
  boxShadow: "0 8px 20px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.3)",
  backdropFilter: "blur(8px)",
  WebkitBackdropFilter: "blur(8px)",
  marginBottom: "10px",
  position: "relative",
  zIndex: 1,
};

const titleAccent = {
  width: 6, height: 20, borderRadius: 6,
  background: "linear-gradient(180deg,#ff6a00,#ff0084)",
};

const titleText = {
  fontSize: "14px", fontWeight: 700, color: "#fff",
  textTransform: "uppercase", letterSpacing: "0.04em",
  textShadow: "0 1px 2px rgba(0,0,0,0.35)",
};

const valueStyle = {
  fontSize: "18px", fontWeight: 700, color: "#e5e7eb",
  wordBreak: "break-word", whiteSpace: "pre-line",
  position: "relative", zIndex: 1,
};

const wrapStyle = {
  display: "flex",
  gap: "16px",
  alignItems: "stretch",
  justifyContent: "center",
  padding: "16px",
  borderRadius: "16px",
  flexWrap: "wrap",
};

const formatBaht = (n) =>
  typeof n === "number" ? n.toLocaleString("th-TH", { maximumFractionDigits: 2 }) : n;

const Cardsitem = ({
  information, price, qty,
  img1, img1Style,   // รูปกล่องที่ 1 + สไตล์ระบุตำแหน่ง
  img2, img2Style,   // รูปกล่องที่ 2
  img3, img3Style,   // รูปกล่องที่ 3
}) => {
  return (
    <div style={wrapStyle}>
      {/* กล่อง 1 */}
      <div style={cardStyle}>
        {img1 && <img src={img1} alt="" style={{ ...imgBase, ...img1Style }} />}
        <div style={titleWrap}>
          <span style={titleAccent} />
          <span style={titleText}>ข้อมูลเกี่ยวกับตัวเอง</span>
        </div>
        <div style={valueStyle}>{information ?? "-"}</div>
      </div>

      {/* กล่อง 2 */}
      <div style={cardStyle}>
        {img2 && <img src={img2} alt="" style={{ ...imgBase, ...img2Style }} />}
        <div style={titleWrap}>
          <span style={titleAccent} />
          <span style={titleText}>ข้อมูลเกี่ยวกับที่อยู่</span>
        </div>
        <div style={valueStyle}>
          {price !== undefined && price !== null ? `${formatBaht(price)}` : "-"}
        </div>
      </div>

      {/* กล่อง 3 */}
      <div style={cardStyle}>
        {img3 && <img src={img3} alt="" style={{ ...imgBase, ...img3Style }} />}
        <div style={titleWrap}>
          <span style={titleAccent} />
          <span style={titleText}>ข้อมูลวิชาที่ชอบเรียน</span>
        </div>
        <div style={valueStyle}>{qty ?? "-"}</div>
      </div>
    </div>
  );
};

export default Cardsitem;
