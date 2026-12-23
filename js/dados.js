// Textos, peças e opções do site. Preço, nome de peça e telefone se mudam aqui.
export const ZAP='5581981991099'

// Provador. "nome" aparece no botão e na mensagem do WhatsApp.
export const ABAS=[
  {id:'cortina',nome:'Cortina',ops:[
    {id:'linho',nome:'Linho cru',cor:'#ded3c0'},{id:'oliva',nome:'Oliva',cor:'#686c46'},{id:'terracota',nome:'Terracota',cor:'#a85838'},{id:'azul',nome:'Azul profundo',cor:'#344a68'}]},
  {id:'parede',nome:'Parede',ops:[
    {id:'linho',nome:'Trama clara',cor:'#dcd6ca'},{id:'oliva',nome:'Trama oliva',cor:'#6d7048'},{id:'marmore',nome:'Mármore',am:1},{id:'pedra',nome:'Pedra',am:1},{id:'ripado',nome:'Ripado',am:1}]},
  {id:'tapete',nome:'Tapete',ops:[
    {id:'juta',nome:'Redondo de fibra',am:1},{id:'relevo',nome:'Claro em relevo',am:1},{id:'cinza',nome:'Cinza abstrato',am:1},{id:'nenhum',nome:'Sem tapete'}]},
  {id:'assento',nome:'Assento',ops:[
    {id:'poltrona',nome:'Poltrona giratória',m:.98},{id:'balanco-escuro',nome:'Balanço escuro',m:1.72},{id:'balanco-cinza',nome:'Balanço de arco',m:1.95},{id:'nenhum',nome:'Sem assento'}]},
  {id:'objeto',nome:'Peça',ops:[
    {id:'vaso-ambar',nome:'Vaso âmbar',m:.36},{id:'vaso-azul',nome:'Vaso de porcelana',m:.56},{id:'pote-azul',nome:'Pote de porcelana',m:.36},{id:'vaso-fume',nome:'Vaso fumê',m:.42},{id:'nenhum',nome:'Sem peça'}]}
]
export const INICIO={cortina:'linho',parede:'linho',tapete:'juta',assento:'poltrona',objeto:'vaso-ambar'}

// Catálogo. foto: img/cat/<id>.webp; x e y: centro da peça na foto (%); leva: recorte usado na foto da casa.
export const PECAS=[
  {id:'ambar',nome:'Vaso âmbar',x:52,y:55,fundo:'#e3d3bd',leva:'vaso-ambar'},
  {id:'poltrona',nome:'Poltrona giratória',x:50,y:58,fundo:'#d5d3bc',leva:'poltrona'},
  {id:'porcelana',nome:'Pote de porcelana',x:50,y:57,fundo:'#ccd5df',leva:'pote-azul'},
  {id:'escuro',nome:'Balanço escuro',x:50,y:52,fundo:'#dbd6c7',leva:'balanco-escuro'},
  {id:'fume',nome:'Vaso fumê',x:32,y:60,fundo:'#d9d9d4',leva:'vaso-fume'},
  {id:'natural',nome:'Balanço em fibra natural',x:48,y:50,fundo:'#e0cfc4'},
  {id:'aroma',nome:'Aromatizador',x:52,y:48,fundo:'#e6dfca',leva:'aroma'},
  {id:'almofada',nome:'Almofada estampada',x:62,y:38,fundo:'#cdd6d1'},
  {id:'plantas',nome:'Plantas em vaso',x:45,y:58,fundo:'#d3dacb',leva:'plantas'},
  {id:'vasoazul',nome:'Vaso de porcelana',x:50,y:55,fundo:'#d9d0c0',leva:'vaso-azul'}
]

export const ROLOS=[
  {nome:'Cortinas',capa:'tecido',fotos:['cortina','tecido'],texto:'O tecido se escolhe na mão, contra a luz. Leve largura e altura da janela.',pede:'Quero um orçamento de cortina sob medida.'},
  {nome:'Papel de parede',capa:'papel',fotos:['papel','papel2'],texto:'Rolos com textura de pedra, mármore e tecido, abertos para você ver de perto.',pede:'Quero ver opções de papel de parede.'},
  {nome:'Tecido para forração',capa:'almofada2',fotos:['almofada2','tecido'],texto:'Para dar outra cara ao sofá, à cabeceira ou às almofadas que você já tem.',pede:'Quero ver tecidos para forração.'},
  {nome:'Tapetes',capa:'relevo',fotos:['tapete','relevo'],texto:'Meça a área entre os móveis antes de vir. O tamanho certo segura o ambiente.',pede:'Quero ajuda para escolher um tapete.'},
  {nome:'Cama, mesa e banho',capa:'cama',fotos:['cama2','cama'],texto:'Colchas, almofadas e toalhas para combinar com o resto do quarto.',pede:'Quero ver opções de cama, mesa e banho.'}
]
