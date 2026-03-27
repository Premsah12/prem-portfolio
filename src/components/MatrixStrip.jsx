export default function MatrixStrip() {
    return <div className="matrix-container"></div>;
    <div className="matrix-strip">
    {[...Array(5)].map((_, p) => (
      <div className="matrix-pattern" key={p}>
        {[...Array(40)].map((_, i) => (
          <div className="matrix-column" key={i}></div>
        ))}
      </div>
    ))}
  </div>
  
      
    
  }
  