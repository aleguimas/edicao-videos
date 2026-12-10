// Rastreia o palestrante em pé numa gravação 16:9 (câmera fixa no fundo da sala) e grava
// o centro dele em coordenadas 1920x1080, para a câmera virtual do Remotion seguir.
// Versão horizontal do rastrear-apresentador.swift da skill corte-guimas: escolhe a pessoa
// em pé mais alta do quadro (a plateia sentada sai pelo filtro de proporção e de altura).
// Quadros sem palestrante ficam de fora; o gerar-camera interpola o buraco.
// Uso: swift scripts/rastrear-palestrante.swift <pasta com NNNNN.jpg> <quadros por segundo> <saida.json> [t0 em s]
import Foundation
import Vision
import AppKit

let pasta = CommandLine.arguments[1]
let amostrasPorSegundo = Double(CommandLine.arguments[2])!
let saida = CommandLine.arguments[3]
let t0 = CommandLine.arguments.count > 4 ? Double(CommandLine.arguments[4])! : 0
let arquivos = (try FileManager.default.contentsOfDirectory(atPath: pasta)).filter { $0.hasSuffix(".jpg") }.sorted()

var pontos: [[String: Double]] = []
for (i, arq) in arquivos.enumerated() {
  guard let img = NSImage(contentsOfFile: "\(pasta)/\(arq)"),
        let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else { continue }
  let req = VNDetectHumanRectanglesRequest()
  req.upperBodyOnly = false
  try? VNImageRequestHandler(cgImage: cg).perform([req])
  let proporcao = { (b: CGRect) -> Double in (Double(b.height) * Double(cg.height)) / (Double(b.width) * Double(cg.width)) }
  let todas = (req.results ?? []).map { $0.boundingBox }
  // em pé: cabeça no terço de cima do quadro e caixa bem mais alta que larga
  var caixas = todas.filter { $0.maxY > 0.68 && $0.height > 0.25 && proporcao($0) >= 1.6 }
  // pernas encobertas pela plateia: aceita o tronco se a cabeça estiver bem alta
  if caixas.isEmpty {
    caixas = todas.filter { $0.maxY > 0.75 && $0.height > 0.15 && proporcao($0) >= 1.0 }
  }
  guard let b = caixas.max(by: { $0.maxY < $1.maxY }) else { continue }
  pontos.append([
    "t": t0 + Double(i) / amostrasPorSegundo,
    "x": Double(b.midX) * 1920,
    // ponto entre a cabeça e o peito (topo + 22% da altura), para o rosto ficar no terço de cima
    "y": Double(1 - b.maxY + b.height * 0.22) * 1080,
    "h": Double(b.height) * 1080,
  ])
}
let dados = try JSONSerialization.data(withJSONObject: pontos, options: [.prettyPrinted])
try dados.write(to: URL(fileURLWithPath: saida))
print("\(pontos.count) de \(arquivos.count) quadros com palestrante -> \(saida)")
