import type { MediaItem } from "../components/GridWall"

export const homeMedia: {
  title: string
  subtitle: string
  items: MediaItem[]
} = {
  title: "3D ANIMATION",
  subtitle: "Selected works",
  items: [

    {  type: "image",
      src: "/2.png",
      buttonText:'פרטים נוספים',
      buttonHref:'/'
},
    {  type: "image",
      src: "/3.png",
            buttonText:'פרטים נוספים',
      buttonHref:'/'
},
    {  type: "image",
      src: "/4.png",
            buttonText:'פרטים נוספים',
      buttonHref:'/'
},
    {  type: "image",
      src: "/5.png",
            buttonText:'פרטים נוספים',
      buttonHref:'/'
},
  ],
}
