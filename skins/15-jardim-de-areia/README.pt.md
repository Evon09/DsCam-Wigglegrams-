[English](README.md) · **Português**

# Jardim de Areia

**Technozen** · corpo clássico

Areia riscada a ancinho, verde-sálvia e um bambu nas costas.

![Jardim de Areia](../../docs/img/skins/15-jardim-de-areia.png)

[Girar em 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=15&lang=pt) · [Baixar tudo](15-jardim-de-areia.zip) · [Ver todas as skins](../README.pt.md)

> [!WARNING]
> Ninguém imprimiu esta skin ainda. Imprima primeiro uma presilha, o dial e a frente, e experimente as peças nela. Peça para alguém que entenda conferir o desenho antes de usar.

## Tela

![Abertura e menu do tema Jardim de Areia](../../docs/img/skins/telas/15-jardim-de-areia.png)

Esta skin tem o próprio tema de tela. [Mexa nele no navegador](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?tema=15&lang=pt). Na câmera, mude `TEMA` para `15` em [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h): por enquanto saem as cores, na abertura e no rodapé do teste 12.

## Filamentos

| Cor | Até |
|---|---|
| branco | 230 g |
| salvia | 230 g |
| grafite | 40 g |
| cobre | 10 g |

O peso é com 100% de preenchimento. Com menos, gasta menos. Pode trocar qualquer cor: cada arquivo é de uma cor só.

## Mesas de impressão

| Arquivo | Cor | Peças |
|---|---|---|
| [mesa1-branco.3mf](mesa1-branco.3mf) | branco | Frente da câmera, Módulo da impressora, Moldura do cartão SD, Moldura do flash, Moldura do encaixe, Moldura do USB-C, Presilha × 3 |
| [mesa2-branco.3mf](mesa2-branco.3mf) | branco | Painel das lentes, Moldura do botão de foto, Presilha |
| [mesa3-salvia.3mf](mesa3-salvia.3mf) | salvia | Traseira da câmera, Tampa do módulo da impressora |
| [mesa4-salvia.3mf](mesa4-salvia.3mf) | salvia | Aro das lentes, Módulo de flash, Tampa do flash |
| [mesa5-grafite.3mf](mesa5-grafite.3mf) | grafite | Moldura da impressora, Dial do encoder, Anel da lente do meio |
| [mesa6-cobre.3mf](mesa6-cobre.3mf) | cobre | Trava da impressora, Botão de foto, Enfeite 1 |
| [mesa7-branco.3mf](mesa7-branco.3mf) | branco | Pé do conector |
| [mesa8-branco.3mf](mesa8-branco.3mf) | branco | Janela do flash |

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
