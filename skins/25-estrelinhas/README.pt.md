[English](README.md) · **Português**

# Estrelinhas

**Y2K** · corpo clássico

Prata e azul-claro, com estrelas de quatro pontas e um planeta nas costas.

![Estrelinhas](../../docs/img/skins/25-estrelinhas.png)

[Girar em 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=25&lang=pt) · [Baixar tudo](25-estrelinhas.zip) · [Ver todas as skins](../README.pt.md)

> [!WARNING]
> Ninguém imprimiu esta skin ainda. Imprima primeiro uma presilha, o dial e a frente, e experimente as peças nela. Peça para alguém que entenda conferir o desenho antes de usar.

## Tela

![Abertura e menu do tema Estrelinhas](../../docs/img/skins/telas/25-estrelinhas.png)

Esta skin tem o próprio tema de tela. [Mexa nele no navegador](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?tema=25&lang=pt). Na câmera, mude `TEMA` para `25` em [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h): por enquanto saem as cores, na abertura e no rodapé do teste 12.

## Filamentos

| Cor | Até |
|---|---|
| azul claro | 270 g |
| prata | 230 g |
| branco | 20 g |
| lima | 10 g |
| rosa | 10 g |

O peso é com 100% de preenchimento. Com menos, gasta menos. Pode trocar qualquer cor: cada arquivo é de uma cor só.

## Mesas de impressão

| Arquivo | Cor | Peças |
|---|---|---|
| [mesa1-prata.3mf](mesa1-prata.3mf) | prata | Frente da câmera, Módulo da impressora |
| [mesa2-prata.3mf](mesa2-prata.3mf) | prata | Tampa do flash, Dial do encoder, Presilha × 4 |
| [mesa3-azul-claro.3mf](mesa3-azul-claro.3mf) | azul claro | Traseira da câmera, Tampa do módulo da impressora |
| [mesa4-azul-claro.3mf](mesa4-azul-claro.3mf) | azul claro | Moldura da impressora, Aro das lentes, Módulo de flash, Enfeite 3 |
| [mesa5-branco.3mf](mesa5-branco.3mf) | branco | Painel das lentes |
| [mesa6-rosa.3mf](mesa6-rosa.3mf) | rosa | Enfeite 4, Anel da lente do meio, Enfeite 1, Moldura do botão de foto, Botão de foto, Moldura do cartão SD, Moldura do flash, Moldura do encaixe, Moldura do USB-C |
| [mesa7-lima.3mf](mesa7-lima.3mf) | lima | Trava da impressora, Enfeite 5, Enfeite 2 |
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
