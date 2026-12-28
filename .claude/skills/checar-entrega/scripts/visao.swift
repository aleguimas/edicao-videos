// Checar entrega · visão: rosto e texto em cada quadro (Apple Vision) + folha de quadros.
// Uso: swift visao.swift <pasta com NNNNN.jpg> <segundos entre quadros> <saida.json> <folha.jpg> [9:16|16:9]
// Coordenadas no JSON: fração do quadro, origem no CANTO DE CIMA à esquerda (x, y, w, h).
import AppKit
import Foundation
import Vision

let a = CommandLine.arguments
let pasta = a[1], passo = Double(a[2])!, saida = a[3], folha = a[4]
let vertical = a.count > 5 ? a[5] == "9:16" : true
let arquivos = (try FileManager.default.contentsOfDirectory(atPath: pasta)).filter { $0.hasSuffix(".jpg") }.sorted()

func caixa(_ b: CGRect) -> [String: Double] {
  ["x": Double(b.minX), "y": Double(1 - b.maxY), "w": Double(b.width), "h": Double(b.height)]
}

var quadros: [[String: Any]] = []
var imagens: [CGImage] = []
var marcas: [([CGRect], [CGRect])] = []
for (i, arq) in arquivos.enumerated() {
  guard let img = NSImage(contentsOfFile: "\(pasta)/\(arq)"),
        let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else { continue }
  let rostos = VNDetectFaceRectanglesRequest()
  let textos = VNRecognizeTextRequest()
  textos.recognitionLevel = .accurate
  textos.recognitionLanguages = ["pt-BR", "en-US"]
  textos.usesLanguageCorrection = false
  textos.minimumTextHeight = 0.008
  try? VNImageRequestHandler(cgImage: cg).perform([rostos, textos])
  let fs = (rostos.results ?? []).filter { $0.confidence > 0.6 }.map { $0.boundingBox }
  let ts = (textos.results ?? []).compactMap { o -> (String, Float, CGRect)? in
    guard let c = o.topCandidates(1).first else { return nil }
    return (c.string, c.confidence, o.boundingBox)
  }
  quadros.append([
    "t": Double(i) * passo,
    "rostos": fs.map(caixa),
    "textos": ts.map { ["texto": $0.0, "confianca": Double($0.1)].merging(caixa($0.2)) { x, _ in x } },
  ])
  imagens.append(cg)
  marcas.append((fs, ts.map { $0.2 }))
}

let json = try JSONSerialization.data(withJSONObject: ["passo": passo, "quadros": quadros], options: [.prettyPrinted])
try json.write(to: URL(fileURLWithPath: saida))

// folha: até 40 quadros espalhados pelo vídeo, com o tempo, as caixas e as áreas da interface
let maxF = 40
let escolha = imagens.count <= maxF ? Array(0..<imagens.count) : (0..<maxF).map { $0 * (imagens.count - 1) / (maxF - 1) }
guard let primeira = imagens.first else { exit(0) }
let lw = vertical ? 180 : 320
let lh = Int(Double(lw) * Double(primeira.height) / Double(primeira.width))
let cols = vertical ? 8 : 5
let rotulo = 22
let linhas = (escolha.count + cols - 1) / cols
let W = cols * lw, H = linhas * (lh + rotulo)
let ctx = CGContext(data: nil, width: W, height: H, bitsPerComponent: 8, bytesPerRow: 0,
                    space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
ctx.setFillColor(CGColor(red: 0.08, green: 0.09, blue: 0.13, alpha: 1))
ctx.fill(CGRect(x: 0, y: 0, width: W, height: H))
NSGraphicsContext.current = NSGraphicsContext(cgContext: ctx, flipped: false)
for (k, idx) in escolha.enumerated() {
  let c = k % cols, l = k / cols
  let x0 = c * lw, y0 = H - (l + 1) * (lh + rotulo)
  let r = CGRect(x: x0, y: y0, width: lw, height: lh)
  ctx.draw(imagens[idx], in: r)
  if vertical { // áreas que a interface do Instagram/TikTok cobre em 1080x1920: 130 topo, 380 base, 140 direita de 960 a 1540
    ctx.setFillColor(CGColor(red: 1, green: 0.2, blue: 0.2, alpha: 0.30))
    ctx.fill(CGRect(x: x0, y: y0 + lh - lh * 130 / 1920, width: lw, height: lh * 130 / 1920))
    ctx.fill(CGRect(x: x0, y: y0, width: lw, height: lh * 380 / 1920))
    ctx.fill(CGRect(x: x0 + lw - lw * 140 / 1080, y: y0 + lh * 380 / 1920, width: lw * 140 / 1080, height: lh * 580 / 1920))
  }
  let (fs, ts) = marcas[idx]
  ctx.setLineWidth(1.5)
  ctx.setStrokeColor(CGColor(red: 1, green: 0.85, blue: 0.1, alpha: 0.9))
  for b in ts { ctx.stroke(CGRect(x: Double(x0) + b.minX * Double(lw), y: Double(y0) + b.minY * Double(lh), width: b.width * Double(lw), height: b.height * Double(lh))) }
  ctx.setLineWidth(2.5)
  ctx.setStrokeColor(CGColor(red: 0.2, green: 1, blue: 0.4, alpha: 1))
  for b in fs { ctx.stroke(CGRect(x: Double(x0) + b.minX * Double(lw), y: Double(y0) + b.minY * Double(lh), width: b.width * Double(lw), height: b.height * Double(lh))) }
  let t = Double(idx) * passo
  let txt = String(format: "%d:%05.2f", Int(t) / 60, t.truncatingRemainder(dividingBy: 60))
  (txt as NSString).draw(at: NSPoint(x: x0 + 6, y: y0 + lh + 4), withAttributes: [
    .font: NSFont.monospacedSystemFont(ofSize: 13, weight: .medium), .foregroundColor: NSColor.white,
  ])
}
let rep = NSBitmapImageRep(cgImage: ctx.makeImage()!)
try rep.representation(using: .jpeg, properties: [.compressionFactor: 0.8])!.write(to: URL(fileURLWithPath: folha))
print("visao: \(quadros.count) quadros, folha \(W)x\(H)")
