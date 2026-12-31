[English](README.md) · **Português**

# Borboleta

**Y2K** · formato próprio

A câmera são as asas de cima e a impressora são as de baixo. Juntas formam uma borboleta com flash de coração.

![Borboleta](../../docs/img/skins/12-borboleta.png)

[Girar em 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=12&lang=pt) · [Baixar tudo](12-borboleta.zip) · [Ver todas as skins](../README.pt.md)

> [!WARNING]
> Ninguém imprimiu esta skin ainda. Imprima primeiro uma presilha, o dial e a frente, e experimente as peças nela. Peça para alguém que entenda conferir o desenho antes de usar.

## Tela

![Abertura e menu do tema Borboleta](../../docs/img/skins/telas/12-borboleta.png)

Esta skin tem o próprio tema de tela. [Mexa nele no navegador](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?tema=12&lang=pt). Na câmera, mude `TEMA` para `12` em [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h): por enquanto saem as cores, na abertura e no rodapé do teste 12.

## Filamentos

| Cor | Até |
|---|---|
| prata | 360 g |
| azul claro | 220 g |
| rosa | 40 g |
| branco | 10 g |
| lima | 10 g |

O peso é com 100% de preenchimento. Com menos, gasta menos. Pode trocar qualquer cor: cada arquivo é de uma cor só.

## Mesas de impressão

| Arquivo | Cor | Peças |
|---|---|---|
| [mesa1-prata.3mf](mesa1-prata.3mf) | prata | Frente da câmera |
| [mesa2-prata.3mf](mesa2-prata.3mf) | prata | Costas da impressora |
| [mesa3-prata.3mf](mesa3-prata.3mf) | prata | Costas do flash, Moldura da impressora |
| [mesa4-azul-claro.3mf](mesa4-azul-claro.3mf) | azul claro | Costas da câmera |
| [mesa5-azul-claro.3mf](mesa5-azul-claro.3mf) | azul claro | Frente da impressora |
| [mesa6-azul-claro.3mf](mesa6-azul-claro.3mf) | azul claro | Aro 1 das lentes, Aro 4 das lentes, Aro 5 das lentes, Aro 2 das lentes, Presilha × 4 |
| [mesa7-rosa.3mf](mesa7-rosa.3mf) | rosa | Frente do flash, Aro 3 das lentes, Enfeite 1, Dial do encoder, Botão de foto |
| [mesa8-branco.3mf](mesa8-branco.3mf) | branco | Janela do flash |
| [mesa9-lima.3mf](mesa9-lima.3mf) | lima | Enfeite 2 |

Feitas para a Ender 3 comum (220 × 220 mm), sem suporte. A maior peça tem 214 mm. Quase não sobra mesa, então não use aba (brim) nela.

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
6. Siga o [passo a passo](../../docs/montagem.md) para a placa e os fios. As fotos e a ordem de fechar são do corpo clássico, então use o [modelo 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=12&lang=pt) para ver onde cada peça vai.
7. No código, mude `TELA_GRANDE` para `1` em [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h).

## Cartão de memória

Tire o flash primeiro: o cartão sai pelo mesmo trilho. Encoste o cartão na canaleta de trás, com os contatos virados para você, e empurre para baixo com o polegar. Se travar, vire o cartão, sem forçar. Para tirar, puxe para cima. Serve um cartão SD ou um microSD com adaptador.
