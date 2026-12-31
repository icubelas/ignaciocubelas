---
cover: "../../assets/covers/panel-moto-a-medida.png"
title: "Un panel para mi moto, hecho a medida"
description: "Por qué me hice un panel para seguir el desgaste, el consumo y los papeles de mi moto, cómo lo construí con IA y qué me falta por probar."
pubDate: 2026-12-30
tags: ["IA", "Raspberry Pi", "moto", "herramientas propias"]
pasos: ["Idea", "IA", "Panel"]
draft: false
---

Mi panel de la moto es una página privada que lleva la cuenta del desgaste de las piezas, los gastos y los papeles de una Piaggio X7 Evo 125. Funciona en una Raspberry Pi, un ordenador muy pequeño que tengo en casa. Yo especifico, pruebo y decido; el código lo construye la IA.

## Varias aplicaciones y ninguna completa

No conseguía seguir a la vez el desgaste de las piezas y el consumo. Cada cosa estaba en una aplicación diferente, con sus cobros mensuales.

La idea me la dio un amigo que se había hecho una para coches. Yo ya había montado [cuatro paneles propios](/proyectos/paneles/), así que decidí hacer uno para la moto, desde cero y a mi medida.

## Una foto en lugar de un formulario

Puse una condición: todo tenía que poder entrar con una foto o un archivo, sin obligarme a teclear.

Fotografío el cuadro, un tique de gasolina, una factura del taller o la tarjeta de la ITV, y el panel intenta leer lo que pone. En un tique multiplica los litros por el precio y mira si sale el total. Si sale, lo guarda y me deja deshacerlo. Si no, pregunta. Las facturas y las fechas de caducidad las confirmo siempre yo, porque un error ahí me haría llegar tarde a una revisión o a la ITV.

## Los papeles de la moto se leen en casa

El permiso de circulación o la póliza llevan datos personales, como mi nombre y la matrícula. Esos documentos se leen en la propia Raspberry Pi y no se envían enteros a ningún servicio de IA.

Si una foto se resiste, el panel está preparado para pedir ayuda a una IA externa, pero antes veo la imagen exacta que va a salir y la apruebo. De los documentos solo puede salir un recorte con lo imprescindible.

## Cómo mide el desgaste y el consumo

Todo sale de los kilómetros. Cuando registro el cambio de una pieza, el panel apunta los que llevaba la moto y desde ahí cuenta. La correa, por ejemplo, tiene un plazo en el manual, y una barra enseña qué parte lleva gastada. Con mi ritmo habitual calcula también hacia qué fecha tocará la próxima revisión.

El consumo se mide entre depósitos llenos: los litros que entran y los kilómetros hechos desde el anterior. Con eso saca los litros cada 100 kilómetros, lo que me cuestan y si el último depósito se aparta de lo normal.

![Pantalla Hoy del panel, con lo próximo que vence y los kilómetros de la moto](../../assets/panel-moto/hoy.png)
![Pantalla Moto, con el dibujo de la moto y un botón en cada zona: frenos, motor, transmisión, parte eléctrica y ruedas](../../assets/panel-moto/moto.png)
*Datos inventados. Primero, la pantalla Hoy; después, la moto por zonas.*

## Qué me enseña el panel

Tiene cuatro pantallas. Hoy dice qué vence y qué hay pendiente. Moto enseña cada zona, con lo que se ha cambiado y cuánto lleva recorrido según los plazos del manual. Gastos reúne el taller, la gasolina y los papeles. Documentos guarda la ITV, el seguro y los demás papeles con sus fechas.

También prepara una hoja para llevar al taller, con los ruidos que he ido anotando, y compara el precio de la gasolina en Vigo.

![Lista de piezas de la moto, con una barra que enseña los kilómetros de la correa desde el último cambio](../../assets/panel-moto/desgaste.png)
![Apartado de gasolina, con el consumo de cada depósito en un gráfico y el gasto cada 100 kilómetros](../../assets/panel-moto/consumo.png)
*Datos inventados. El desgaste de las piezas y el consumo de cada depósito, en el mismo panel.*

Si no tiene un dato, dice «No consta». Tampoco me dirá nunca que la moto está bien: conoce fechas, kilómetros y papeles, y eso no sustituye a un mecánico.

## Cómo lo construí con IA

Escribí qué quería y qué no, elegí el diseño y fui dando el visto bueno por partes, con Claude Code. De la primera prueba a tenerlo en marcha pasó un día. Partía con ventaja, porque ya tenía hechos los otros paneles.

Por dentro es Python con una base de datos SQLite, repartido en contenedores de Docker. El que guarda mis datos no tiene conexión a internet.

## Lo que falta por probar

Ya tiene dentro la póliza, la ITV y las facturas del taller de este año. Me queda probar con datos míos los tiques, las fotos de los neumáticos, la lectura con IA externa y los avisos en el móvil.

Una aclaración: al poner en marcha el panel me he dado cuenta de que el cuentakilómetros de mi moto está averiado. Hasta que lo repare, mis cifras de desgaste y consumo no serán fiables, así que aquí cuento cómo funciona el panel con la lectura en marcha.

Si has montado algo parecido, o te lo estás pensando, [cuéntamelo](/contacto/). Por qué me hago mis propias herramientas lo explico en [quién soy](/sobre/).
