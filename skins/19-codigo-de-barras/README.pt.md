[English](README.md) · **Português**

# Código de Barras

**Cyberpunk** · corpo clássico

Preto e amarelo, com faixas de aviso, trilhas de circuito e um código de barras.

![Código de Barras](../../docs/img/skins/19-codigo-de-barras.png)

[Girar em 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=19&lang=pt) · [Baixar tudo](19-codigo-de-barras.zip) · [Ver todas as skins](../README.pt.md)

> [!WARNING]
> Ninguém imprimiu esta skin ainda. Imprima primeiro uma presilha, o dial e a frente, e experimente as peças nela. Peça para alguém que entenda conferir o desenho antes de usar.

## Tela

![Abertura e menu do tema Código de Barras](../../docs/img/skins/telas/19-codigo-de-barras.png)

Esta skin tem o próprio tema de tela. [Mexa nele no navegador](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?tema=19&lang=pt). Na câmera, mude `TEMA` para `19` em [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h): por enquanto saem as cores, na abertura e no rodapé do teste 12.

## Filamentos

| Cor | Até |
|---|---|
| preto | 410 g |
| amarelo | 100 g |
| rosa | 10 g |
| ciano | 10 g |
| branco | 10 g |

O peso é com 100% de preenchimento. Com menos, gasta menos. Pode trocar qualquer cor: cada arquivo é de uma cor só.

## Mesas de impressão

| Arquivo | Cor | Peças |
|---|---|---|
| [mesa1-preto.3mf](mesa1-preto.3mf) | preto | Frente da câmera, Módulo da impressora |
| [mesa2-preto.3mf](mesa2-preto.3mf) | preto | Módulo de flash, Presilha × 4 |
| [mesa3-amarelo.3mf](mesa3-amarelo.3mf) | amarelo | Moldura da impressora, Aro das lentes, Enfeite 5, Tampa do flash, Dial do encoder, Enfeite 1 |
| [mesa4-preto.3mf](mesa4-preto.3mf) | preto | Painel das lentes |
| [mesa5-rosa.3mf](mesa5-rosa.3mf) | rosa | Trava da impressora, Anel da lente do meio, Botão de foto, Enfeite 3, Enfeite 4 |
| [mesa6-preto.3mf](mesa6-preto.3mf) | preto | Traseira da câmera, Tampa do módulo da impressora |
| [mesa7-ciano.3mf](mesa7-ciano.3mf) | ciano | Moldura do botão de foto, Enfeite 6, Moldura do cartão SD, Moldura do flash, Moldura do encaixe, Moldura do USB-C, Enfeite 2 |
| [mesa8-branco.3mf](mesa8-branco.3mf) | branco | Pé do conector |
| [mesa9-branco.3mf](mesa9-branco.3mf) | branco | Janela do flash |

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
