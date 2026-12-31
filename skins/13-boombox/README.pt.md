[English](README.md) · **Português**

# Boombox

**Shibuya funk** · formato próprio

Caixa de som com alça. As lentes são os alto-falantes e o flash prende na frente, por ímã.

![Boombox](../../docs/img/skins/13-boombox.png)

[Girar em 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=13&lang=pt) · [Baixar tudo](13-boombox.zip) · [Ver todas as skins](../README.pt.md)

> [!WARNING]
> Ninguém imprimiu esta skin ainda. Imprima primeiro uma presilha, o dial e a frente, e experimente as peças nela. Peça para alguém que entenda conferir o desenho antes de usar.

## Tela

![Abertura e menu do tema Boombox](../../docs/img/skins/telas/13-boombox.png)

Esta skin tem o próprio tema de tela. [Mexa nele no navegador](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?tema=13&lang=pt). Na câmera, mude `TEMA` para `13` em [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h): por enquanto saem as cores, na abertura e no rodapé do teste 12.

## Filamentos

| Cor | Até |
|---|---|
| preto | 430 g |
| laranja | 150 g |
| lima | 50 g |
| rosa | 20 g |
| branco | 10 g |

O peso é com 100% de preenchimento. Com menos, gasta menos. Pode trocar qualquer cor: cada arquivo é de uma cor só.

## Mesas de impressão

| Arquivo | Cor | Peças |
|---|---|---|
| [mesa1-laranja.3mf](mesa1-laranja.3mf) | laranja | Frente da câmera, Enfeite 2 |
| [mesa2-preto.3mf](mesa2-preto.3mf) | preto | Costas da câmera, Tampa do flash, Aro 1 das lentes, Aro 5 das lentes, Enfeite 1, Presilha × 4 |
| [mesa3-preto.3mf](mesa3-preto.3mf) | preto | Costas da impressora, Frente da impressora |
| [mesa4-lima.3mf](mesa4-lima.3mf) | lima | Moldura da impressora, Corpo do flash, Aro 4 das lentes, Aro 2 das lentes |
| [mesa5-rosa.3mf](mesa5-rosa.3mf) | rosa | Aro 3 das lentes, Dial do encoder, Botão de foto |
| [mesa6-branco.3mf](mesa6-branco.3mf) | branco | Janela do flash |

Feitas para a Ender 3 comum (220 × 220 mm), sem suporte. A maior peça tem 208 mm.

## Ferragens

- 9 parafusos M3 × 8 mm, cabeça panela
- 4 parafusos M3 × 30 mm, cabeça chata, para fechar a câmera e os módulos
- 8 ímãs de 10 × 3 mm
- Tela de **2,8" ILI9341 SPI, 240 × 320**, com leitor de cartão (vende como MSP2806 ou MSP2807). A de 1,8" não encaixa nesta skin

O resto da eletrônica é igual para todas: veja as [peças e ligações](../../docs/projeto.md).

## Montagem

1. Cole os aros das lentes nos furos da frente antes de pôr as câmeras: o vapor da cola embaça as lentes.
2. Cole cada enfeite no rebaixo que tem o formato dele. Alguns saem da mesa em vários pedacinhos.
3. Cole a janela branca na frente do flash.
4. Teste o lado de cada ímã antes de colar: os pares precisam se puxar.
5. Prenda a tela e o encoder com as quatro presilhas.
6. Siga o [passo a passo](../../docs/montagem.md) para a placa e os fios. As fotos e a ordem de fechar são do corpo clássico, então use o [modelo 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=13&lang=pt) para ver onde cada peça vai.
7. No código, mude `TELA_GRANDE` para `1` em [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h).

## Cartão de memória

Encoste o cartão na canaleta de trás, com os contatos virados para você, e empurre para baixo com o polegar. Se travar, vire o cartão, sem forçar. Para tirar, puxe para cima. Serve um cartão SD ou um microSD com adaptador.
