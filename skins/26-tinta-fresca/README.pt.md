[English](README.md) · **Português**

# Tinta Fresca

**Shibuya funk** · corpo clássico

Tinta escorrendo das lentes, flash espetado, raio e setas.

![Tinta Fresca](../../docs/img/skins/26-tinta-fresca.png)

[Girar em 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=26&lang=pt) · [Baixar tudo](26-tinta-fresca.zip) · [Ver todas as skins](../README.pt.md)

> [!WARNING]
> Ninguém imprimiu esta skin ainda. Imprima primeiro uma presilha, o dial e a frente, e experimente as peças nela. Peça para alguém que entenda conferir o desenho antes de usar.

## Tela

![Abertura e menu do tema Tinta Fresca](../../docs/img/skins/telas/26-tinta-fresca.png)

Esta skin tem o próprio tema de tela. [Mexa nele no navegador](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?tema=26&lang=pt). Na câmera, mude `TEMA` para `26` em [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h): por enquanto saem as cores, na abertura e no rodapé do teste 12.

## Filamentos

| Cor | Até |
|---|---|
| laranja | 160 g |
| lima | 150 g |
| ciano | 130 g |
| preto | 100 g |
| rosa | 20 g |
| branco | 20 g |

O peso é com 100% de preenchimento. Com menos, gasta menos. Pode trocar qualquer cor: cada arquivo é de uma cor só.

## Mesas de impressão

| Arquivo | Cor | Peças |
|---|---|---|
| [mesa1-laranja.3mf](mesa1-laranja.3mf) | laranja | Frente da câmera |
| [mesa2-laranja.3mf](mesa2-laranja.3mf) | laranja | Tampa do módulo da impressora, Enfeite 7, Presilha × 4 |
| [mesa3-preto.3mf](mesa3-preto.3mf) | preto | Moldura da impressora, Aro das lentes, Tampa do flash, Enfeite 4, Moldura do botão de foto, Moldura do cartão SD, Moldura do flash, Moldura do encaixe, Moldura do USB-C |
| [mesa4-branco.3mf](mesa4-branco.3mf) | branco | Enfeite 5, Painel das lentes |
| [mesa5-ciano.3mf](mesa5-ciano.3mf) | ciano | Módulo da impressora, Anel da lente do meio, Enfeite 1 |
| [mesa6-lima.3mf](mesa6-lima.3mf) | lima | Traseira da câmera |
| [mesa7-lima.3mf](mesa7-lima.3mf) | lima | Módulo de flash, Enfeite 2 |
| [mesa8-rosa.3mf](mesa8-rosa.3mf) | rosa | Trava da impressora, Enfeite 6, Dial do encoder, Enfeite 3, Enfeite 8, Botão de foto |
| [mesa9-branco.3mf](mesa9-branco.3mf) | branco | Pé do conector |
| [mesa10-branco.3mf](mesa10-branco.3mf) | branco | Janela do flash |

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
