import RNFS from 'react-native-fs';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

export async function createPdfFromJpg(jpgPath: string, outputPath: string): Promise<string> {
  const base64 = await RNFS.readFile(jpgPath, 'base64');
  const jpgBytes = Buffer.from(base64, 'base64');
  const pdfDoc = await PDFDocument.create();
  const jpgImage = await pdfDoc.embedJpg(jpgBytes);
  const page = pdfDoc.addPage([jpgImage.width, jpgImage.height]);
  page.drawImage(jpgImage, { x: 0, y: 0, width: jpgImage.width, height: jpgImage.height });
  const pdfBytes = await pdfDoc.save();
  await RNFS.writeFile(outputPath, Buffer.from(pdfBytes).toString('base64'), 'base64');
  return outputPath;
}


