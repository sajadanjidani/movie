import Card from "../../../../components/Card/Card";

export default function MovieGrid({ items = [] }) {

  return (
    <div className="lg:w-8/10 md:w-9/10 w-98/100 h-auto mx-auto mt-10 grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 lg:grid-rows-3 md:grid-rows-4 md:gap-6 gap-x-3 gap-y-6">

      {items.map(item => (

        <Card
          key={item.id}
          {...item}
        />

      ))}

    </div>
  )
}