[English](README.md) · **Português**

# Bolha

**Frutiger Aero** · formato próprio

Uma bolha de vidro no céu, pousada numa colina de grama. O flash é uma bolhinha que se soltou.

![Bolha](../../docs/img/skins/03-bolha.png)

[Girar em 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=03&lang=pt) · [Baixar tudo](03-bolha.zip) · [Ver todas as skins](../README.pt.md)

> [!WARNING]
> Ninguém imprimiu esta skin ainda. Imprima primeiro uma presilha, o dial e a frente, e experimente as peças nela. Peça para alguém que entenda conferir o desenho antes de usar.

## Tela

![Abertura e menu do tema Bolha](../../docs/img/skins/telas/03-bolha.png)

Esta skin tem o próprio tema de tela. [Mexa nele no navegador](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?tema=03&lang=pt). Na câmera, mude `TEMA` para `3` em [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h): por enquanto saem as cores, na abertura e no rodapé do teste 12.

## Filamentos

| Cor | Até |
|---|---|
| branco | 350 g |
| azul claro | 110 g |
| verde vivo | 80 g |
| azul | 60 g |

O peso é com 100% de preenchimento. Com menos, gasta menos. Pode trocar qualquer cor: cada arquivo é de uma cor só.

## Mesas de impressão

| Arquivo | Cor | Peças |
|---|---|---|
| [mesa1-azul-claro.3mf](mesa1-azul-claro.3mf) | azul claro | Frente da câmera |
| [mesa2-branco.3mf](mesa2-branco.3mf) | branco | Costas da câmera, Moldura da impressora, Aro 1 das lentes, Presilha |
| [mesa3-branco.3mf](mesa3-branco.3mf) | branco | Costas da impressora |
| [mesa4-branco.3mf](mesa4-branco.3mf) | branco | Frente do flash, Aro 4 das lentes, Aro 5 das lentes, Aro 2 das lentes, Dial do encoder, Enfeite 3, Enfeite 1, Janela do flash, Presilha × 3 |
| [mesa5-verde-vivo.3mf](mesa5-verde-vivo.3mf) | verde vivo | Frente da impressora |
| [mesa6-verde-vivo.3mf](mesa6-verde-vivo.3mf) | verde vivo | Aro 3 das lentes, Botão de foto |
| [mesa7-azul.3mf](mesa7-azul.3mf) | azul | Costas do flash, Enfeite 2 |

Feitas para a Ender 3 comum (220 × 220 mm), sem suporte. A maior peça tem 211 mm. Quase não sobra mesa, então não use aba (brim) nela.

Sem o flash ou sem a impressora, apague as peças deles no fatiador antes de imprimir.

## Ferragens

- 9 parafusos M3 × 8 mm, cabeça panela
- 5 parafusos M3 × 30 mm, cabeça chata, para fechar a câmera e os módulos
- 6 ímãs de 10 × 3 mm
- Tela de **2,8" ILI9341 SPI, 240 × 320**, com leitor de cartão (vende como MSP2806 ou MSP2807). A de 1,8" não encaixa nesta skin

O resto da eletrônica é igual para todas: veja as [peças e ligações](../../docs/projeto.md).

## Montagem

1. Cole os aros das lentes nos furos da frente antes de pôr as câmeras: o vapor da cola embaça as lentes.
2. Cole cada enfeite no rebaixo que tem o formato dele. Alguns saem da mesa em vários pedacinhos.
3. Cole a janela branca na frente do flash.
4. Teste o lado de cada ímã antes de colar: os pares precisam se puxar.
5. Prenda a tela e o encoder com as quatro presilhas.
6. Siga o [passo a passo](../../docs/montagem.md) para a placa e os fios. As fotos e a ordem de fechar são do corpo clássico, então use o [modelo 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=03&lang=pt) para ver onde cada peça vai.
7. No código, mude `TELA_GRANDE` para `1` em [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h).

## Cartão de memória

Encoste o cartão na canaleta de trás, com os contatos virados para você, e empurre para baixo com o polegar. Se travar, vire o cartão, sem forçar. Para tirar, puxe para cima. Serve um cartão SD ou um microSD com adaptador.
