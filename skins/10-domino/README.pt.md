[English](README.md) · **Português**

# Dominó

**Clean** · formato próprio

Dois blocos iguais, um em cima do outro, e um ponto laranja. Só três cores.

![Dominó](../../docs/img/skins/10-domino.png)

[Girar em 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=10&lang=pt) · [Baixar tudo](10-domino.zip) · [Ver todas as skins](../README.pt.md)

> [!WARNING]
> Ninguém imprimiu esta skin ainda. Imprima primeiro uma presilha, o dial e a frente, e experimente as peças nela. Peça para alguém que entenda conferir o desenho antes de usar.

## Tela

![Abertura e menu do tema Dominó](../../docs/img/skins/telas/10-domino.png)

Esta skin tem o próprio tema de tela. [Mexa nele no navegador](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?tema=10&lang=pt). Na câmera, mude `TEMA` para `10` em [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h): por enquanto saem as cores, na abertura e no rodapé do teste 12.

## Filamentos

| Cor | Até |
|---|---|
| cinza claro | 390 g |
| branco | 200 g |
| laranja | 10 g |

O peso é com 100% de preenchimento. Com menos, gasta menos. Pode trocar qualquer cor: cada arquivo é de uma cor só.

## Mesas de impressão

| Arquivo | Cor | Peças |
|---|---|---|
| [mesa1-branco.3mf](mesa1-branco.3mf) | branco | Frente da câmera, Frente da impressora |
| [mesa2-branco.3mf](mesa2-branco.3mf) | branco | Frente do flash, Janela do flash |
| [mesa3-cinza-claro.3mf](mesa3-cinza-claro.3mf) | cinza claro | Costas da impressora, Moldura da impressora, Aro 1 das lentes, Presilha × 4 |
| [mesa4-cinza-claro.3mf](mesa4-cinza-claro.3mf) | cinza claro | Costas da câmera, Costas do flash, Aro 2 das lentes, Aro 4 das lentes, Aro 5 das lentes, Dial do encoder |
| [mesa5-laranja.3mf](mesa5-laranja.3mf) | laranja | Aro 3 das lentes, Botão de foto |

Feitas para a Ender 3 comum (220 × 220 mm), sem suporte. A maior peça tem 194 mm.

Sem o flash ou sem a impressora, apague as peças deles no fatiador antes de imprimir.

## Ferragens

- 9 parafusos M3 × 8 mm, cabeça panela
- 4 parafusos M3 × 30 mm, cabeça chata, para fechar a câmera e os módulos
- 6 ímãs de 10 × 3 mm
- Tela de **2,8" ILI9341 SPI, 240 × 320**, com leitor de cartão (vende como MSP2806 ou MSP2807). A de 1,8" não encaixa nesta skin

O resto da eletrônica é igual para todas: veja as [peças e ligações](../../docs/projeto.md).

## Montagem

1. Cole os aros das lentes nos furos da frente antes de pôr as câmeras: o vapor da cola embaça as lentes.
2. Cole a janela branca na frente do flash.
3. Teste o lado de cada ímã antes de colar: os pares precisam se puxar.
4. Prenda a tela e o encoder com as quatro presilhas.
5. Siga o [passo a passo](../../docs/montagem.md) para a placa e os fios. As fotos e a ordem de fechar são do corpo clássico, então use o [modelo 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=10&lang=pt) para ver onde cada peça vai.
6. No código, mude `TELA_GRANDE` para `1` em [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h).

## Cartão de memória

Encoste o cartão na canaleta de trás, com os contatos virados para você, e empurre para baixo com o polegar. Se travar, vire o cartão, sem forçar. Para tirar, puxe para cima. Serve um cartão SD ou um microSD com adaptador.
