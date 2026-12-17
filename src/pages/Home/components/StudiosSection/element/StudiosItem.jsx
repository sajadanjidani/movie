
export default function StudiosItem({alt , srcImage}) {
  return (
    <div className="flex justify-center items-center bg-[#030A1B] dark:bg-[#EBFAFF] md:w-40 w-35 md:h-40 h-35 rounded-4xl">
      <img alt={alt} src={srcImage} />
    </div>
  )
}
