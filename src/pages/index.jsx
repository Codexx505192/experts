import Footer from "@/widjets/footer";
import Header from "@/widjets/header";
import Link from "next/link";
import { useState } from "react";


export default function Home() {
const [file, setFile] = useState(null);

  const handleDrop = (e) => {
    e.preventDefault();
    const uploadedFile = e.dataTransfer.files[0];
    setFile(uploadedFile);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  return (
    <>
     <section id="home-page">
      <div className="container">
       <Header/>

       <div className="banner">
        <div className="b_left">
         <p className="txt1">
          Do you have essays sitting idle on your <br />
           laptop?
         </p>

         <p className="txt2">
           Why not sell them and make some cash?  Selling essays online is <br />
            a great choice if you want to make some pocket change! Studybay <br />
             can pay up to $150 for your high-quality essays.
         </p>
        </div>


        <div className="b_right">
           <img src="./img/b_r.png" alt="" />
        </div>
       </div>
      </div>
     </section>

     <section>
      <div className="container">
        <div className="upload_block">
          <div className="upl_top">
            <p className="txt3">Upload Work And Earn Money</p>

            <div className="attch_bl">
              <div className="itm">

              </div>
              

              <div className="green_line"></div>
              <div className="itm">

              </div>

              <div className="green_line"></div>
              <div className="itm">

              </div>

              <div className="green_line"></div>
              <div className="itm">

              </div>
            </div>
          </div>


          <div className="upl_bottom">
            <form className="frm">
             <div className="f_bt">
              <div className="input_left">
               <div className="inp">
                <span className="eml">email</span>
                <input type="email" className="inp1"/>
               </div>

               <div className="inp">
                <span className="eml">Project Title</span>
                <input type="text" className="inp1"/>
               </div>

              </div>

              <div className="input_right">
                 <div
      className="upload-box"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <div className="icon">📎</div>

      <p>
        Drag & Drop to upload or <span className="browse">Browse</span>
      </p>

      <input
        type="file"
        onChange={handleFileChange}
        className="file-input"
      />

      {file && <p className="file-name">{file.name}</p>}
    </div>
                
                <button className="btn4">
                  Next Step
                </button>
              </div>
              
             </div>
            </form>

           
          </div>
        </div>
      </div>
     </section>

     <section>
      <div className="container">
        <div className="how_block">
          <p className="txt4">How Can You Get Started?</p>

          <div className="txt_block">
            <p className="txt5">
          Many websites claim to give you a good price for your essays. However, you need to look <br />
           out for red flags. Some websites may never pay, while some request a deposit from your end <br />
            to get the ball rolling. So, where to sell essays online?
          </p>

          <p className="txt5">
            At Studybay, we do not want your deposit; we want your quality essays! We believe your <br />
             words will speak louder, and here is how you can get started. 
          </p>

          <ol className="ol1">
            <li className="li1">
              Pick one of your essays, and make sure it’s free of errors, plagiarism, and any SPIN <br />
               content.
            </li>

            <li className="li1">
              Please submit your essay via email to support@studybay.com or upload it to our website <br />
               using the contact form.
            </li>

            <li className="li1">You will be notified via email that your essay has been received and processed. </li>

            <li className="li1">
              After receiving your essay, our professionals will review it, check for plagiarism, and <br />
               consider other criteria before responding to you within five working days.
            </li>

            <li className="li1">
              After your essay is approved, we will send you an email with an offer.
            </li>

            <li className="li">
              If you accept our offer, we will deposit cash into your PayPal account.
            </li>

            <li className="li1">
              The essay then becomes our sole property after you receive the payment, and we are <br />
               allowed to use it as we see fit.
            </li>
          </ol>

          <p className="txt6">
           Now keep in mind that the more work you put into your essay, the more likely it will get <br />
            accepted. As the best website for buying and selling essays, we believe quality inputs lead <br />
             to quality results. Let’s take a look at the terms of acceptance for an essay. 
          </p>
          </div>
        </div>
      </div>
     </section>

     <section>
      <div className="container">
        <div className="our_block">
          <p className="txt7">Our Standards of Acceptance</p>

          <div className="txt_block2">
            <p className="txt8">
              We take pride in our quality of work and will only accept essays for money that are up to our <br />
               standards. We take essays that fulfill the following conditions:
            </p>

            <ul className="ul2">
              <li>
                We expect the essay to have a minimum of 500 words. 
              </li>

              <li>
                The essays need to be original with no SPIN or AI-generated text. 
              </li>

              <li>
                We make sure there is no plagiarized content and that the text passes Grammarly’s <br />
                 check.
              </li>

              <li>
                The essay must not be available anywhere else on the internet. Once sold, we would like <br />
                 you to know that it is no longer “my” intellectual property and cannot be sold or <br />
                  published elsewhere. 
              </li>
            </ul>

            <p className="txt9">
              To be fair to our customers, we strive to provide them with the best essays. So when you sell <br />
               us your old college essays or high school essays for money, we make sure that they help <br />
                students out in their time of need. 
            </p>
          </div>
        </div>
      </div>
     </section>

     <section>
      <div className="container">
        <div className="how_much_block">
          <p className="txt10">How Much Will You Get Paid?</p>

          <div className="txt_block3">
            <p className="txt11">
              This question has no straightforward answer. However, we will tell you all the factors that are <br />
               considered while calculating your pay. 
            </p>

            <ul className="ul3">
             <li>
              The length of your paper is directly proportional to the money you get paid.
             </li>

             <li>
              The project type is another consideration. Just as weekly quizzes don’t have the same <br />
               value as the final paper, assignment papers pay less than a final essay paper.
             </li>

             <li>
              The subject plays a factor in the price. We understand the ease of a subject is subjective <br />
               to students and writers, but we do have to segregate them. Technical papers do tend to <br />
                pay more. 
             </li>

             <li>
              Language plays a major role when selling papers online. Sometimes it is considered on <br />
               its own, but often it is paired with the subject or the project type. 
             </li>

             <li>
              What academic level is the essay written for? When you sell school essays, they are <br />
               priced lower than university or college papers. 
             </li>

             <li>
              Reference list is one of the factors affecting the price.
             </li>

             <li>
              In-text citations of research sources (using MLA, APA, or Chicago style) might as well <br />
               affect the cost.
             </li>
            </ul>

            <p>
              Don’t be afraid; we know this is a long list, but this is what it takes to be a reliable source of <br />
               papers online for the students of today! If all the factors don’t fall into place for you, a few of <br />
                them surely will, which is enough to get you a reasonable price for your hard work.
            </p>
          </div>
        </div>
      </div>
     </section>

     <section>
      <div className="container">
        <div className="what_block">
          <p className="txt12">What Else Must You Keep in Mind?</p>

          <div className="txt_block4">
            <p className="txt13">
              An extremely important aspect of your essay needs to be originality. We expect the seller to <br />
               be the owner of their product. We don’t want our reputations tarnished, nor yours. For a <br />
                continued relationship between you and Studybay, we request you only sell essays that you <br />
                 have written. So please pick the papers you consider as “my essays”.
            </p>

            <p className="txt13">
              We do not accept articles that seem like they were AI-generated. We have a strict “No SPIN” <br />
               policy on all our writers, and this is to protect the students who will eventually use your work <br />
                for their projects. 
            </p>

            <p className="txt13">
              And finally, if your essay has not been accepted, we may not explain our reasons. If we feel <br />
               the articles were mass-produced or generated using AI, we have the right to reject your <br />
                submission without an explanation. As mentioned above, this is part of our protocol against <br />
                 SPIN.
            </p>
          </div>
        </div>
      </div>
     </section>

     <section>
      <div className="container">
        <div className="ready_block">
          <p className="txt14">Ready to Make Some Cash?</p>

          <div className="txt_block5">
            <p className="txt15">
              If you have worked hard on your essays, you don't need to hesitate. We have scrutinized <br />
               enough essays to get a sense of original work and quality. We are certain that your hard <br />
                work will be well rewarded. We hope to hear from you soon!
            </p>
          </div>
        </div>
      </div>
     </section>

     <section>
      <div className="container">
       <Footer/>
      </div>
     </section>
    </>
  );
}
