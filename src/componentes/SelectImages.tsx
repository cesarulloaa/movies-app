import { useState, type ChangeEvent } from "react";
import styles from "./SelectImage.module.css";


export default function SelectImages(props: SelecImagesProps) {

  const [image64, setImage64] = useState("");
  const [imgaeURL, setImageURL] = useState(props.imageUrl ? props.imageUrl : "");

  const manageOnChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      toBase64(file).then(value => setImage64(value)).catch(error => console.error(error));


      props.imageSelected?.(file);

      setImageURL("");
    }
  };

  const toBase64 = (file: File) => {
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    })


  }

  return (
    <div className="form-group">
      <label htmlFor="">{props.label}</label>
      <div>
        <input type="file" accept=".jpg, .jpeg, .png" onChange={manageOnChange} />
      </div>

      {image64 ?
        <div className={styles.div}>
          <div>
            <img src={image64} alt="Selected Image" />
          </div>
        </div> : undefined}


      {imgaeURL ?
        <div className={styles.div}>
          <div>
            <img src={imgaeURL} alt="Actor's Image" />
          </div>
        </div> : undefined}
    </div>
  )
}

interface SelecImagesProps {
  label: string;
  imageUrl?: string;
  imageSelected?: (image: File) => void;
}