<p align="right"><a href="README.md">English</a> · <b>Português</b></p>

# Teste de encaixe

Imprima isto antes da caixa inteira. São pedaços cortados do próprio desenho da caixa 13, então o que encaixar aqui deve encaixar nela. Gasta uns 70 g de filamento.

![A mesa de teste, com as peças numeradas](foto.png)

Abra [mesa-teste.3mf](mesa-teste.3mf) no fatiador. Camada de 0,2 mm, **sem suporte**, qualquer cor. Para imprimir um teste só, use a pasta [stl](stl). As peças verdes da foto são iguais às da câmera: se ficarem boas, aproveite. Elas também estão soltas em [3d/stl](../stl).

## O que testar

| Nº | Encaixe | Está certo se |
|---|---|---|
| 1 | Encoder nas quatro torres, com duas presilhas e dois parafusos M3 × 8. Depois o dial no eixo | O eixo sai reto pelo furo, e o dial entra firme e gira sem raspar |
| 1 | Moldura do botão por fora, botão por dentro, e a chave de 12 × 12 na prateleira | O botão faz clique e volta sozinho |
| 1 | Moldura do USB-C por fora e a plaquinha USB-C na prateleira | O cabo entra até o fim |
| 1 | Os dois cantos juntos, com um parafuso M3 × 30 por trás | A emenda fecha sem vão |
| 2 | Gancho de trás inclinado, entrando no da frente | Engata, e não abre puxando reto |
| 3 | Tela: borda de baixo nos ganchos, quatro furos nos pinos, duas presilhas em cima | A imagem aparece inteira na janela |
| 3 | Moldura do cartão por cima e um cartão SD na fenda | O cartão entra no leitor sem torcer |
| 4 | Duas lentes nos dois furos, lado a lado | As lentes entram, e as placas azuis não se encostam |

Não cole nada ainda.

## Se não encaixar

- **Tudo um pouco apertado:** no Cura, ponha **Expansão Horizontal** em -0,1 mm e imprima de novo só a peça que apertou. Use o mesmo valor na caixa.
- **Tudo folgado:** ponha +0,1 mm.
- **Só uma peça não cabe:** ela tem outra medida. Meça com paquímetro e mude o desenho antes de imprimir a caixa. Algumas telas de 2,8" têm 81 × 51 mm, e a caixa espera 86 × 50 mm.

Este teste foi conferido só no computador. Ninguém imprimiu ainda.
