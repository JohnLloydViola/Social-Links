import style from './QrCodeComponent.module.css'
import QrCodeImage from '../assets/images/QrCodeImg.png'

function QrCodeComponent() {
  return(
    <div className={style.container} >

      <div className={style.image}>
        <img src={QrCodeImage} alt='Qr Code Image' />
      </div>

      <div className={style.description}>
        <p className={style.textHeading}>Improve your front-end skills by building projects</p>
        <p className={style.textDescription}>Scan the QR code to visit the website and take your coding skills to the next level</p>

      </div>
      
     
    </div> 
  );
}

export default QrCodeComponent;