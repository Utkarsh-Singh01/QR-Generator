const qrText = document.getElementById('qrText');

const generateBtn = document.getElementById('generateBtn');

const qrImage = document.getElementById('qrImage');

const downloadBtn = document.getElementById('downloadBtn');

generateBtn.addEventListener('click', () => {
    const text = qrText.value.trim();

    if (text ==='') {
        alert('Please enter some text or UPI')
        return;
    }

   const apiURL = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(text)}`;

   qrImage.src = apiURL;
   qrImage.style.display = 'block';

   downloadBtn.style.display = 'inline-block'

})

   downloadBtn.addEventListener('click' , () =>{
    const link = document.createElement('a');
    link.href = qrImage.src;
    link.download = 'qr-code.png'
    link.click()

   })

