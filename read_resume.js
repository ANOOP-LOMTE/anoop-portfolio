import fs from 'fs';
import pdfParse from 'pdf-parse/lib/pdf-parse.js';

const buffer = fs.readFileSync("C:/Users/ADMIN/Downloads/Anoop's Resume.pdf");
pdfParse(buffer).then(data => {
  console.log(data.text);
}).catch(err => {
  console.error(err);
});
