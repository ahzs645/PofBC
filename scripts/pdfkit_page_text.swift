// Text of PDF pages as macOS PDFKit reads it: a second reader, independent of MuPDF, for
// scripts/import_compiled_corrections_2026_12_27.py --second-reader.
//   swiftc -O scripts/pdfkit_page_text.swift -o /tmp/pdfkit_page_text
//   /tmp/pdfkit_page_text report.pdf 41 53      (one form feed after each page)
import PDFKit

let arguments = CommandLine.arguments
guard arguments.count == 4, let first = Int(arguments[2]), let last = Int(arguments[3]), first >= 1, first <= last,
      let document = PDFDocument(url: URL(fileURLWithPath: arguments[1])), last <= document.pageCount else {
  FileHandle.standardError.write("usage: pdfkit_page_text file.pdf first last\n".data(using: .utf8)!)
  exit(2)
}
for page in first...last { print(document.page(at: page - 1)?.string ?? "", terminator: "\u{0C}") }
