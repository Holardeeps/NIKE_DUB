

const Link = ({ link }) => {
  return (
    <li>
        <a href={link.href}
            className='font-montserrat leading-normal text-lg text-slate-gray'
        >
            {link.label}
        </a>
    </li>
  )
}

export default Link
