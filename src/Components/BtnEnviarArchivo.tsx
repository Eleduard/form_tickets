export const BtnEnviarArchivo = () => {
  const handleClick = async() => {
    const formData = new FormData();
    const fileInput = document.querySelector<HTMLInputElement>('input[type="file"]');
    if (fileInput && fileInput.files && fileInput.files.length > 0) {
      formData.append("file", fileInput.files[0]);
    }

    try {
        const response = await fetch("http://localhost:8000/ocr", {
        method: "POST",
        body: formData
        });
        if(!response.ok) {
            throw new Error("Error del servidor: " + response.status);
        }
        const data = await response.json();
        console.log("Respuesta del servidor:", data);
    } catch(error) {
        console.error("Error al procesar el archivo:", error);
    }
  };

  return (
    <button onClick={handleClick}>
      Enviar Archivo
    </button>
  );
}