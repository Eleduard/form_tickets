import { useState } from "react";
import { BtnEnviarArchivo } from "./BtnEnviarArchivo";

const CargaArchivo = () => {
  const [formData, setFormData] = useState({
    "receipt_id": "",
    "comercio_nombre": "",
    "fecha": null,
    "hora": null,
    "medio_pago": "",
    "subtotal_sin_descuentos": 0,
    "descuento_ticket": {
      "tipo": "",
      "monto": 0
    },
    "total_ticket": 0,
    "items": [
      {
        "item_nro": 0,
        "producto": "",
        "cantidad": 0,
        "precio_unitario": 0,
        "importe_bruto": 0,
        "descuento_item_tipo": "",
        "descuento_item_monto": 0,
        "importe_neto": 0
      }
    ]
  })

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      alert("No se seleccionó ningún archivo");
      event.target.value = "";
      return;
    } else {
      if (file.type !== "image/jpeg" && file.type !== "application/pdf") {
        alert("El archivo debe ser un PDF o una imagen JPEG");
        event.target.value = "";
        return;
      }
    }
  };


  return (
    <section className="cargaArchivo">
      <div>
        <input type="file" accept="image/jpeg, .pdf" onChange={(e) => handleFileUpload(e)} />
      </div>
      <div>
        <BtnEnviarArchivo />
      </div>
    </section>
  );
}

export default CargaArchivo;