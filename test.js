// ==================== ARRAYS DE PREGUNTAS (VACÍOS PARA REVISIÓN) ====================

const poolAlternativas = [
    // --- I. MOVIMIENTO, SISTEMAS DE REFERENCIA Y TRAYECTORIA ---
    // 1
    {
        text: "¿Cuál es la diferencia fundamental entre Cinemática y Dinámica?",
        options: [
            "La cinemática estudia las fuerzas y la dinámica el movimiento.",
            "La cinemática describe el movimiento sin considerar sus causas, mientras que la dinámica analiza las causas (fuerzas) que lo producen.",
            "La cinemática se usa solo en física y la dinámica en kinesiología.",
            "Ambas estudian exactamente lo mismo, pero con distintos nombres."
        ],
        correct: 1,
        explanation: "La mecánica se divide en cinemática (describe el movimiento) y dinámica (analiza las causas del movimiento, es decir, las fuerzas)."
    },
    // 2
    {
        text: "¿Cómo se describe el movimiento?",
        options: [
            "Como un cambio de velocidad constante.",
            "Como un cambio de posición en un determinado intervalo de tiempo.",
            "Como la fuerza aplicada a un cuerpo en movimiento.",
            "Como el camino recorrido por un cuerpo sin importar el tiempo."
        ],
        correct: 1,
        explanation: "El movimiento se define como el cambio de posición de un cuerpo en un intervalo de tiempo determinado."
    },
    // 3
    {
        text: "¿Qué es un sistema de referencia?",
        options: [
            "Una fórmula matemática para calcular la velocidad.",
            "El lugar físico donde termina un movimiento.",
            "Un punto o conjunto de puntos utilizados para determinar si un cuerpo se mueve.",
            "La dirección en la que apunta un vector."
        ],
        correct: 2,
        explanation: "El sistema de referencia es el marco desde el cual un observador determina si un cuerpo cambia de posición."
    },
    // 4
    {
        text: "¿A qué se refiere el concepto de 'Relatividad del movimiento'?",
        options: [
            "A que todos los movimientos son iguales para cualquier observador.",
            "A que el movimiento medido depende del marco de referencia del observador.",
            "A que la velocidad de la luz es relativa.",
            "A que el movimiento no puede ser medido."
        ],
        correct: 1,
        explanation: "Dependiendo del observador y su sistema de referencia (ej. un pasajero en un bus vs. alguien en la vereda), el movimiento de un cuerpo puede parecer distinto."
    },
    // 5
    {
        text: "¿Cómo se define la 'Posición' en cinemática?",
        options: [
            "La distancia total recorrida por un cuerpo.",
            "El lugar donde se encuentra el cuerpo con respecto al sistema de referencia.",
            "La velocidad del cuerpo en un instante dado.",
            "El cambio de dirección de un vector."
        ],
        correct: 1,
        explanation: "La posición es el punto exacto que ocupa un cuerpo en el espacio, medido respecto a un sistema de referencia."
    },
    // 6
    {
        text: "¿Qué es la Trayectoria?",
        options: [
            "El lugar geométrico de las posiciones sucesivas por las que pasa un cuerpo.",
            "La suma de la velocidad y la aceleración.",
            "El cambio de posición desde el punto de partida hasta el de llegada.",
            "La distancia medida en línea recta entre dos puntos."
        ],
        correct: 0,
        explanation: "La trayectoria es la forma o camino que describe el cuerpo en su movimiento (rectilínea, circular, parabólica, etc.)."
    },
    // 7
    {
        text: "¿Cuál es la definición de 'Distancia recorrida (S)'?",
        options: [
            "El vector que une el punto de partida con el punto de llegada.",
            "La longitud del camino recorrido por el cuerpo, es decir, la longitud de la trayectoria.",
            "La posición final menos la posición inicial.",
            "El tiempo que tarda el cuerpo en moverse."
        ],
        correct: 1,
        explanation: "La distancia recorrida es una magnitud escalar que mide todo el camino que efectivamente recorrió el cuerpo."
    },
    // 8
    {
        text: "¿Cómo se define el 'Desplazamiento ($\\Delta x$)'?",
        options: [
            "La longitud total de la trayectoria recorrida.",
            "El tiempo transcurrido desde que parte el cuerpo.",
            "El vector que abarca desde el punto de partida hasta el punto de llegada (cambio de posición).",
            "La rapidez media del cuerpo."
        ],
        correct: 2,
        explanation: "El desplazamiento es un vector que indica el cambio neto de posición, independientemente del camino recorrido."
    },

    // --- II. MAGNITUDES ESCALARES Y VECTORIALES ---
    // 9
    {
        text: "¿Qué es una magnitud escalar?",
        options: [
            "Aquella que necesita dirección y sentido para estar definida.",
            "Aquella que queda completamente especificada por un número y una unidad de medida.",
            "Aquella que solo se puede medir en metros.",
            "Un vector de tres dimensiones."
        ],
        correct: 1,
        explanation: "Las magnitudes escalares solo necesitan un valor numérico y una unidad (ej. tiempo, masa, distancia)."
    },
    // 10
    {
        text: "¿Cuál de los siguientes es un ejemplo de magnitud escalar?",
        options: [
            "La fuerza.",
            "La velocidad.",
            "La masa.",
            "La aceleración."
        ],
        correct: 2,
        explanation: "La masa (ej. 1 kg) es una magnitud escalar, ya que no requiere dirección ni sentido."
    },
    // 11
    {
        text: "¿Qué es una magnitud vectorial?",
        options: [
            "Aquella que solo tiene un valor numérico.",
            "Aquella que se define completamente por su magnitud, dirección y sentido.",
            "Una cantidad física que no se puede medir.",
            "La suma de dos magnitudes escalares."
        ],
        correct: 1,
        explanation: "Las magnitudes vectoriales necesitan módulo (magnitud), dirección y sentido para estar completamente descritas."
    },
    // 12
    {
        text: "¿Cuál de las siguientes NO es una magnitud vectorial?",
        options: [
            "Velocidad.",
            "Fuerza.",
            "Aceleración.",
            "Distancia recorrida."
        ],
        correct: 3,
        explanation: "La distancia recorrida (S) es un escalar (solo un número y unidad); el desplazamiento en cambio sí es vectorial."
    },
    // 13
    {
        text: "En el ejemplo de un avión que viaja de Santiago a Puerto Montt a 380 km/h, ¿qué parte de la descripción corresponde a una magnitud escalar?",
        options: [
            "La dirección Norte-Sur.",
            "El sentido desde el Norte hacia el Sur.",
            "La rapidez de 380 km/h.",
            "El vector velocidad completo."
        ],
        correct: 2,
        explanation: "La rapidez (380 km/h) es un escalar; para completar el vector velocidad se necesita además la dirección y el sentido."
    },
    // 14
    {
        text: "¿Por qué la Fuerza es una magnitud vectorial?",
        options: [
            "Porque se mide en Newtons.",
            "Porque para describirla completamente no basta con su intensidad, sino también su dirección y sentido.",
            "Porque siempre es positiva.",
            "Porque solo se aplica a cuerpos en reposo."
        ],
        correct: 1,
        explanation: "Un empuje o tirón (fuerza) requiere saber hacia dónde se aplica, no solo con qué intensidad."
    },

    // --- III. COMPONENTES Y PROPIEDADES DE LOS VECTORES ---
    // 15
    {
        text: "¿Cuáles son las tres características principales de un vector?",
        options: [
            "Masa, tiempo y aceleración.",
            "Módulo (magnitud), dirección (ángulo) y sentido (donde apunta la flecha).",
            "Rapidez, trayectoria y desplazamiento.",
            "Distancia, velocidad y tiempo."
        ],
        correct: 1,
        explanation: "Todo vector se define por su tamaño (módulo), su ángulo respecto a un eje (dirección) y hacia dónde apunta (sentido)."
    },
    // 16
    {
        text: "Si dos vectores tienen la misma magnitud, dirección y sentido, entonces son:",
        options: [
            "Opuestos.",
            "Paralelos.",
            "Iguales (sin importar su ubicación en el espacio).",
            "Perpendiculares."
        ],
        correct: 2,
        explanation: "Los vectores son iguales si comparten las tres características, incluso si están dibujados en lugares distintos."
    },
    // 17
    {
        text: "¿Qué ocurre con el negativo de un vector (ej. $-\\vec{A}$)?",
        options: [
            "Cambia su tamaño a negativo.",
            "Conserva su tamaño y dirección, pero tiene sentido distinto.",
            "Pierde su dirección.",
            "Se convierte en una magnitud escalar."
        ],
        correct: 1,
        explanation: "El signo negativo en un vector invierte su sentido, pero mantiene su magnitud y dirección."
    },
    // 18
    {
        text: "¿Cómo se define un vector unitario?",
        options: [
            "Un vector que apunta hacia arriba.",
            "Un vector cuya magnitud es igual a 1.",
            "Un vector que solo tiene una dirección.",
            "Un vector que no se puede sumar."
        ],
        correct: 1,
        explanation: "Un vector unitario se utiliza para indicar una dirección específica y su módulo siempre es 1 (por ejemplo, los vectores $\\hat{i}$ y $\\hat{j}$)."
    },
    // 19
    {
        text: "La notación de un vector como un par ordenado $(a_x, a_y)$ corresponde a:",
        options: [
            "Sus componentes rectangulares.",
            "Su dirección y sentido.",
            "Su módulo total.",
            "Su trayectoria."
        ],
        correct: 0,
        explanation: "Un vector se puede representar por sus componentes en el eje X y en el eje Y: $(a_x, a_y)$."
    },
    // 20
    {
        text: "Para descomponer un vector en sus componentes rectangulares, ¿qué herramienta matemática se utiliza principalmente?",
        options: [
            "La regla de tres.",
            "El teorema de Pitágoras y las funciones trigonométricas (seno, coseno, tangente).",
            "Las leyes de Newton.",
            "El cálculo diferencial."
        ],
        correct: 1,
        explanation: "Se usa trigonometría para hallar los catetos (componentes) a partir de la hipotenusa (módulo) y el ángulo."
    },
    // 21
    {
        text: "Si conocemos las componentes rectangulares $A_x$ y $A_y$ de un vector, ¿qué fórmula usamos para calcular su módulo?",
        options: [
            "$A = A_x + A_y$",
            "$A = A_x \\cdot A_y$",
            "$A = \\sqrt{A_x^2 + A_y^2}$ (Teorema de Pitágoras).",
            "$A = A_x - A_y$"
        ],
        correct: 2,
        explanation: "El módulo del vector es la hipotenusa del triángulo rectángulo que forman sus componentes."
    },
    // 22
    {
        text: "Si tenemos las componentes $A_x$ y $A_y$, ¿cómo obtenemos el ángulo (dirección) del vector?",
        options: [
            "$\\theta = \\tan^{-1}\\left(\\frac{A_y}{A_x}\\right)$",
            "$\\theta = \\text{sen}\\left(\\frac{A_y}{A_x}\\right)$",
            "$\\theta = \\frac{A_x}{A_y}$",
            "$\\theta = \\sqrt{A_x^2 + A_y^2}$"
        ],
        correct: 0,
        explanation: "La tangente del ángulo es el cateto opuesto ($A_y$) sobre el cateto adyacente ($A_x$), por lo que se usa la tangente inversa."
    },

    // --- IV. SUMA DE VECTORES Y TRIGONOMETRÍA ---
    // 23
    {
        text: "En la suma de vectores en dos dimensiones que forman un ángulo recto (90°), ¿cómo se calcula el vector resultante?",
        options: [
            "Sumando directamente sus módulos.",
            "Usando el Teorema de Pitágoras: $D_R = \\sqrt{D_1^2 + D_2^2}$.",
            "Restando el mayor menos el menor.",
            "Multiplicando los vectores."
        ],
        correct: 1,
        explanation: "Si los vectores son perpendiculares, el vector resultante es la hipotenusa del triángulo rectángulo que forman."
    },
    // 24
    {
        text: "Si dos vectores tienen la misma dirección y sentido, la magnitud del vector resultante es:",
        options: [
            "La diferencia entre sus módulos.",
            "La suma de sus módulos.",
            "El producto de sus módulos.",
            "Cero."
        ],
        correct: 1,
        explanation: "Al ir en la misma dirección y sentido, sus efectos se suman directamente."
    },
    // 25
    {
        text: "Si dos vectores tienen la misma dirección pero sentidos opuestos, la magnitud del vector resultante es:",
        options: [
            "La suma de sus módulos.",
            "El producto de sus módulos.",
            "La diferencia entre sus módulos.",
            "Siempre cero."
        ],
        correct: 2,
        explanation: "Al apuntar en direcciones contrarias, sus efectos se restan."
    },
    // 26
    {
        text: "¿Qué representa la función trigonométrica 'Seno' ($\\text{sen} \\, \\theta$) en un triángulo rectángulo?",
        options: [
            "Cateto adyacente / Hipotenusa.",
            "Cateto opuesto / Hipotenusa.",
            "Cateto opuesto / Cateto adyacente.",
            "Hipotenusa / Cateto opuesto."
        ],
        correct: 1,
        explanation: "El seno relaciona el cateto opuesto al ángulo con la hipotenusa del triángulo."
    },
    // 27
    {
        text: "¿Qué representa la función trigonométrica 'Coseno' ($\\cos \\, \\theta$) en un triángulo rectángulo?",
        options: [
            "Cateto opuesto / Hipotenusa.",
            "Cateto adyacente / Hipotenusa.",
            "Cateto opuesto / Cateto adyacente.",
            "Hipotenusa / Cateto adyacente."
        ],
        correct: 1,
        explanation: "El coseno relaciona el cateto que forma el ángulo (adyacente) con la hipotenusa."
    },
    // 28
    {
        text: "¿Qué representa la función trigonométrica 'Tangente' ($\\tan \\, \\theta$) en un triángulo rectángulo?",
        options: [
            "Cateto opuesto / Hipotenusa.",
            "Cateto adyacente / Hipotenusa.",
            "Cateto opuesto / Cateto adyacente.",
            "Hipotenusa / Cateto opuesto."
        ],
        correct: 2,
        explanation: "La tangente es la razón entre el cateto opuesto y el cateto adyacente."
    },
    // 29
    {
        text: "¿Cómo se calcula la componente $A_x$ de un vector $A$ que forma un ángulo $\\theta$ con el eje X?",
        options: [
            "$A_x = A \\cdot \\text{sen} \\, \\theta$",
            "$A_x = A \\cdot \\cos \\theta$",
            "$A_x = A \\cdot \\tan \\theta$",
            "$A_x = A / \\cos \\theta$"
        ],
        correct: 1,
        explanation: "La componente horizontal (en X) se calcula multiplicando el módulo del vector por el coseno del ángulo."
    },
    // 30
    {
        text: "¿Cómo se calcula la componente $A_y$ de un vector $A$ que forma un ángulo $\\theta$ con el eje X?",
        options: [
            "$A_y = A \\cdot \\text{sen} \\, \\theta$",
            "$A_y = A \\cdot \\cos \\theta$",
            "$A_y = A \\cdot \\tan \\theta$",
            "$A_y = A / \\text{sen} \\, \\theta$"
        ],
        correct: 0,
        explanation: "La componente vertical (en Y) se calcula multiplicando el módulo del vector por el seno del ángulo."
    },

    // --- V. MECÁNICA DE FLUIDOS ---
    // 31
    {
        text: "¿Qué es la densidad ($\\rho$) de un fluido?",
        options: [
            "La fuerza que ejerce el fluido sobre un área.",
            "La relación entre la masa de un fluido y el volumen que ocupa ($\\rho = \\frac{m}{V}$).",
            "La resistencia de un fluido a fluir.",
            "La velocidad con la que fluye un líquido por una tubería."
        ],
        correct: 1,
        explanation: "La densidad es una propiedad escalar que indica cuánta masa hay en un volumen determinado. En el PDF se menciona como ejemplo de magnitud escalar: densidad del agua ($1 \\, \\text{g/cm}^3$)."
    },
    // 32
    {
        text: "¿Cómo se define la Presión ($P$) en un fluido?",
        options: [
            "Como la fuerza aplicada por unidad de área ($P = \\frac{F}{A}$).",
            "Como el volumen del fluido dividido por su masa.",
            "Como la velocidad del fluido al salir de un tubo.",
            "Como la fuerza total que ejerce el fluido sin importar el área."
        ],
        correct: 0,
        explanation: "La presión es una magnitud escalar que relaciona la fuerza perpendicular aplicada sobre una superficie con el área de dicha superficie."
    },
    // 33
    {
        text: "Según el principio de Pascal, ¿qué ocurre cuando se aplica una presión a un fluido encerrado?",
        options: [
            "La presión se pierde inmediatamente.",
            "La presión se transmite con la misma intensidad a todos los puntos del fluido.",
            "La presión solo aumenta en el punto donde se aplicó.",
            "El fluido se comprime y cambia de densidad."
        ],
        correct: 1,
        explanation: "El principio de Pascal establece que un cambio de presión aplicado a un fluido incompresible encerrado se transmite sin disminución a todas las partes del fluido."
    },
    // 34
    {
        text: "¿Qué establece el principio de Arquímedes?",
        options: [
            "Que todo cuerpo sumergido en un fluido experimenta una fuerza de empuje hacia arriba igual al peso del fluido desplazado.",
            "Que la presión de un fluido disminuye con la profundidad.",
            "Que el volumen de un fluido es igual a su masa.",
            "Que los fluidos en reposo no ejercen fuerza."
        ],
        correct: 0,
        explanation: "El empuje ($E = \\rho \\cdot g \\cdot V$) es la fuerza vertical hacia arriba que ejerce el fluido sobre un cuerpo sumergido, y es igual al peso del volumen de fluido desalojado."
    },
    // 35
    {
        text: "En la ecuación de continuidad para un fluido incompresible ($A_1 \\cdot v_1 = A_2 \\cdot v_2$), ¿qué relación existe entre el área y la velocidad?",
        options: [
            "Son directamente proporcionales.",
            "Son inversamente proporcionales (a mayor área, menor velocidad).",
            "No tienen relación.",
            "La velocidad es siempre constante."
        ],
        correct: 1,
        explanation: "En una tubería, si el área transversal disminuye, la velocidad del fluido debe aumentar para mantener el mismo caudal, y viceversa."
    },

    // --- VI. TORQUE ---
    // 36
    {
        text: "¿Cómo se define el Torque ($\\tau$) o momento de una fuerza?",
        options: [
            "Como la fuerza total aplicada a un cuerpo.",
            "Como el producto entre la fuerza aplicada y la distancia perpendicular al punto de giro ($\\tau = F \\cdot d$).",
            "Como la energía necesaria para mover un objeto.",
            "Como la velocidad angular de un cuerpo."
        ],
        correct: 1,
        explanation: "El torque es una magnitud vectorial que mide la capacidad de una fuerza para hacer girar un cuerpo alrededor de un punto o eje."
    },
    // 37
    {
        text: "En el cálculo del torque ($\\tau = F \\cdot d \\cdot \\text{sen}(\\theta)$), ¿qué representa el ángulo $\\theta$?",
        options: [
            "El ángulo entre la fuerza y el vector de posición (brazo de palanca).",
            "El ángulo de giro del cuerpo.",
            "El ángulo entre la masa y la aceleración.",
            "El ángulo de inclinación del plano."
        ],
        correct: 0,
        explanation: "El torque depende de la dirección en que se aplica la fuerza respecto al brazo. Si la fuerza es perpendicular al brazo ($\\theta = 90^\\circ$), el torque es máximo ($\\text{sen} \\, 90^\\circ = 1$). Si es paralela ($\\theta = 0^\\circ$), el torque es cero."
    },
    // 38
    {
        text: "¿Cuál es la unidad de medida del Torque en el Sistema Internacional (SI)?",
        options: [
            "Newton (N).",
            "Joule (J).",
            "Newton metro ($\\text{N} \\cdot \\text{m}$).",
            "Kilogramo ($\\text{kg}$)."
        ],
        correct: 2,
        explanation: "El torque resulta de multiplicar una fuerza (Newtons) por una distancia (metros), por lo que su unidad es el Newton metro ($\\text{N} \\cdot \\text{m}$)."
    },

    // --- VII. CAMBIO DE UNIDADES ---
    // 39
    {
        text: "Si un cuerpo tiene una masa de $2.5 \\, \\text{kg}$, ¿a cuántos gramos equivale?",
        options: [
            "$25 \\, \\text{g}$",
            "$250 \\, \\text{g}$",
            "$2500 \\, \\text{g}$",
            "$25000 \\, \\text{g}$"
        ],
        correct: 2,
        explanation: "Para convertir de kilogramos a gramos, se multiplica por 1000 (ya que $1 \\, \\text{kg} = 1000 \\, \\text{g}$). Entonces, $2.5 \\times 1000 = 2500 \\, \\text{g}$."
    },
    // 40
    {
        text: "Un avión viaja a una velocidad de $72 \\, \\text{km/h}$. ¿A cuántos metros por segundo ($\\text{m/s}$) equivale?",
        options: [
            "$7.2 \\, \\text{m/s}$",
            "$20 \\, \\text{m/s}$",
            "$72 \\, \\text{m/s}$",
            "$200 \\, \\text{m/s}$"
        ],
        correct: 1,
        explanation: "Para convertir de $\\text{km/h}$ a $\\text{m/s}$, se divide por 3.6. Entonces, $72 \\div 3.6 = 20 \\, \\text{m/s}$."
    },
    // 41
    {
        text: "Si la densidad del agua es de $1 \\, \\text{g/cm}^3$, ¿a cuántos kilogramos por metro cúbico ($\\text{kg/m}^3$) equivale?",
        options: [
            "$10 \\, \\text{kg/m}^3$",
            "$100 \\, \\text{kg/m}^3$",
            "$1000 \\, \\text{kg/m}^3$",
            "$10000 \\, \\text{kg/m}^3$"
        ],
        correct: 2,
        explanation: "$1 \\, \\text{g} = 0.001 \\, \\text{kg}$ y $1 \\, \\text{cm}^3 = 0.000001 \\, \\text{m}^3$. Al dividir $0.001 \\div 0.000001 = 1000$. Por lo tanto, $1 \\, \\text{g/cm}^3 = 1000 \\, \\text{kg/m}^3$."
    },
    // 42
    {
        text: "Un terreno mide $5000 \\, \\text{mm}$. ¿A cuántos metros equivale?",
        options: [
            "$0.5 \\, \\text{m}$",
            "$5 \\, \\text{m}$",
            "$50 \\, \\text{m}$",
            "$500 \\, \\text{m}$"
        ],
        correct: 1,
        explanation: "Para convertir de milímetros a metros, se divide por 1000 (ya que $1 \\, \\text{m} = 1000 \\, \\text{mm}$). Entonces, $5000 \\div 1000 = 5 \\, \\text{m}$."
    },

    // --- VIII. EXPRESIONES MATEMÁTICAS Y FÓRMULAS ---
    // 43
    {
        text: "En el movimiento rectilíneo uniforme (MRU), donde la velocidad es constante, ¿cuál es la expresión correcta para calcular la posición final ($x_f$) en función del tiempo ($t$)?",
        options: [
            "$x_f = x_i + v \\cdot t$",
            "$x_f = x_i \\cdot v \\cdot t$",
            "$x_f = x_i + \\frac{1}{2} a \\cdot t^2$",
            "$x_f = v / t$"
        ],
        correct: 0,
        explanation: "En el MRU no hay aceleración, por lo que la posición avanza de forma lineal: la posición inicial más el producto de la velocidad constante por el tiempo transcurrido."
    },
    // 44
    {
        text: "En el movimiento rectilíneo uniformemente acelerado (MRUA), ¿cuál es la expresión correcta para calcular la velocidad final ($v_f$) en función del tiempo?",
        options: [
            "$v_f = v_i \\cdot t$",
            "$v_f = v_i + a \\cdot t$",
            "$v_f = v_i + \\frac{1}{2} a \\cdot t^2$",
            "$v_f = \\frac{d}{t}$"
        ],
        correct: 1,
        explanation: "La velocidad final es la velocidad inicial más el cambio de velocidad producido por la aceleración ($a$) durante el tiempo ($t$)."
    },
    // 45
    {
        text: "¿Cuál de las siguientes expresiones corresponde a la Segunda Ley de Newton (Dinámica)?",
        options: [
            "$F = m \\cdot v$",
            "$F = m \\cdot a$",
            "$F = \\frac{m}{a}$",
            "$F = m \\cdot g \\cdot h$"
        ],
        correct: 1,
        explanation: "La Segunda Ley de Newton establece que la fuerza neta aplicada a un cuerpo es igual a su masa multiplicada por la aceleración que experimenta."
    },
    // 46
    {
        text: "La definición matemática de la densidad ($\\rho$) de un fluido es:",
        options: [
            "$\\rho = \\frac{V}{m}$",
            "$\\rho = m \\cdot V$",
            "$\\rho = \\frac{m}{V}$",
            "$\\rho = \\frac{F}{A}$"
        ],
        correct: 2,
        explanation: "La densidad es la cantidad de masa por unidad de volumen, por lo tanto, se calcula dividiendo la masa ($m$) entre el volumen ($V$)."
    },
    // 47
    {
        text: "¿Cuál es la expresión matemática que define la Presión ($P$) en un fluido?",
        options: [
            "$P = F \\cdot A$",
            "$P = \\frac{A}{F}$",
            "$P = \\frac{F}{A}$",
            "$P = m \\cdot g$"
        ],
        correct: 2,
        explanation: "La presión es la fuerza ($F$) aplicada perpendicularmente sobre una superficie, dividida por el área ($A$) de dicha superficie."
    },
    // 48
    {
        text: "¿Cuál es la expresión general correcta para calcular el Torque ($\\tau$) de una fuerza aplicada a una distancia ($d$) formando un ángulo $\\theta$ con el brazo de palanca?",
        options: [
            "$\\tau = F \\cdot d \\cdot \\cos \\theta$",
            "$\\tau = F \\cdot d \\cdot \\text{sen} \\, \\theta$",
            "$\\tau = F \\cdot d \\cdot \\tan \\theta$",
            "$\\tau = \\frac{F \\cdot d}{\\text{sen} \\, \\theta}$"
        ],
        correct: 1,
        explanation: "La componente de la fuerza que produce rotación es perpendicular al brazo. Matemáticamente, el torque es el producto de la fuerza, la distancia y el seno del ángulo entre ellos. Si $\\theta = 90^\\circ$, el $\\text{sen} \\, 90^\\circ = 1$ y el torque es máximo."
    },
    // 49
    {
        text: "¿Cuál es la expresión correcta para calcular el Trabajo mecánico ($W$) cuando una fuerza constante ($F$) se aplica en la misma dirección del desplazamiento ($d$)?",
        options: [
            "$W = F \\cdot d$",
            "$W = \\frac{F}{d}$",
            "$W = m \\cdot g \\cdot h$",
            "$W = F \\cdot d \\cdot \\cos \\theta$"
        ],
        correct: 0,
        explanation: "Cuando la fuerza y el desplazamiento tienen la misma dirección y sentido, el trabajo se calcula simplemente como el producto de la fuerza por la distancia recorrida."
    },
    // 50
    {
        text: "Si un cuerpo se mueve en línea recta y se conoce su posición inicial ($x_i$) y su posición final ($x_f$), ¿cuál es la expresión para calcular su desplazamiento ($\\Delta x$)?",
        options: [
            "$\\Delta x = x_f + x_i$",
            "$\\Delta x = x_i - x_f$",
            "$\\Delta x = x_f - x_i$",
            "$\\Delta x = x_f \\cdot x_i$"
        ],
        correct: 2,
        explanation: "El desplazamiento es un vector que indica el cambio de posición, y se calcula siempre como la posición final menos la posición inicial."
    }
];

