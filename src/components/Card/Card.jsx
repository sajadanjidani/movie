import { Link } from "react-router-dom";
import CardButton from "./CardButton";

export default function Card({id , type, poster}) {
  return (
    <Link
      to={`/movie/${id}`}
      draggable={false}
      className="
        min-full
        h-full
        rounded-2xl
        bg-cover
        bg-center
        bg-no-repeat
        relative
        select-none
      "
      style={{
        backgroundImage: `url(${poster})`,
      }}
    >
      <CardButton id={id} type={type}/>
    </Link>
  );
}