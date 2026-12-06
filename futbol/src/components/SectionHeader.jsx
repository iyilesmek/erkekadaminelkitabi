export default function SectionHeader({ eyebrow, title, description, children }) {
  return (
    <div className="section-header">
      <div className="section-heading">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {children && <div className="section-tools">{children}</div>}
    </div>
  )
}
