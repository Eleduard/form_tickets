import { useState } from 'react'
import './App.css'

function App() {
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
    if(!file) {
      alert("No se seleccionó ningún archivo");
      return;
    } else {
      if(file.type !== "image/jpeg" && file.type !== "application/pdf") {
        alert("El archivo debe ser un PDF o una imagen JPEG");
        return;
      }
    }
  };

  return (
    <>
      <section className="encabezado">
        <h3>Recibo de compra</h3>
      </section>
      <section className="cargaArchivo">
        <input type="file" accept=".json" onChange={(e) => handleFileUpload(e)} />
      </section>
    </>
  )
}

export default App