const poolDesarrollo = [
    // --- CASO 1 ---
    {
        context: "Un móvil se mueve en línea recta. Su posición inicial es $x_i = 30 \\, \\text{m}$. Se registra que a los $10 \\, \\text{s}$ su posición es $52 \\, \\text{m}$, y a los $20 \\, \\text{s}$ es $38 \\, \\text{m}$.",
        subQuestions: [
            { text: "Calcule la velocidad media (en $\\text{m/s}$) entre $t = 0 \\, \\text{s}$ y $t = 20 \\, \\text{s}$.", answer: 0.4, tolerance: 0.05, explanation: "$v_m = \\frac{x_f - x_i}{t_f - t_i} = \\frac{38 - 30}{20 - 0} = \\frac{8}{20} = 0.4 \\, \\text{m/s}$." },
            { text: "Calcule la distancia total recorrida por el móvil (en metros) entre $t = 0$ y $t = 20 \\, \\text{s}$.", answer: 36, tolerance: 0, explanation: "El móvil va de 30 a 52 (avanza 22 m) y luego de 52 a 38 (retrocede 14 m). La distancia total recorrida es la suma de los caminos: $22 + 14 = 36 \\, \\text{m}$." },
            { text: "Si el móvil mantiene la velocidad media calculada en (a) a partir de $t = 20 \\, \\text{s}$, ¿cuál será su posición a los $30 \\, \\text{s}$?", answer: 42, tolerance: 0.1, explanation: "En 10 segundos más (de $t=20$ a $t=30$) a una velocidad de $0.4 \\, \\text{m/s}$, avanza $0.4 \\cdot 10 = 4 \\, \\text{m}$. Posición final: $38 + 4 = 42 \\, \\text{m}$." }
        ]
    },
    // --- CASO 2 ---
    {
        context: "Un automóvil viaja a $20 \\, \\text{m/s}$ y frena uniformemente hasta detenerse en $4$ segundos.",
        subQuestions: [
            { text: "Calcule el valor de la desaceleración (en $\\text{m/s}^2$).", answer: 5, tolerance: 0, explanation: "$a = \\frac{v_f - v_i}{t} = \\frac{0 - 20}{4} = -5 \\, \\text{m/s}^2$. La desaceleración (valor absoluto) es $5 \\, \\text{m/s}^2$." },
            { text: "Calcule la distancia total recorrida por el auto durante el frenado (en metros).", answer: 40, tolerance: 0, explanation: "$d = v_i \\cdot t + \\frac{1}{2}a \\cdot t^2 = 20 \\cdot 4 + \\frac{1}{2}(-5)(4^2) = 80 - 40 = 40 \\, \\text{m}$." },
            { text: "¿Qué velocidad lleva el auto (en $\\text{m/s}$) exactamente a los $2$ segundos de haber comenzado a frenar?", answer: 10, tolerance: 0, explanation: "$v_f = v_i + a \\cdot t = 20 + (-5)(2) = 20 - 10 = 10 \\, \\text{m/s}$." }
        ]
    },
    // --- CASO 3 ---
    {
        context: "Una pelota se lanza verticalmente hacia arriba desde el suelo con una velocidad inicial de $25 \\, \\text{m/s}$.",
        subQuestions: [
            { text: "Calcule la altura máxima alcanzada (en metros).", answer: 31.89, tolerance: 0.1, explanation: "En la altura máxima $v_f = 0$. Usando $v_f^2 = v_i^2 - 2gh$: $0 = 25^2 - 2(9.8)h \\Rightarrow h = \\frac{625}{19.6} \\approx 31.89 \\, \\text{m}$." },
            { text: "Calcule el tiempo total de vuelo (en segundos) hasta que regresa al suelo.", answer: 5.1, tolerance: 0.1, explanation: "El tiempo de subida es $t_s = \\frac{v_i}{g} = \\frac{25}{9.8} \\approx 2.55 \\, \\text{s}$. El tiempo total es el doble: $2 \\cdot 2.55 \\approx 5.1 \\, \\text{s}$." },
            { text: "Calcule la velocidad (en $\\text{m/s}$) de la pelota a los $4$ segundos de haber sido lanzada.", answer: -14.2, tolerance: 0.1, explanation: "$v_f = v_i - g \\cdot t = 25 - 9.8(4) = 25 - 39.2 = -14.2 \\, \\text{m/s}$. El signo negativo indica que va de bajada." }
        ]
    },
    // --- CASO 4 ---
    {
        context: "Un proyectil es lanzado con una velocidad inicial de $50 \\, \\text{m/s}$ formando un ángulo de $37^\\circ$ con la horizontal.",
        subQuestions: [
            { text: "Calcule la componente vertical de la velocidad inicial ($v_{iy}$) en $\\text{m/s}$.", answer: 30.09, tolerance: 0.1, explanation: "$v_{iy} = v_i \\cdot \\text{sen}(37^\\circ) = 50 \\cdot 0.6018 \\approx 30.09 \\, \\text{m/s}$." },
            { text: "Calcule el tiempo total de vuelo (en segundos) hasta que toca el suelo.", answer: 6.14, tolerance: 0.1, explanation: "El tiempo de vuelo es $t = \\frac{2 \\cdot v_{iy}}{g} = \\frac{2 \\cdot 30.09}{9.8} \\approx 6.14 \\, \\text{s}$." },
            { text: "Calcule el alcance horizontal máximo (en metros).", answer: 245.6, tolerance: 1, explanation: "La componente horizontal es $v_x = 50 \\cdot \\cos(37^\\circ) = 50 \\cdot 0.7986 \\approx 39.93 \\, \\text{m/s}$. El alcance es $R = v_x \\cdot t = 39.93 \\cdot 6.14 \\approx 245.6 \\, \\text{m}$." }
        ]
    },
    // --- CASO 5 ---
    {
        context: "Un vector $\\vec{v}$ tiene componentes rectangulares $v_x = -8 \\, \\text{m/s}$ y $v_y = 6 \\, \\text{m/s}$.",
        subQuestions: [
            { text: "Escriba el vector en su forma canónica usando los vectores unitarios $\\hat{i}$ y $\\hat{j}$. (Escriba solo los números y las letras separados por una coma, ej: -8i,6j).", answer: "-8i,6j", tolerance: 0, explanation: "La forma canónica es $\\vec{v} = v_x \\hat{i} + v_y \\hat{j}$, por lo que se escribe como $-8\\hat{i} + 6\\hat{j}$." },
            { text: "Calcule la magnitud del vector (en $\\text{m/s}$).", answer: 10, tolerance: 0, explanation: "$|\\vec{v}| = \\sqrt{v_x^2 + v_y^2} = \\sqrt{(-8)^2 + 6^2} = \\sqrt{64 + 36} = \\sqrt{100} = 10 \\, \\text{m/s}$." },
            { text: "Calcule el ángulo (dirección) del vector respecto al eje X positivo, en grados. (Considere el cuadrante correcto).", answer: 143.13, tolerance: 1, explanation: "$\\theta = \\tan^{-1}\\left(\\frac{6}{-8}\\right) = -36.87^\\circ$. Como $v_x < 0$ y $v_y > 0$, el vector está en el segundo cuadrante. El ángulo real es $180^\\circ - 36.87^\\circ = 143.13^\\circ$." }
        ]
    },
    // --- CASO 6 ---
    {
        context: "Un bloque de $10 \\, \\text{kg}$ se desliza por un plano inclinado a $30^\\circ$. El coeficiente de roce cinético es $\\mu_k = 0.2$.",
        subQuestions: [
            { text: "Calcule la fuerza normal (en Newtons) que ejerce el plano sobre el bloque.", answer: 84.87, tolerance: 0.5, explanation: "$N = m \\cdot g \\cdot \\cos(30^\\circ) = 10 \\cdot 9.8 \\cdot 0.8660 \\approx 84.87 \\, \\text{N}$." },
            { text: "Calcule la fuerza de roce (en Newtons).", answer: 16.97, tolerance: 0.5, explanation: "$f_r = \\mu_k \\cdot N = 0.2 \\cdot 84.87 \\approx 16.97 \\, \\text{N}$." },
            { text: "Calcule la aceleración del bloque (en $\\text{m/s}^2$).", answer: 3.2, tolerance: 0.1, explanation: "La fuerza que tira hacia abajo es $F_x = m \\cdot g \\cdot \\text{sen}(30^\\circ) = 10 \\cdot 9.8 \\cdot 0.5 = 49 \\, \\text{N}$. La fuerza neta es $49 - 16.97 = 32.03 \\, \\text{N}$. Aceleración: $a = \\frac{32.03}{10} \\approx 3.2 \\, \\text{m/s}^2$." }
        ]
    },
    // --- CASO 7 ---
    {
        context: "Una persona de $70 \\, \\text{kg}$ está de pie sobre una balanza dentro de un ascensor.",
        subQuestions: [
            { text: "Si el ascensor sube con aceleración constante de $2 \\, \\text{m/s}^2$, ¿qué fuerza normal (en Newtons) ejerce la balanza sobre la persona?", answer: 826, tolerance: 0.5, explanation: "$N - mg = ma \\Rightarrow N = m(g + a) = 70(9.8 + 2) = 70(11.8) = 826 \\, \\text{N}$." },
            { text: "Si el ascensor baja con aceleración constante de $2 \\, \\text{m/s}^2$, ¿qué fuerza normal (en Newtons) registrará la balanza?", answer: 546, tolerance: 0.5, explanation: "$mg - N = ma \\Rightarrow N = m(g - a) = 70(9.8 - 2) = 70(7.8) = 546 \\, \\text{N}$." },
            { text: "Si el cable del ascensor se corta y cae libremente, ¿cuál será la lectura de la balanza en Newtons?", answer: 0, tolerance: 0, explanation: "En caída libre, el ascensor y la persona caen con la misma aceleración $g$, por lo que no hay fuerza normal entre ellos. La lectura es $0 \\, \\text{N}$ (ingravidez aparente)." }
        ]
    },
    // --- CASO 8 ---
    {
        context: "Un carrito de montaña rusa de $500 \\, \\text{kg}$ parte del reposo desde una altura de $20 \\, \\text{m}$. Desprecie la fricción.",
        subQuestions: [
            { text: "Calcule la energía potencial gravitatoria inicial del carrito (en Joules).", answer: 98000, tolerance: 10, explanation: "$E_p = m \\cdot g \\cdot h = 500 \\cdot 9.8 \\cdot 20 = 98000 \\, \\text{J}$." },
            { text: "Calcule la velocidad del carrito (en $\\text{m/s}$) en el punto más bajo de la trayectoria.", answer: 19.8, tolerance: 0.1, explanation: "Por conservación de energía: $mgh = \\frac{1}{2}mv^2 \\Rightarrow v = \\sqrt{2gh} = \\sqrt{2(9.8)(20)} = \\sqrt{392} \\approx 19.8 \\, \\text{m/s}$." },
            { text: "Si en la parte más baja el carrito entra a un loop circular de $10 \\, \\text{m}$ de radio, ¿cuál es la aceleración centrípeta (en $\\text{m/s}^2$) en ese punto?", answer: 39.2, tolerance: 0.5, explanation: "$a_c = \\frac{v^2}{r} = \\frac{392}{10} = 39.2 \\, \\text{m/s}^2$." }
        ]
    },
    // --- CASO 9 ---
    {
        context: "Una grúa eleva un bloque de $200 \\, \\text{kg}$ a una altura de $10 \\, \\text{m}$ en $5 \\, \\text{segundos}$ a velocidad constante.",
        subQuestions: [
            { text: "Calcule el trabajo realizado por la grúa (en Joules).", answer: 19600, tolerance: 1, explanation: "$W = F \\cdot d = m \\cdot g \\cdot h = 200 \\cdot 9.8 \\cdot 10 = 19600 \\, \\text{J}$." },
            { text: "Calcule la potencia media desarrollada (en Watts).", answer: 3920, tolerance: 1, explanation: "$P = \\frac{W}{t} = \\frac{19600}{5} = 3920 \\, \\text{W}$." },
            { text: "Si la potencia de la grúa se reduce a la mitad, ¿en cuántos segundos elevaría el mismo bloque a la misma altura?", answer: 10, tolerance: 0, explanation: "Si la potencia es la mitad y el trabajo es el mismo, el tiempo se duplica: $t = \\frac{19600}{1960} = 10 \\, \\text{s}$." }
        ]
    },
    // --- CASO 10 ---
    {
        context: "Una partícula describe un movimiento circular uniforme en una trayectoria de $2 \\, \\text{m}$ de radio. Su período es de $4 \\, \\text{segundos}$.",
        subQuestions: [
            { text: "Calcule la velocidad lineal de la partícula (en $\\text{m/s}$).", answer: 3.14, tolerance: 0.1, explanation: "$v = \\frac{2\\pi r}{T} = \\frac{2\\pi(2)}{4} = \\pi \\approx 3.14 \\, \\text{m/s}$." },
            { text: "Calcule la aceleración centrípeta (en $\\text{m/s}^2$).", answer: 4.93, tolerance: 0.1, explanation: "$a_c = \\frac{v^2}{r} = \\frac{\\pi^2}{2} \\approx \\frac{9.8696}{2} \\approx 4.93 \\, \\text{m/s}^2$." },
            { text: "Si el período se reduce a la mitad (ahora es de $2 \\, \\text{s}$), ¿la aceleración centrípeta aumenta o disminuye? (Escriba 'aumenta' o 'disminuye').", answer: "aumenta", tolerance: 0, explanation: "La aceleración centrípeta es $a_c = \\frac{4\\pi^2 r}{T^2}$. Si el período $T$ disminuye, el denominador se hace más pequeño y la aceleración aumenta (específicamente, se cuadruplica)." }
        ]
    },
    // --- CASO 11 ---
    {
        context: "Un objeto de volumen $0.05 \\, \\text{m}^3$ y masa $40 \\, \\text{kg}$ está completamente sumergido en agua ($\\rho = 1000 \\, \\text{kg/m}^3$).",
        subQuestions: [
            { text: "Calcule la fuerza de empuje (en Newtons) que ejerce el agua sobre el objeto.", answer: 490, tolerance: 1, explanation: "$E = \\rho_{fluido} \\cdot g \\cdot V = 1000 \\cdot 9.8 \\cdot 0.05 = 490 \\, \\text{N}$." },
            { text: "Calcule el peso real del objeto (en Newtons).", answer: 392, tolerance: 1, explanation: "$P = m \\cdot g = 40 \\cdot 9.8 = 392 \\, \\text{N}$." },
            { text: "Calcule la fuerza neta (empuje - peso) en Newtons. ¿El objeto flota o se hunde? (Escriba solo el valor de la fuerza neta).", answer: 98, tolerance: 1, explanation: "Fuerza neta = $E - P = 490 - 392 = 98 \\, \\text{N}$. Como el empuje es mayor que el peso, el objeto flota." }
        ]
    },
    // --- CASO 12 ---
    {
        context: "El agua fluye por una tubería horizontal. En la sección 1, el área es $20 \\, \\text{cm}^2$ y la velocidad es $1 \\, \\text{m/s}$. En la sección 2, el área se reduce a $5 \\, \\text{cm}^2$. La presión en la sección 1 es $200 \\, \\text{kPa}$ y la densidad del agua es $1000 \\, \\text{kg/m}^3$.",
        subQuestions: [
            { text: "Calcule la velocidad del agua en la sección 2 (en $\\text{m/s}$).", answer: 4, tolerance: 0, explanation: "Por la ecuación de continuidad: $A_1 \\cdot v_1 = A_2 \\cdot v_2 \\Rightarrow 20 \\cdot 1 = 5 \\cdot v_2 \\Rightarrow v_2 = 4 \\, \\text{m/s}$." },
            { text: "Calcule la presión en la sección 2 (en kPa) usando la ecuación de Bernoulli (desprecie la diferencia de altura). Use la fórmula: $P_2 = P_1 + \\frac{1}{2}\\rho(v_1^2 - v_2^2)$.", answer: 192.5, tolerance: 1, explanation: "$P_2 = 200000 + \\frac{1}{2}(1000)(1^2 - 4^2) = 200000 + 500(1 - 16) = 200000 - 7500 = 192500 \\, \\text{Pa} = 192.5 \\, \\text{kPa}$." },
            { text: "¿Qué principio físico explica que al aumentar la velocidad de un fluido, su presión disminuya? (Escriba el nombre del principio o su descubridor).", answer: "bernoulli", tolerance: 0, explanation: "El principio de Bernoulli establece que en un fluido incompresible en movimiento, un aumento en la velocidad se traduce en una disminución de la presión." }
        ]
    },
    // --- CASO 13 ---
    {
        context: "Un fisioterapeuta aplica una fuerza de $150 \\, \\text{N}$ en el extremo de una palanca ósea de $0.4 \\, \\text{m}$ de longitud. La fuerza forma un ángulo de $60^\\circ$ con el hueso.",
        subQuestions: [
            { text: "Calcule el torque generado (en $\\text{N}\\cdot\\text{m}$). Redondee a 2 decimales.", answer: 51.96, tolerance: 0.5, explanation: "$\\tau = F \\cdot d \\cdot \\text{sen}(60^\\circ) = 150 \\cdot 0.4 \\cdot 0.8660 \\approx 51.96 \\, \\text{N}\\cdot\\text{m}$." },
            { text: "Si el ángulo se reduce a $30^\\circ$ (manteniendo la misma fuerza y longitud), ¿el torque aumenta o disminuye? (Escriba 'aumenta' o 'disminuye').", answer: "disminuye", tolerance: 0, explanation: "El seno de $30^\\circ$ (0.5) es menor que el seno de $60^\\circ$ (0.866), por lo tanto, el torque generado será menor." },
            { text: "Calcule el nuevo torque (en $\\text{N}\\cdot\\text{m}$) con el ángulo de $30^\\circ$.", answer: 30, tolerance: 0, explanation: "$\\tau = 150 \\cdot 0.4 \\cdot \\text{sen}(30^\\circ) = 60 \\cdot 0.5 = 30 \\, \\text{N}\\cdot\\text{m}$." }
        ]
    },
    // --- CASO 14 ---
    {
        context: "Un vector $\\vec{A}$ tiene una magnitud de $20 \\, \\text{m}$ y forma un ángulo de $30^\\circ$ sobre el eje X positivo.",
        subQuestions: [
            { text: "Calcule la componente horizontal $A_x$ (en metros).", answer: 17.32, tolerance: 0.1, explanation: "$A_x = A \\cdot \\cos(30^\\circ) = 20 \\cdot 0.8660 \\approx 17.32 \\, \\text{m}$." },
            { text: "Calcule la componente vertical $A_y$ (en metros).", answer: 10, tolerance: 0, explanation: "$A_y = A \\cdot \\text{sen}(30^\\circ) = 20 \\cdot 0.5 = 10 \\, \\text{m}$." },
            { text: "Si a este vector se le suma un vector $\\vec{B} = (0, 5)$, ¿cuál es la nueva componente vertical total ($A_y + B_y$) en metros?", answer: 15, tolerance: 0, explanation: "$A_y = 10$ y $B_y = 5$. La suma vertical es $10 + 5 = 15 \\, \\text{m}$." }
        ]
    },
    // --- CASO 15 ---
    {
        context: "Un recipiente contiene $2.5$ litros de un líquido cuya masa es $3 \\, \\text{kg}$. (Recuerde que $1 \\, \\text{L} = 1000 \\, \\text{cm}^3 = 0.001 \\, \\text{m}^3$).",
        subQuestions: [
            { text: "Calcule la densidad del líquido en $\\text{g/cm}^3$.", answer: 1.2, tolerance: 0.05, explanation: "El volumen es $2.5 \\, \\text{L} = 2500 \\, \\text{cm}^3$. La masa es $3 \\, \\text{kg} = 3000 \\, \\text{g}$. Densidad: $\\rho = \\frac{3000}{2500} = 1.2 \\, \\text{g/cm}^3$." },
            { text: "Calcule la densidad del líquido en $\\text{kg/m}^3$.", answer: 1200, tolerance: 10, explanation: "El volumen es $2.5 \\, \\text{L} = 0.0025 \\, \\text{m}^3$. Densidad: $\\rho = \\frac{3}{0.0025} = 1200 \\, \\text{kg/m}^3$." },
            { text: "¿El líquido flotará o se hundirá en el agua (densidad $1 \\, \\text{g/cm}^3$)? (Escriba 'flota' o 'se hunde').", answer: "se hunde", tolerance: 0, explanation: "La densidad del líquido ($1.2 \\, \\text{g/cm}^3$) es mayor que la del agua ($1 \\, \\text{g/cm}^3$), por lo que el líquido es más denso y se hundirá." }
        ]
    }
];

