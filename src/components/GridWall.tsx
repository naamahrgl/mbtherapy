// GridWall.tsx
import { Box, Title, Button } from "./ui"
type ImageItem = {
  type: "image"
  src: string
  title?: string
   subtitle?: string
   buttonText: string
   buttonHref: string

}

type VimeoItem = {
  type: "vimeo"
  videoId: string
    cover: string
  title?: string
subtitle?: string
   buttonText: string
   buttonHref: string
}

export type MediaItem = ImageItem | VimeoItem

type GridWallProps = {
  items: MediaItem[]
    onSelect?: (item: MediaItem) => void

}


export default function GridWall({ items, onSelect}: GridWallProps) {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-8">
      <div className="
        mx-auto grid max-w-[1800px]
        grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3
      ">
{items.map((item, index) => (
  <div key={index} className="flex flex-col gap-2 items-center justify-center">
    
    {/* קוביית המדיה */}
<figure
  onClick={() => onSelect?.(item)}
  className="
    relative
    w-full
    aspect-[16/9]
    overflow-hidden
    rounded-xl
    bg-neutral-900
    cursor-pointer
  "
>


{item.type === "image" && (
  <img
    src={item.src}
    alt={item.title ?? ""}
    className="w-full h-full object-cover"
  />


  
)}

{item.type === "vimeo" && (
  <img
    src={item.cover}
    alt={item.title ?? ""}
    className="w-full h-full object-cover"
  />
)}
    {/* כפתור */}
    {item.buttonText && item.buttonHref && (
        <div
    className="
      absolute
      bottom-4
      left-1/2
      -translate-x-1/2
      z-10
    "
  >
      <Button
        text={item.buttonText}
        href={item.buttonHref}
        variant="primary"
        className="mt-3"
      />
          </div>

    )}
    </figure>

    {/* כותרת + סאב */}
    {(item.title || item.subtitle) && (
      <div className="px-1">
        {item.title && (
          <div className="text-sm font-medium text-neutral-900">
            {item.title}
          </div>
        )}
        {item.subtitle && (
          <div className="text-xs text-neutral-500">
            {item.subtitle}
          </div>
        )}
      </div>
    )}

  </div>
))}


      </div>
    </section>
  )
}

