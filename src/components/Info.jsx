import profileImg from "../assets/profile-img-500.jpg"

export default function Info() {
   return (
      <>
         <img src={profileImg} alt="profile image" className="profileImg" />

         <div className="profileTxt">
            <span className="name">bforbit</span>
            <p className="jobTitle">Web Professional</p>
            <p className="website"><a href="https://bforbit.net">bforbit.net</a></p>
         </div>

         <button className="email"><img src="./public/Mail.png" alt="" /> <span className="emailTxt">Email</span></button>
      </>
   )
}