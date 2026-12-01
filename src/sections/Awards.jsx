
function Awards() {
  const awards = [
    "AWWWARDS — HONORABLE MENTION",
    "CSSDA — SPECIAL KUDOS",
    "CSSDA — INNOVATION PUBLIC AWARD",
    "CSSDA — UI PUBLIC AWARD",
    "CSSDA — UX PUBLIC AWARD",
    "CSS WINNER — SITE OF THE DAY"
  ];

  return (
    <section className="section" id="awards">
      <p className="eyebrow">04 / RECOGNITION</p>
      <h2>WORTH THE TRY.</h2>

      {awards.map((award, index) => (
        <div className="award-row" key={award}>
          <span>0{index + 1}</span>
          <h3>{award}</h3>
          <span>↗</span>
        </div>
      ))}
    </section>
  );
}

export default Awards;
