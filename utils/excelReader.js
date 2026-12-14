import XLSX from 'xlsx';
import path from 'path';
export function readLoginDataFromExcel() {

    const filePath = path.join(process.cwd(), 'TestData', 'login_test_data.xlsx')
    const workbook = XLSX.readFile(filePath);
    const worksheet = workbook.Sheets['LoginData'];
    return XLSX.utils.sheet_to_json(worksheet);

    
}