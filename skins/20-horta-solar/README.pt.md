[English](README.md) · **Português**

# Horta Solar

**Solarpunk** · corpo clássico

Barro e folhas na frente, e um painel solar de enfeite nas costas.

![Horta Solar](../../docs/img/skins/20-horta-solar.png)

[Girar em 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=20&lang=pt) · [Baixar tudo](20-horta-solar.zip) · [Ver todas as skins](../README.pt.md)

> [!WARNING]
> Ninguém imprimiu esta skin ainda. Imprima primeiro uma presilha, o dial e a frente, e experimente as peças nela. Peça para alguém que entenda conferir o desenho antes de usar.

## Tela

![Abertura e menu do tema Horta Solar](../../docs/img/skins/telas/20-horta-solar.png)

Esta skin tem o próprio tema de tela. [Mexa nele no navegador](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?tema=20&lang=pt). Na câmera, mude `TEMA` para `20` em [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h): por enquanto saem as cores, na abertura e no rodapé do teste 12.

## Filamentos

| Cor | Até |
|---|---|
| terracota | 300 g |
| creme | 140 g |
| verde | 60 g |
| amarelo | 20 g |
| azul escuro | 20 g |
| cobre | 10 g |
| branco | 10 g |
| verde vivo | 10 g |

O peso é com 100% de preenchimento. Com menos, gasta menos. Pode trocar qualquer cor: cada arquivo é de uma cor só.

## Mesas de impressão

| Arquivo | Cor | Peças |
|---|---|---|
| [mesa1-creme.3mf](mesa1-creme.3mf) | creme | Frente da câmera, Moldura da impressora, Painel das lentes, Enfeite 3, Presilha × 2 |
| [mesa2-creme.3mf](mesa2-creme.3mf) | creme | Presilha × 2 |
| [mesa3-verde.3mf](mesa3-verde.3mf) | verde | Aro das lentes, Módulo de flash, Enfeite 1 |
| [mesa4-amarelo.3mf](mesa4-amarelo.3mf) | amarelo | Trava da impressora, Dial do encoder, Anel da lente do meio, Enfeite 5, Botão de foto |
| [mesa5-terracota.3mf](mesa5-terracota.3mf) | terracota | Traseira da câmera, Módulo da impressora |
| [mesa6-terracota.3mf](mesa6-terracota.3mf) | terracota | Tampa do módulo da impressora, Tampa do flash |
| [mesa7-cobre.3mf](mesa7-cobre.3mf) | cobre | Moldura do botão de foto, Moldura do cartão SD, Moldura do flash, Moldura do encaixe, Moldura do USB-C |
| [mesa8-branco.3mf](mesa8-branco.3mf) | branco | Pé do conector |
| [mesa9-azul-escuro.3mf](mesa9-azul-escuro.3mf) | azul escuro | Enfeite 4 |
| [mesa10-branco.3mf](mesa10-branco.3mf) | branco | Janela do flash |
| [mesa11-verde-vivo.3mf](mesa11-verde-vivo.3mf) | verde vivo | Enfeite 2 |

Feitas para a Ender 3 comum (220 × 220 mm), sem suporte. A maior peça tem 208 mm. Use 100% de preenchimento nas costas da câmera e na tampa da impressora: os ganchos precisam ser maciços.

Sem o flash ou sem a impressora, apague as peças deles no fatiador antes de imprimir.

## Ferragens

- 10 parafusos M3 × 8 mm, cabeça panela
- 2 parafusos M3 × 30 mm, cabeça chata, para fechar a câmera
- 3 parafusos M3 × 16 mm, cabeça chata: 2 na impressora e 1 no flash
- 8 ímãs de 10 × 3 mm
- 1 porca de tripé de 1/4"
- Tela de **2,8" ILI9341 SPI, 240 × 320**, com leitor de cartão (vende como MSP2806 ou MSP2807). A de 1,8" não encaixa nesta skin

O resto da eletrônica é igual para todas: veja as [peças e ligações](../../docs/projeto.md).

## Montagem

1. Cole as molduras do cartão, do botão, do USB-C e dos encaixes, e o anel da lente do meio, antes de pôr a eletrônica.
2. Cole cada enfeite no rebaixo que tem o formato dele. Alguns saem da mesa em vários pedacinhos.
3. Cole a janela branca na frente do flash.
4. Teste o lado de cada ímã antes de colar: os pares precisam se puxar.
5. Prenda a tela e o encoder com as quatro presilhas.
6. Siga o [passo a passo em 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/camera.html?lang=pt) para a placa, os fios e a ordem de fechar.
7. No código, mude `TELA_GRANDE` para `1` em [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h).

## Cartão de memória

Ele desce reto pela fenda do teto. Se o flash estiver na frente, tire o flash primeiro.
