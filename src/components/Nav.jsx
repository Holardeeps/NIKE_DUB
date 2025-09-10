import { headerLogo } from '../assets/images';
import { hamburger } from '../assets/icons'
import { navLinks } from '../constants';
import Link from './Link';

const Nav = () => {
  return (
    <header className="px-8 py-8 z-10 absolute w-full">

        <nav className="flex justify-between items-center  max-container  ">
            
            <a href="/">

                <img 
                    src={headerLogo}
                    alt="headerLogo"
                    width={130}
                    height={29}
                />
            </a>

            <ul className=" flex justify-center items-center gap-16 max-lg:hidden">
              {
                navLinks.map((link, index) => (
                  <Link key={index} link={link}/>
                ))
              }
            </ul>

            <div className="flex justify-center items-center gap-2 max-lg:hidden font-montserrat leading-normal text-lg">
              <h2>Sign In</h2>
              <h2>/</h2>
              <h2>Explore Now</h2>
            </div>

            <div className='hidden max-lg:block'>
              <img src={hamburger} alt="Menu Icon" width={25} height={25} />
            </div>

        </nav>
    </header>
  )
}

export default Nav
