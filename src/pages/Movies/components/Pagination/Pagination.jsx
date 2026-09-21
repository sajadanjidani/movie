export default function Pagination({pageNumber , prevHandler , nextHandler}) {
  return (
      <div className="w-100 h-12 rounded-full mx-auto mt-10 bg-white dark:bg-black overflow-hidden">
        <ul className="flex items-center justify-center h-full gap-7">
          <li onClick={prevHandler} className="w-full h-full flex justify-center items-center bg-[#0CC2FF] text-white hover:cursor-pointer">prev</li>
          <li className="py-1 px-3 hover:cursor-pointer">{pageNumber}</li>
          <li onClick={nextHandler} className="w-full h-full flex justify-center items-center bg-[#0CC2FF] text-white hover:cursor-pointer">next</li>
        </ul>
      </div>
  )
}