// ==================== VARIABLES GLOBALES ====================
let selectedQuestions = [];
let answers = {};
let evaluated = false;
let timerInterval;
let timeRemaining = 90 * 60; // 90 minutos en segundos

// ==================== FUNCIONES UTILITARIAS ====================

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function getRandomItems(arr, count) {
    const shuffled = shuffleArray([...arr]);
    return shuffled.slice(0, count);
}

// ==================== LÓGICA DEL TIMER ====================

function startTimer() {
    clearInterval(timerInterval);
    updateTimerDisplay();
    
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();

        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            autoSubmitTest();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const hours = Math.floor(timeRemaining / 3600);
    const minutes = Math.floor((timeRemaining % 3600) / 60);
    const seconds = timeRemaining % 60;

    const display = document.getElementById('timerDisplay');
    display.textContent = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    // Efecto de advertencia en los últimos 5 minutos
    if (timeRemaining <= 300) {
        display.classList.add('warning');
    } else {
        display.classList.remove('warning');
    }
}

// ==================== LÓGICA DE RENDERIZADO ====================

function renderQuestions() {
    const container = document.getElementById('textsContainer');
    container.innerHTML = '';

    const altQuestions = selectedQuestions.filter(q => q.type === 'alternativa');
    const devQuestions = selectedQuestions.filter(q => q.type === 'desarrollo');

    // Renderizar Alternativas
    if (altQuestions.length > 0) {
        const altHeader = document.createElement('div');
        altHeader.className = 'section-title';
        altHeader.innerHTML = 'Sección 1: Preguntas de Alternativas (1 punto c/u)';
        container.appendChild(altHeader);

        altQuestions.forEach((q, qIdx) => {
            renderAltQuestion(q, qIdx, container);
        });
    }

    // Renderizar Desarrollo
    if (devQuestions.length > 0) {
        const devHeader = document.createElement('div');
        devHeader.className = 'section-title';
        devHeader.style.marginTop = '40px';
        devHeader.innerHTML = 'Sección 2: Casos de Desarrollo (1 punto por sub-pregunta)';
        container.appendChild(devHeader);

        devQuestions.forEach((caso, casoIdx) => {
            renderDevCase(caso, casoIdx, container);
        });
    }
    
    renderKaTeX();
}

