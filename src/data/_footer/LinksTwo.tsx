import { linksTwo } from "../../constants/footer"

const LinksTwo = () => {
  return (
    <div className="flex flex-col">
      {linksTwo.map((link) => (
        <ul key={link.title} className="mb-2">
          <a href={link.url} className="text-neutral-700 font-semibold text-[.9em] transition-all duration-300 hover:underline">{link.title}</a>
        </ul>
      ))}
    </div>
  )
}

export default LinksTwo