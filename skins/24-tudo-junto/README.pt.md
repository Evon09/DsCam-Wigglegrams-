[English](README.md) · **Português**

# Tudo Junto

**Maximalismo** · corpo clássico

Xadrez, flores, ondas, listras e zigue-zague, tudo de uma vez.

![Tudo Junto](../../docs/img/skins/24-tudo-junto.png)

[Girar em 3D](https://evon09.github.io/DsCam-Wigglegrams-/docs/skins.html?t=24&lang=pt) · [Baixar tudo](24-tudo-junto.zip) · [Ver todas as skins](../README.pt.md)

> [!WARNING]
> Ninguém imprimiu esta skin ainda. Imprima primeiro uma presilha, o dial e a frente, e experimente as peças nela. Peça para alguém que entenda conferir o desenho antes de usar.

## Tela

![Abertura e menu do tema Tudo Junto](../../docs/img/skins/telas/24-tudo-junto.png)

Esta skin tem o próprio tema de tela. [Mexa nele no navegador](https://evon09.github.io/DsCam-Wigglegrams-/docs/interface.html?tema=24&lang=pt). Na câmera, mude `TEMA` para `24` em [ajustes.h](../../codigo/libraries/dsiCam/src/ajustes.h): por enquanto saem as cores, na abertura e no rodapé do teste 12.

## Filamentos

| Cor | Até |
|---|---|
| roxo | 130 g |
| azul | 110 g |
| rosa | 100 g |
| laranja | 70 g |
| amarelo | 50 g |
| ciano | 40 g |
| vermelho | 30 g |
| verde | 20 g |
| branco | 10 g |
| preto | 10 g |

O peso é com 100% de preenchimento. Com menos, gasta menos. Pode trocar qualquer cor: cada arquivo é de uma cor só.

## Mesas de impressão

| Arquivo | Cor | Peças |
|---|---|---|
| [mesa1-rosa.3mf](mesa1-rosa.3mf) | rosa | Frente da câmera, Trava da impressora, Enfeite 7, Enfeite 12, Presilha × 4 |
| [mesa2-amarelo.3mf](mesa2-amarelo.3mf) | amarelo | Aro das lentes, Enfeite 13, Moldura do botão de foto, Botão de foto, Moldura do cartão SD, Moldura do flash, Moldura do encaixe, Moldura do USB-C, Enfeite 11, Enfeite 3, Enfeite 6 |
| [mesa3-verde.3mf](mesa3-verde.3mf) | verde | Tampa do flash, Painel das lentes |
| [mesa4-vermelho.3mf](mesa4-vermelho.3mf) | vermelho | Módulo de flash, Anel da lente do meio |
| [mesa5-azul.3mf](mesa5-azul.3mf) | azul | Traseira da câmera, Enfeite 8 |
| [mesa6-laranja.3mf](mesa6-laranja.3mf) | laranja | Tampa do módulo da impressora, Dial do encoder |
| [mesa7-roxo.3mf](mesa7-roxo.3mf) | roxo | Módulo da impressora, Enfeite 10, Enfeite 5 |
| [mesa8-ciano.3mf](mesa8-ciano.3mf) | ciano | Moldura da impressora, Enfeite 4 |
| [mesa9-branco.3mf](mesa9-branco.3mf) | branco | Pé do conector |
| [mesa10-branco.3mf](mesa10-branco.3mf) | branco | Enfeite 9, Enfeite 2 |
| [mesa11-branco.3mf](mesa11-branco.3mf) | branco | Janela do flash |
| [mesa12-preto.3mf](mesa12-preto.3mf) | preto | Enfeite 1 |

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