function renderKaTeX() {
    if (window.renderMathInElement) {
        renderMathInElement(document.getElementById('textsContainer'), {
            delimiters: [
                {left: '$$', right: '$$', display: true},
                {left: '$', right: '$', display: false},
                {left: '\\(', right: '\\)', display: false},
                {left: '\\[', right: '\\]', display: true}
            ],
            throwOnError: false
        });
    }
}

function renderAltQuestion(q, qIdx, container) {
    const section = document.createElement('div');
    section.className = 'section';

    const questionGroup = document.createElement('div');
    questionGroup.className = 'question-group';

    const subQ = document.createElement('div');
    subQ.className = 'sub-question';
    const answerKey = `q_${qIdx}`;

    // Mezclar opciones
    const optionsWithIndex = q.options.map((opt, i) => ({ text: opt, originalIndex: i }));
    const shuffledOptions = shuffleArray([...optionsWithIndex]);
    const correctLetter = String.fromCharCode(65 + shuffledOptions.findIndex(o => o.originalIndex === q.correct));

    subQ.innerHTML = `
        <p><strong>${qIdx + 1}. ${q.text}</strong></p>
        <ul class="options">
            ${shuffledOptions.map((opt, i) => `
                <li>
                    <input type="radio" name="${answerKey}" value="${String.fromCharCode(65 + i)}" id="${answerKey}_${String.fromCharCode(65 + i)}" ${evaluated ? 'disabled' : ''}>
                    <label for="${answerKey}_${String.fromCharCode(65 + i)}">${String.fromCharCode(65 + i)}. ${opt.text}</label>
                </li>
            `).join('')}
        </ul>
        ${evaluated ? `
            <div class="feedback-text ${answers[answerKey] === correctLetter ? 'correct-feedback' : 'incorrect-feedback'}">
                ${answers[answerKey] === correctLetter ? '✅ Correcta.' : `❌ Incorrecta. La respuesta correcta era: ${correctLetter}.`}
                <br><strong>Explicación:</strong> ${q.explanation}
            </div>
        ` : ''}
    `;
    
    if (!evaluated) {
        const radios = subQ.querySelectorAll(`input[name="${answerKey}"]`);
        radios.forEach(radio => {
            if (answers[answerKey] === radio.value) radio.checked = true;
            radio.addEventListener('change', (e) => {
                answers[answerKey] = e.target.value;
            });
        });
    }
    subQ.dataset.correct = correctLetter;
    subQ.dataset.type = 'alternativa';
    
    questionGroup.appendChild(subQ);
    section.appendChild(questionGroup);
    container.appendChild(section);
}

