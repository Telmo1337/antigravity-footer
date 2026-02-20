import { linksThree } from "../../constants/footer"

const LinksThree = () => {
  return (
    <div className="flex flex-row items-start gap-4 md:gap-12">
          {linksThree.map((link) => (
            <ul key={link.title} className="mb-2">
              <a href={link.url} className="text-neutral-500 font-semibold text-[.9em] transition-all duration-300 hover:underline">{link.title}</a>
            </ul>
          ))}
        </div>
  )
}

export default LinksThree