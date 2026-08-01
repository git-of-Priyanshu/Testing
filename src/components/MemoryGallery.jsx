import MemoryCard from "./MemoryCard";

const memories = [
  {
    image: "/photos/photo1.jpg",
    title: "Cuuuutttieeeeee toh haiiiii ❤️",
    caption: "",
  },
  {
    image: "/photos/photo2.jpg",
    title: "My Favorite Smile",
    caption: "Your smile has always been my favorite place.",
  },
  {
    image: "/photos/photo3.jpg",
    title: "Mstt photoo hai naa...🤭",
    caption: "Khud lad ke khud hi roo leti h..",
  },
  {
    image: "/photos/photo4.jpg",
    title: "You ❤️",
    caption: "Teekhii jubaann aisee dikhtii h...",
  },
  {
    image: "/photos/photo6.jpg",
    title: "DON h meraa ❤️😈",
    caption: "Daara dhamka ke rkhti hh....",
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