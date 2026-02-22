import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const generateCarReport = (cars) => {
    const doc = new jsPDF();

    // Company Logo/Brand
    doc.setFontSize(22);
    doc.setTextColor(40, 167, 69); // Green color
    doc.text('AutoCare Rental', 14, 20);

    // Report Title
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text('Vehicle Inventory Report', 14, 30);

    // Date
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 38);

    // Table Columns
    const tableColumn = ["Brand", "Model", "Year", "License Plate", "Category", "Status", "Price/Day (LKR)"];

    // Table Rows
    const tableRows = [];

    cars.forEach(car => {
        const carData = [
            car.brand,
            car.model,
            car.year,
            car.licensePlate,
            car.category,
            car.status,
            car.pricePerDay.toLocaleString()
        ];
        tableRows.push(carData);
    });

    // Generate Table
    autoTable(doc, {
        head: [tableColumn],
        body: tableRows,
        startY: 45,
        theme: 'grid',
        headStyles: {
            fillColor: [40, 167, 69], // Green header
            textColor: [255, 255, 255],
            fontSize: 10,
            fontStyle: 'bold',
            halign: 'center'
        },
        bodyStyles: {
            fontSize: 9,
            textColor: [50, 50, 50]
        },
        alternateRowStyles: {
            fillColor: [245, 245, 245]
        },
        styles: {
            cellPadding: 3,
            valign: 'middle'
        },
        columnStyles: {
            6: { halign: 'right' } // Align Price column to right
        },
        didDrawPage: (data) => {
            // Footer
            const pageCount = doc.internal.getNumberOfPages();
            doc.setFontSize(8);
            doc.setTextColor(150);
            doc.text(
                `Page ${pageCount}`,
                doc.internal.pageSize.width / 2,
                doc.internal.pageSize.height - 10,
                { align: 'center' }
            );
        }
    });

    // Save the PDF
    doc.save(`AutoCare_Inventory_Report_${new Date().toISOString().split('T')[0]}.pdf`);
};