function renderDevCase(caso, casoIdx, container) {
    const section = document.createElement('div');
    section.className = 'section';

    // 1. Mostrar el contexto del caso
    const contextDiv = document.createElement('div');
    contextDiv.className = 'case-context';
    contextDiv.innerHTML = `<strong>Caso ${casoIdx + 1}:</strong> <p>${caso.context}</p>`;
    section.appendChild(contextDiv);

    // 2. Renderizar las 3 sub-preguntas
    caso.subQuestions.forEach((subQ, subIdx) => {
        const subContainer = document.createElement('div');
        subContainer.className = 'question-group';
        subContainer.style.marginLeft = '15px';
        subContainer.style.marginTop = '15px';

        const subQDiv = document.createElement('div');
        subQDiv.className = 'sub-question';
        const answerKey = `dev_${casoIdx}_${subIdx}`;

        const isNumeric = typeof subQ.answer === 'number';
        const placeholder = isNumeric ? "Escribe tu respuesta (máx. 2 decimales)" : "Escribe tu respuesta aquí";

        const isCorrect = evaluated ? isDevAnswerCorrect(answers[answerKey], subQ) : false;

        subQDiv.innerHTML = `
            <p><strong>${casoIdx + 1}.${subIdx + 1})</strong> ${subQ.text}</p>
            <input type="text" class="dev-input" name="${answerKey}" id="${answerKey}" 
                   placeholder="${placeholder}" 
                   value="${answers[answerKey] || ''}" 
                   ${evaluated ? 'disabled' : ''}>
            ${evaluated ? `
                <div class="feedback-text ${isCorrect ? 'correct-feedback' : 'incorrect-feedback'}">
                    ${isCorrect ? '✅ Correcta.' : `❌ Incorrecta. La respuesta correcta era: ${subQ.answer}.`}
                    <br><strong>Explicación:</strong> ${subQ.explanation}
                </div>
            ` : ''}
        `;

        if (!evaluated) {
            const input = subQDiv.querySelector(`input[name="${answerKey}"]`);
            input.addEventListener('input', (e) => {
                answers[answerKey] = e.target.value;
            });
        }

        // Guardamos los datos necesarios en el DOM para la evaluación
        subQDiv.dataset.answer = subQ.answer;
        subQDiv.dataset.tolerance = subQ.tolerance || 0;
        subQDiv.dataset.type = isNumeric ? 'numerico' : 'texto';

        subContainer.appendChild(subQDiv);
        section.appendChild(subContainer);
    });

    container.appendChild(section);
}

