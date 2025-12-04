import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export interface PDFOptions {
  topMargin?: number;
  orientation?: 'portrait' | 'landscape';
  stampText?: string;
}

export const pdfService = {
  async generatePDF(
    htmlContent: string,
    filename: string,
    options: PDFOptions = {}
  ): Promise<void> {
    const {
      topMargin = 40,
      orientation = 'portrait',
      stampText,
    } = options;

    const container = document.createElement('div');
    container.style.position = 'absolute';
    container.style.left = '-9999px';
    container.style.width = '210mm';
    container.style.padding = '20mm';
    container.style.paddingTop = `${topMargin}mm`;
    container.style.backgroundColor = 'white';
    container.style.fontFamily = 'Arial, sans-serif';
    container.style.fontSize = '12pt';
    container.style.lineHeight = '1.6';
    container.innerHTML = htmlContent;
    document.body.appendChild(container);

    try {
      const canvas = await html2canvas(container, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation,
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pdfWidth;
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      if (stampText) {
        pdf.setFontSize(10);
        pdf.setTextColor(150, 150, 150);
        pdf.text(stampText, pdfWidth / 2, 15, { align: 'center' });
      }

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
      }

      pdf.save(filename);
    } catch (error) {
      console.error('PDF generation error:', error);
      throw new Error('Failed to generate PDF');
    } finally {
      document.body.removeChild(container);
    }
  },

  async printDocument(htmlContent: string, options: PDFOptions = {}): Promise<void> {
    const { topMargin = 40, stampText } = options;

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      throw new Error('Failed to open print window. Please allow popups.');
    }

    const stampHtml = stampText
      ? `<div style="text-align: center; color: #999; font-size: 10pt; margin-bottom: 10mm;">${stampText}</div>`
      : '';

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Print Document</title>
          <style>
            @page {
              size: A4;
              margin: ${topMargin}mm 20mm 20mm 20mm;
            }
            body {
              font-family: Arial, sans-serif;
              font-size: 12pt;
              line-height: 1.6;
              color: #000;
            }
            @media print {
              body {
                margin: 0;
                padding: 0;
              }
            }
          </style>
        </head>
        <body>
          ${stampHtml}
          ${htmlContent}
        </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();

    setTimeout(() => {
      printWindow.print();
    }, 500);
  },
};
