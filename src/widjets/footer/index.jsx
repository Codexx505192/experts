import Link from "next/link";

export default function Footer(){
    return(
        <footer className="footer">
        <div className="top_footer">
          <div className="inf_tops">
              <p className="txt16">1-855-407-7728</p>

              <p className="txt17">support@studybay.com</p>

              <button className="btn5">
                <Link href="#" className="lnk4">
                Get Help
                </Link>
              </button>

              <div className="app_block">
                <button className="store_btn">
                <Link href="#" className="lnk5">
                <img src="./img/store.png" alt="" />
                </Link>
                </button>

                <button className="btn6">
                  <Link href="#" className="lnk7">
                  <img src="./img/play.png" alt="" />
                  </Link>
                </button>
              </div>
            </div>

            <div className="inf_ftr">
              <p className="txt18">Studybay Products</p>

              <ul className="ul4">
                <li>
                  <Link href="#" className="lnk5">
                  Place a Project
                  </Link>
                </li>

                <li>
                  <Link href="#" className="lnk5">
                   Studybank
                  </Link>
                </li>

                <li>
                  <Link href="#" className="lnk5">
                   Blog
                  </Link>
                </li>

                <li>
                  <Link href="#" className="lnk5">
                   Plagiarism Checker
                  </Link>
                </li>

                <li>
                  <Link href="#" className="lnk5">
                   Become an Expert
                  </Link>
                </li>
              </ul>
            </div>

             <div className="inf_ftr">
              <p className="txt18">Legal & Policies</p>

              <ul className="ul4">
                <li>
                  <Link href="#" className="lnk5">
                  Privacy Policy
                  </Link>
                </li>

                <li>
                  <Link href="#" className="lnk5">
                   Privacy Policy
                  </Link>
                </li>

                <li>
                  <Link href="#" className="lnk5">
                   Cookie Policy
                  </Link>
                </li>

                <li>
                  <Link href="#" className="lnk5">
                   Data Security 
                  </Link>
                </li>

              </ul>
            </div>

             <div className="inf_ftr">
              <p className="txt18">Company</p>

              <ul className="ul4">
                <li>
                  <Link href="#" className="lnk5">
                  About us
                  </Link>
                </li>

                <li>
                  <Link href="#" className="lnk5">
                   Affiliate Program
                  </Link>
                </li>

                <li>
                  <Link href="#" className="lnk5">
                   Honor code
                  </Link>
                </li>

              </ul>
            </div>


            <div className="inf_ftr">
              <p className="txt18">Customer Service</p>

              <ul className="ul4">
                <li>
                  <Link href="#" className="lnk5">
                  FAQ
                  </Link>
                </li>

                <li>
                  <Link href="#" className="lnk5">
                   Reviews 
                  </Link>
                </li>

                <li>
                  <Link href="#" className="lnk5">
                   Expert Ratings
                  </Link>
                </li>

               <li>
                  <Link href="#" className="lnk5">
                   Latest Projects
                  </Link>
                </li>

               <li>
                  <Link href="#" className="lnk5">
                   Project Types
                  </Link>
                </li>
              </ul>
            </div>
        </div>


        <div className="bottom_footer">
          <div className="left_footer">
            <div className="app_footer">
              <Link href="#" className="lnk_app">
               <img src="./img/insta.png" alt="" />
              </Link>

              <Link href="#" className="lnk_app">
               <img src="./img/insta.png" alt="" />
              </Link>

              <Link href="#" className="lnk_app">
               <img src="./img/insta.png" alt="" />
              </Link>

              <Link href="#" className="lnk_app">
               <img src="./img/insta.png" alt="" />
              </Link>

              <Link href="#" className="lnk_app">
               <img src="./img/insta.png" alt="" />
              </Link>

              <Link href="#" className="lnk_app">
               <img src="./img/insta.png" alt="" />
              </Link>
            </div>

            <p className="txt19">
              © 2011–2021 Studybay All Rights Reserved
            </p>

            <p className="txt20">
              Tossox Holdings Ltd, Reg.number HE 355390 Registered office Lordou Vyronos, 1, P. Lordos Centre, Block C, office 202, 3105 <br />
               Limassol, Cyprus
            </p>
          </div>

          <div className="right_footer">
            <div className="company">
              <div className="cmp">
                <img src="./img/pay.png" alt="" />
              </div>

               <div className="cmp">
                <img src="./img/pay.png" alt="" />
              </div>


               <div className="cmp">
                <img src="./img/pay.png" alt="" />
              </div>

               <div className="cmp">
                <img src="./img/pay.png" alt="" />
              </div>

               <div className="cmp">
                <img src="./img/pay.png" alt="" />
              </div>

               <div className="cmp">
                <img src="./img/pay.png" alt="" />
              </div>
            </div>

            <div className="dmca">
              <img src="./img/DMCA.png" alt="" />
            </div>
          </div>
        </div>
       </footer>
    )
}