// ==================== LÓGICA DE EVALUACIÓN ====================

function isDevAnswerCorrect(userAnswer, subQ) {
    if (userAnswer === undefined || userAnswer === null || userAnswer.trim() === "") return false;
    
    const correctAnswer = subQ.answer;

    // Si la respuesta correcta es un número, evaluamos con tolerancia
    if (typeof correctAnswer === 'number') {
        const cleanAnswer = parseFloat(userAnswer.replace(',', '.'));
        if (isNaN(cleanAnswer)) return false;
        return Math.abs(cleanAnswer - correctAnswer) <= (subQ.tolerance || 0);
    } 
    // Si es texto, comparamos ignorando mayúsculas y espacios
    else {
        const cleanUser = userAnswer.trim().toLowerCase().replace(/\s+/g, '');
        const cleanCorrect = correctAnswer.trim().toLowerCase().replace(/\s+/g, '');
        return cleanUser === cleanCorrect;
    }
}

function evaluateAll() {
    if (evaluated) return;
    evaluated = true;
    clearInterval(timerInterval);

    let totalPoints = 0;
    let earnedPoints = 0;

    // 1. Evaluar Alternativas
    const altQuestionsDOM = document.querySelectorAll('.sub-question[data-type="alternativa"]');
    altQuestionsDOM.forEach(subQ => {
        totalPoints += 1;
        const radio = subQ.querySelector('input[type="radio"]:checked');
        const correct = subQ.dataset.correct;
        if (radio && radio.value === correct) {
            earnedPoints += 1;
        }
    });

    // 2. Evaluar Desarrollo (Sub-preguntas de los Casos)
    const devQuestionsDOM = document.querySelectorAll('.sub-question[data-type="numerico"], .sub-question[data-type="texto"]');
    devQuestionsDOM.forEach(subQ => {
        totalPoints += 1;
        
        const type = subQ.dataset.type;
        const answerKey = subQ.querySelector('input').name;
        const userAnswer = answers[answerKey];
        
        // Reconstruimos el objeto para isDevAnswerCorrect
        const subQData = {
            answer: subQ.dataset.answer,
            tolerance: parseFloat(subQ.dataset.tolerance)
        };
        
        // Si la respuesta original era numérica, la convertimos de vuelta a número
        if (type === 'numerico') {
            subQData.answer = parseFloat(subQData.answer);
        }

        if (isDevAnswerCorrect(userAnswer, subQData)) {
            earnedPoints += 1;
        }
    });

    // Re-renderizar para mostrar feedback
    renderQuestions();
    showResults(earnedPoints, totalPoints);
}

