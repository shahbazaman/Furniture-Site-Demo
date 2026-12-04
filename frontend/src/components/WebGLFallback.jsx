export default function WebGLFallback({ imageUrl, alt = "Furniture preview" }) {
  if (imageUrl) {
    return (
      <div className="w-full h-full relative bg-cream overflow-hidden">
        <img src={imageUrl} alt={alt} className="w-full h-full object-cover" />
      </div>
    )
  }
  return <div className="ph w-full h-full" />
}
