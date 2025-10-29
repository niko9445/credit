import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import '../Roboto-Regular'; // Подключите ваш шрифт

class PdfExportService {
  static exportPaymentSchedule(payments, fileName = 'График платежей.pdf') {
    try {
      // 1. Инициализация документа
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
        hotfixes: ["px_scaling"]
      });

      // 2. Установка шрифта
      doc.setFont('Roboto-Regular');

      // 3. Настройки страницы
      const pageWidth = 210; // A4 portrait width
      const margins = {
        left: 15,
        right: 15,
        top: 20,
        bottom: 20
      };

      // 4. Заголовок
      doc.setFontSize(16);
      doc.setTextColor(40, 40, 40);
      doc.text('График погашения кредита', pageWidth / 2, margins.top, { align: 'center' });

      // 5. Подготовка данных
      const headers = [
        'Месяц',
        'Основной долг',
        'Проценты',
        'Платёж',
        'Досрочное погашение',
        'Остаток долга'
      ];

      const tableData = payments.map(payment => [
        payment.month,
        `${payment.body} ₽`,
        `${payment.interest} ₽`,
        `${payment.total} ₽`,
        `${payment.prepayment} ₽`,
        `${payment.remaining} ₽`
      ]);

      // 6. Настройки колонок
      const columnStyles = {
        0: { cellWidth: 15, halign: 'center' },
        1: { cellWidth: 30, halign: 'right' },
        2: { cellWidth: 25, halign: 'right' },
        3: { cellWidth: 25, halign: 'right' },
        4: { cellWidth: 30, halign: 'right' },
        5: { cellWidth: 30, halign: 'right' }
      };

      // 7. Генерация таблицы
      autoTable(doc, {
        head: [headers],
        body: tableData,
        startY: margins.top + 10,
        margin: margins,
        styles: {
          font: 'Roboto-Regular',
          fontSize: 10,
          cellPadding: 3,
          lineWidth: 0.1,
          lineColor: '#d0d0d0'
        },
        headStyles: {
          fillColor: [108, 99, 255],
          textColor: 255,
          fontStyle: 'bold',
          lineWidth: 0.1
        },
        bodyStyles: {
          textColor: 40,
          lineWidth: 0.1
        },
        alternateRowStyles: {
          fillColor: [245, 245, 245]
        },
        columnStyles,
        pageBreak: 'auto',
        showHead: 'everyPage'
      });

      // 8. Футер с датой
      const exportDate = new Date().toLocaleDateString('ru-RU');
      doc.setFontSize(10);
      doc.setTextColor(100);
      doc.text(`Дата формирования: ${exportDate}`, margins.left, doc.internal.pageSize.height - 10);

      // 9. Сохранение
      doc.save(fileName);

    } catch (error) {
      console.error('PDF Export Error:', error);
      throw new Error('Не удалось создать PDF документ');
    }
  }
}

export default PdfExportService;