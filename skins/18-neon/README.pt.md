[English](README.md) · **Português**

# Neon

**Vaporwave** · corpo clássico

Chão quadriculado, colunas, palmeira e o sol listrado no flash.

![Neon](../../docs/img/skins/18-neon.png)

[Girar em 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=18&lang=pt) · [Baixar tudo](18-neon.zip) · [Ver todas as skins](../README.pt.md)

> [!WARNING]
> Ninguém imprimiu esta skin ainda. Imprima primeiro uma presilha, o dial e a frente, e experimente as peças nela. Peça para alguém que entenda conferir o desenho antes de usar.

## Tela

![Abertura e menu do tema Neon](../../docs/img/skins/telas/18-neon.png)

Esta skin tem o próprio tema de tela. [Mexa nele no navegador](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?tema=18&lang=pt). Na câmera, mude `TEMA` para `18` em [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h): por enquanto saem as cores, na abertura e no rodapé do teste 12.

## Filamentos

| Cor | Até |
|---|---|
| turquesa | 170 g |
| lilas | 130 g |
| rosa claro | 90 g |
| roxo | 70 g |
| laranja claro | 30 g |
| rosa | 30 g |
| azul escuro | 20 g |
| branco | 10 g |
| amarelo | 10 g |

O peso é com 100% de preenchimento. Com menos, gasta menos. Pode trocar qualquer cor: cada arquivo é de uma cor só.

## Mesas de impressão

| Arquivo | Cor | Peças |
|---|---|---|
| [mesa1-rosa-claro.3mf](mesa1-rosa-claro.3mf) | rosa claro | Frente da câmera, Enfeite 5, Presilha × 4 |
| [mesa2-roxo.3mf](mesa2-roxo.3mf) | roxo | Moldura da impressora, Aro das lentes |
| [mesa3-azul-escuro.3mf](mesa3-azul-escuro.3mf) | azul escuro | Enfeite 3, Enfeite 1, Painel das lentes |
| [mesa4-amarelo.3mf](mesa4-amarelo.3mf) | amarelo | Enfeite 4, Anel da lente do meio |
| [mesa5-turquesa.3mf](mesa5-turquesa.3mf) | turquesa | Traseira da câmera, Tampa do módulo da impressora, Botão de foto |
| [mesa6-rosa.3mf](mesa6-rosa.3mf) | rosa | Trava da impressora, Tampa do flash, Dial do encoder |
| [mesa7-branco.3mf](mesa7-branco.3mf) | branco | Enfeite 2, Moldura do botão de foto, Moldura do cartão SD, Moldura do flash, Moldura do encaixe, Moldura do USB-C |
| [mesa8-lilas.3mf](mesa8-lilas.3mf) | lilas | Módulo da impressora |
| [mesa9-branco.3mf](mesa9-branco.3mf) | branco | Pé do conector |
| [mesa10-laranja-claro.3mf](mesa10-laranja-claro.3mf) | laranja claro | Módulo de flash |
| [mesa11-branco.3mf](mesa11-branco.3mf) | branco | Janela do flash |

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
