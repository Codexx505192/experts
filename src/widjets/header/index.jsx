import Link from "next/link";

export default function Header() {
    return(
        <header className="header">
        <div className="left">
         <div className="logo">
          <Link href="#">
           <img src="./img/l.png" alt="" />
          </Link>
         </div>

         <select>
          <option value="Writing Center">Writing Center</option>
          <option value="Writing Center">Writing Center</option>
         </select>

         <ul className="ul1">
         <li className="li1">
          <Link href="#" className="lnk">
          Plagiarism Checker
          </Link>
         </li>

         <li className="li1">
          <Link href="#" className="lnk">
          Studybank
          </Link>
         </li>

         <li className="li1">
          <Link href="#" className="lnk">
           Blog
          </Link>
         </li>
         </ul>
        </div>

         <div className="right">
          <Link href="#" className="lnk2">
          Log In
          </Link>

          <button className="btn3">
            <Link href="#" className="lnk3">
            Sign up
            </Link>
          </button>

          <div className="menu">
            <img src="./img/Menu.png" alt="" />
          </div>
         </div>
       </header>
    )
}