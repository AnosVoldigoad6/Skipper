
export const fileBase64 = (file) => {

    new Promise((resovle, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resovle(reader.result);
        reader.onerror = error => reject(error);
    })

}