[English](README.md) · **Português**

# Painel 05

**Sci-fi** · corpo clássico

Cantos retos de nave, linhas de painel e um 05 grande nas costas.

![Painel 05](../../docs/img/skins/17-painel-05.png)

[Girar em 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=17&lang=pt) · [Baixar tudo](17-painel-05.zip) · [Ver todas as skins](../README.pt.md)

> [!WARNING]
> Ninguém imprimiu esta skin ainda. Imprima primeiro uma presilha, o dial e a frente, e experimente as peças nela. Peça para alguém que entenda conferir o desenho antes de usar.

## Tela

![Abertura e menu do tema Painel 05](../../docs/img/skins/telas/17-painel-05.png)

Esta skin tem o próprio tema de tela. [Mexa nele no navegador](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?tema=17&lang=pt). Na câmera, mude `TEMA` para `17` em [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h): por enquanto saem as cores, na abertura e no rodapé do teste 12.

## Filamentos

| Cor | Até |
|---|---|
| branco | 230 g |
| grafite | 190 g |
| preto | 70 g |
| cinza | 30 g |
| laranja | 20 g |
| ciano | 10 g |

O peso é com 100% de preenchimento. Com menos, gasta menos. Pode trocar qualquer cor: cada arquivo é de uma cor só.

## Mesas de impressão

| Arquivo | Cor | Peças |
|---|---|---|
| [mesa1-branco.3mf](mesa1-branco.3mf) | branco | Frente da câmera |
| [mesa2-branco.3mf](mesa2-branco.3mf) | branco | Módulo da impressora, Enfeite 4, Presilha × 4 |
| [mesa3-preto.3mf](mesa3-preto.3mf) | preto | Moldura da impressora, Aro das lentes |
| [mesa4-grafite.3mf](mesa4-grafite.3mf) | grafite | Painel das lentes |
| [mesa5-ciano.3mf](mesa5-ciano.3mf) | ciano | Anel da lente do meio, Enfeite 3 |
| [mesa6-grafite.3mf](mesa6-grafite.3mf) | grafite | Traseira da câmera |
| [mesa7-grafite.3mf](mesa7-grafite.3mf) | grafite | Tampa do módulo da impressora, Tampa do flash |
| [mesa8-laranja.3mf](mesa8-laranja.3mf) | laranja | Trava da impressora, Enfeite 5, Dial do encoder, Moldura do botão de foto, Botão de foto, Moldura do cartão SD, Enfeite 7, Moldura do flash, Moldura do encaixe, Enfeite 1, Moldura do USB-C, Enfeite 6 |
| [mesa9-branco.3mf](mesa9-branco.3mf) | branco | Pé do conector |
| [mesa10-cinza.3mf](mesa10-cinza.3mf) | cinza | Enfeite 2, Módulo de flash |
| [mesa11-branco.3mf](mesa11-branco.3mf) | branco | Janela do flash |

Feitas para a Ender 3 comum (220 × 220 mm), sem suporte. A maior peça tem 215 mm. Quase não sobra mesa, então não use aba (brim) nela. Use 100% de preenchimento nas costas da câmera e na tampa da impressora: os ganchos precisam ser maciços.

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
