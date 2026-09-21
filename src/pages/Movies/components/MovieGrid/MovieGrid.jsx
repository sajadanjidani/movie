import Card from "../../../../components/Card/Card";

export default function MovieGrid({ items = [] }) {

  return (
    <div className="w-8/10 h-260 mx-auto mt-10 grid grid-cols-4 grid-rows-3 gap-6">

      {items.map(item => (

        <Card
          key={item.id}
          {...item}
        />

      ))}

    </div>
  )
}