function autoSubmitTest() {
    alert("¡El tiempo ha terminado! El test se evaluará automáticamente.");
    evaluateAll();
}

function showResults(earnedPoints, totalPoints) {
    const percentage = (earnedPoints / totalPoints) * 100;
    let grade = 0;
    const passing = 60; // 60% de exigencia

    if (percentage >= passing) {
        grade = 4.0 + ((percentage - passing) / (100 - passing)) * 3.0;
    } else {
        grade = 1.0 + (percentage / passing) * 3.0;
    }
    grade = Math.round(grade * 10) / 10; // Redondeo a 1 decimal
    const isApproved = grade >= 4.0;

    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = `
        <h2 style="color:#1e3c72; margin-bottom: 20px;">📊 Resultados de la Evaluación</h2>
        <div class="score-box">✅ Puntaje: ${earnedPoints} de ${totalPoints} puntos (${Math.round(percentage)}%)</div>
        <div class="grade-box ${isApproved ? 'approved' : 'failed'}">
            <strong>${isApproved ? '🎉 APROBADO 🎉' : '📖 REPROBADO 📖'}</strong><br>
            NOTA: ${grade}
        </div>
        <div class="action-buttons" style="margin-top: 20px;">
            <button class="action-btn" id="restartTestBtn">🔄 Reiniciar Test</button>
            <button class="action-btn" id="goToIndexBtn">🏠 Volver al Inicio</button>
        </div>
    `;
    resultsDiv.style.display = 'block';
    
    // Ocultar botón de evaluar original
    document.getElementById('mainButtons').style.display = 'none';

    // Listeners de botones finales
    document.getElementById('restartTestBtn')?.addEventListener('click', resetTest);
    document.getElementById('goToIndexBtn')?.addEventListener('click', () => window.location.href = 'index.html');

    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'end' });
}

// ==================== LÓGICA DE REINICIO E INICIALIZACIÓN ====================

function resetTest() {
    evaluated = false;
    answers = {};
    timeRemaining = 90 * 60; // Resetear a 90 min
    
    // Seleccionar 7 de cada pool
    const selectedAlts = getRandomItems(poolAlternativas, 7).map(q => ({...q, type: 'alternativa'}));
    const selectedDevs = getRandomItems(poolDesarrollo, 7).map(q => ({...q, type: 'desarrollo'}));
    
    // Unir (primero alternativas, luego desarrollo)
    selectedQuestions = [...selectedAlts, ...selectedDevs];

    document.getElementById('results').style.display = 'none';
    document.getElementById('mainButtons').style.display = 'flex';
    
    renderQuestions();
    startTimer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Inicialización al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    resetTest();
    document.getElementById('evaluateBtn').addEventListener('click', evaluateAll);
});