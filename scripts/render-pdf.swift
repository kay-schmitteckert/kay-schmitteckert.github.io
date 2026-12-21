import Foundation
import PDFKit
import AppKit

let input = CommandLine.arguments[1]
let output = CommandLine.arguments[2]
guard let pdf = PDFDocument(url: URL(fileURLWithPath: input)) else { fatalError("Cannot read PDF") }
try FileManager.default.createDirectory(atPath: output, withIntermediateDirectories: true)
for index in 0..<pdf.pageCount {
    guard let page = pdf.page(at: index) else { continue }
    let bounds = page.bounds(for: .mediaBox)
    let image = page.thumbnail(of: NSSize(width: bounds.width * 2, height: bounds.height * 2), for: .mediaBox)
    guard let tiff = image.tiffRepresentation, let bitmap = NSBitmapImageRep(data: tiff), let data = bitmap.representation(using: .png, properties: [:]) else { fatalError("Cannot render page") }
    try data.write(to: URL(fileURLWithPath: "\(output)/page-\(index + 1).png"))
}
