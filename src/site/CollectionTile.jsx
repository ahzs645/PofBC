// The same tile supports the logo gallery's in-place buttons and routed links.
export function CollectionTile({ as: Control, cover, label, children, ...props }) {
  return <Control className="gallery__collection" {...props}>
    {cover}
    <span className="gallery__collection-text">
      <span className="gallery__collection-title">{label}</span>
      {children}
    </span>
  </Control>
}
