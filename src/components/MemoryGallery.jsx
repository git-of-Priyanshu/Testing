import MemoryCard from "./MemoryCard";

const memories = [
  {
    image: "/photos/photo1.webp",
    title: "Cuuuutttieeeeee toh haiiiii ❤️",
    caption: "",
  },
  {
    image: "/photos/photo2.webp",
    title: "My Favorite Smile",
    caption: "Your smile has always been my favorite place.",
  },
  {
    image: "/photos/photo3.webp",
    title: "Mstt photoo hai naa...🤭",
    caption: "Khud lad ke khud hi roo leti h..",
  },
  {
    image: "/photos/photo4.webp",
    title: "You ❤️",
    caption: "Teekhii jubaann aisee dikhtii h...",
  },
  {
    image: "/photos/photo6.webp",
    title: "DON h meraa ❤️😈",
    caption: "Daara dhamka ke rkhti hh....",
  },
  {
    image: "/photos/photo9.webp",
    title: "Kuch Khane ke phle...🤭",
    caption: "Jb madamm ko khane ko na mile..",
  },
  {
    image: "/photos/photo7.webp",
    title: "Khane ke baad...🤭",
  },
  {
    image: "/photos/photo8.webp",
    title: "Part time bandariya bhi bn jati huu...😁😄",
  },
  {
    image: "/photos/photo5.jpg",
    title: "Kuchhuuuu Puchhhuuuuu 🥰🌷",
    caption: "My favorite picture.",
  },
];

export default function MemoryGallery() {
  return (
    <>
      {memories.map((memory, index) => (
        <MemoryCard
          key={index}
          image={memory.image}
          title={memory.title}
          caption={memory.caption}
          index={index}
          total={memories.length}
        />
      ))}
    </>
  );
}