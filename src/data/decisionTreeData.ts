import { DecisionNode, QuizScenario } from '../types';

export const DECISION_TREE: Record<string, DecisionNode> = {
  inicio: {
    id: 'inicio',
    pregunta: '¿El problema principal es que el sistema va extremadamente lento, muestra anuncios extraños o la pantalla se bloqueó pidiendo dinero?',
    pista: 'Piensa en el síntoma visual más evidente o molesto que notas en el equipo.',
    categoriaSugerida: 'Rendimiento / Malware',
    si: 'malware',
    no: 'softwareEspia',
    probablemente: 'malware',
    noSe: 'malware'
  },

  // Rama de Malware / Virus
  malware: {
    id: 'malware',
    pregunta: '¿Tus archivos cambiaron de nombre, tienen extensiones raras (como .crypto, .locked) o apareció un mensaje exigiendo un pago para recuperarlos?',
    pista: 'Verifica si tus fotos, PDFs o documentos de Word se pueden abrir normalmente.',
    categoriaSugerida: 'Integridad de Archivos',
    si: 'ransomware',
    no: 'rendimiento_anuncios',
    probablemente: 'ransomware',
    noSe: 'rendimiento_anuncios'
  },

  rendimiento_anuncios: {
    id: 'rendimiento_anuncios',
    pregunta: '¿Tu computadora tiene los ventiladores al máximo (100% de CPU/GPU constante) incluso sin hacer nada, o el problema son pop-ups publicitarios molestos en navegadores y escritorio?',
    pista: '¿Se sobrecalienta de la nada o es más bien una invasión de publicidad?',
    categoriaSugerida: 'Consumo de Recursos / Adware',
    si: 'criptomineria',
    no: 'virusComun',
    probablemente: 'criptomineria',
    noSe: 'virusComun'
  },

  // Rama de Espionaje / Privacidad
  softwareEspia: {
    id: 'softwareEspia',
    pregunta: '¿Notas que tus cuentas se abren solas, la cámara se enciende sin permiso o ves procesos desconocidos usando tu red?',
    pista: 'Observa si el LED de la cámara parpadea o recibes avisos de inicios de sesión desconocidos.',
    categoriaSugerida: 'Privacidad / Cuentas',
    si: 'spyware',
    no: 'sospecha_estafa_red',
    probablemente: 'spyware',
    noSe: 'sospecha_estafa_red'
  },

  sospecha_estafa_red: {
    id: 'sospecha_estafa_red',
    pregunta: '¿Recibiste un mensaje urgente pidiendo verificar contraseñas/datos bancarios, o te apareció una ventana en el navegador exigiendo llamar a soporte técnico?',
    pista: 'Mensajes con tono alarmista ("Tu cuenta será bloqueada", "Llama a Microsoft").',
    categoriaSugerida: 'Ingeniería Social',
    si: 'tipo_estafa',
    no: 'problema_red_sistema',
    probablemente: 'tipo_estafa',
    noSe: 'problema_red_sistema'
  },

  tipo_estafa: {
    id: 'tipo_estafa',
    pregunta: '¿Apareció una alerta en pantalla completa bloqueando el navegador con un número telefónico de "soporte técnico" o fue un enlace fraudulento solicitando tus credenciales?',
    pista: '¿Pantalla roja con audio sonando o correo con link engañoso a tu banco?',
    categoriaSugerida: 'Vector de Ataque',
    si: 'soporteFalso',
    no: 'phishing',
    probablemente: 'soporteFalso',
    noSe: 'phishing'
  },

  problema_red_sistema: {
    id: 'problema_red_sistema',
    pregunta: '¿Las páginas web te muestran advertencias continuas de "Certificado de seguridad inválido / Conexión no privada" o te redirigen en toda tu red Wi-Fi?',
    pista: '¿El problema ocurre al navegar en internet o es más bien que el equipo da pantallazos azules/errores?',
    categoriaSugerida: 'Red & SSL',
    si: 'mitmRed',
    no: 'fallaHardware_check',
    probablemente: 'mitmRed',
    noSe: 'fallaHardware_check'
  },

  fallaHardware_check: {
    id: 'fallaHardware_check',
    pregunta: '¿La computadora se apaga de golpe repentinamente (como si se cortara la luz), hace pitidos al encender o huele a caliente?',
    pista: 'Diferencia entre apagado súbito por temperatura/fuente y errores de software.',
    categoriaSugerida: 'Físico vs Lógico',
    si: 'fallaHardware',
    no: 'archivosCorruptos',
    probablemente: 'fallaHardware',
    noSe: 'archivosCorruptos'
  }
};

export const QUIZ_SCENARIOS: QuizScenario[] = [
  {
    id: 'caso_1',
    title: 'Caso: El PDF misterioso en la oficina',
    scenario: 'Carlos abrió un correo que decía "Factura_Pendiente.pdf.exe". Al cabo de 10 minutos, todos sus archivos de Excel tienen extensión .locked y hay un archivo de texto en su escritorio exigiendo 0.05 BTC.',
    clues: ['Archivos con extensión modificada', 'Nota de rescate exigiendo criptomonedas', 'Imposibilidad de abrir documentos'],
    correctThreatId: 'ransomware',
    explanation: 'El doble ejecutable simulando un PDF instaló un ransomware que cifró los archivos con clave criptográfica y exigió rescate.',
    difficulty: 'Principiante'
  },
  {
    id: 'caso_2',
    title: 'Caso: La laptop que hierve en silencio',
    scenario: 'Laura nota que su laptop portátil se calienta tanto que no se puede tocar, los ventiladores suenan como avión pero no tiene ningún juego abierto. Al abrir el Administrador de Tareas, el uso de CPU baja súbitamente de 100% a 4%.',
    clues: ['Consumo del 100% de CPU', 'Evasión al abrir el Administrador de Tareas', 'Batería se drena a gran velocidad'],
    correctThreatId: 'criptomineria',
    explanation: 'Se trata de un troyano minero (Cryptojacker) programado con rutinas de auto-ocultación al detectar la apertura del Administrador de Tareas.',
    difficulty: 'Intermedio'
  },
  {
    id: 'caso_3',
    title: 'Caso: El aviso de voz alarmante',
    scenario: 'Mientras navegaba en un sitio de streaming, a Marcos se le puso la pantalla roja completa diciendo "¡SISTEMA INFECTADO! LLAME AL 1-800-MICROSOFT INMEDIATAMENTE". Un audio en bucle le pide no reiniciar.',
    clues: ['Pantalla completa bloqueada', 'Mensaje de voz alarmista', 'Número telefónico para llamar'],
    correctThreatId: 'soporteFalso',
    explanation: 'Es una estafa de falso soporte técnico (Tech Support Scam) implementada con un script HTML5 de pantalla completa. No hay virus en el disco.',
    difficulty: 'Principiante'
  },
  {
    id: 'caso_4',
    title: 'Caso: Mensajes extraños en Discord y luz de cámara',
    scenario: 'Andrés recibió quejas de sus amigos porque su cuenta de Discord envió enlaces maliciosos a las 3:00 AM mientras él dormía. Además, vio el LED verde de la cámara web encenderse 2 segundos.',
    clues: ['Sesiones de mensajería secuestradas', 'Cámara activada sin permiso', 'Acceso remoto encubierto'],
    correctThreatId: 'spyware',
    explanation: 'Un RAT (Remote Access Trojan) o stealer de tokens de sesión ha tomado control de sus credenciales y periféricos.',
    difficulty: 'Avanzado'
  },
  {
    id: 'caso_5',
    title: 'Caso: La red Wi-Fi del aeropuerto',
    scenario: 'Marta se conectó al Wi-Fi público "Free_Airport_WiFi". Al intentar entrar a su banco, notó que el candado de seguridad estaba rojo y el dominio era "login-banco-seguro.com" en lugar del oficial.',
    clues: ['Conexión a Wi-Fi pública', 'Falta de candado SSL', 'Dominio falso (Typosquatting)'],
    correctThreatId: 'mitmRed',
    explanation: 'Marta fue víctima de un ataque Man-in-the-Middle (MitM) con DNS Spoofing, redirigiendo su tráfico hacia una web fraudulenta (Phishing).',
    difficulty: 'Principiante'
  },
  {
    id: 'caso_6',
    title: 'Caso: Inicios de sesión fantasmas',
    scenario: 'David nota que su sesión de Spotify y Netflix se cierran solas. Revisa su actividad y ve IPs de Rusia y China ingresando a sus cuentas, a pesar de haber cambiado la contraseña.',
    clues: ['Sesiones cerradas abruptamente', 'IPs foráneas en registros', 'Persistencia a pesar del cambio de clave'],
    correctThreatId: 'spyware',
    explanation: 'David probablemente tiene un "Info Stealer" en su equipo que roba las cookies de sesión directamente, evadiendo la necesidad de la contraseña o 2FA.',
    difficulty: 'Avanzado'
  },
  {
    id: 'caso_7',
    title: 'Caso: El reinicio repentino y pantalla negra',
    scenario: 'Cada vez que Sofía intenta renderizar un video o abrir un juego pesado, su computadora se apaga de golpe sin dar error, como si le cortaran la corriente.',
    clues: ['Apagones bajo carga pesada', 'Sin pantallazo azul (BSOD)', 'Corte instantáneo de energía'],
    correctThreatId: 'fallaHardware',
    explanation: 'No es un virus. Los apagones súbitos bajo estrés apuntan directamente a una fuente de poder (PSU) defectuosa o sobrecalentamiento extremo térmico (Thermal Trip).',
    difficulty: 'Intermedio'
  },
  {
    id: 'caso_8',
    title: 'Caso: Anuncios en el escritorio',
    scenario: 'Aunque no tenga el navegador abierto, a Roberto le aparecen notificaciones rectangulares en la esquina inferior derecha de Windows promocionando pastillas milagrosas y alertas de virus falsas.',
    clues: ['Notificaciones push de Windows', 'Publicidad fuera del navegador', 'Falsas alertas de infección'],
    correctThreatId: 'virusComun', // Se asocia a adware
    explanation: 'Roberto aceptó accidentalmente los permisos de notificaciones (Push Notifications) en una página web dudosa o instaló un Adware.',
    difficulty: 'Principiante'
  },
  {
    id: 'caso_9',
    title: 'Caso: Correo del jefe a las 2 AM',
    scenario: 'La contadora recibe un correo de su CEO solicitando una transferencia urgente de $50,000 a una cuenta en el extranjero. El correo tiene el nombre correcto, pero la dirección es ceo@empresa-nacional.com en lugar de .net.',
    clues: ['Solicitud de dinero urgente', 'Tono autoritario', 'Dominio ligeramente alterado (Spoofing)'],
    correctThreatId: 'phishing',
    explanation: 'Un claro ataque de Business Email Compromise (BEC) y Spear Phishing. Se juega con la urgencia y la autoridad (Ingeniería Social).',
    difficulty: 'Intermedio'
  },
  {
    id: 'caso_10',
    title: 'Caso: Persistencia invisible (Rootkit)',
    scenario: 'El analista de seguridad nota tráfico saliente por el puerto 4444. Al ejecutar netstat o Process Explorer, el proceso desaparece. Solo al analizar un volcado de memoria (RAM) logra ver el módulo inyectado en svchost.exe.',
    clues: ['Procesos invisibles para herramientas del sistema', 'Tráfico en puerto 4444 (Meterpreter)', 'Inyección en procesos legítimos'],
    correctThreatId: 'spyware',
    explanation: 'Se trata de un Rootkit en Ring 3 o Ring 0 que intercepta las llamadas a las APIs del sistema operativo para ocultar su propia existencia. (Ej. inyección de DLL).',
    difficulty: 'Experto'
  },
  {
    id: 'caso_11',
    title: 'Caso: Movimiento lateral silencioso',
    scenario: 'En la red corporativa, se detecta que las credenciales del Administrador de Dominio están siendo usadas desde una estación de trabajo de Recursos Humanos para acceder a controladores de dominio vía RDP a las 4 AM.',
    clues: ['Uso anómalo de credenciales privilegiadas', 'Horarios inusuales', 'Acceso RDP no autorizado'],
    correctThreatId: 'spyware',
    explanation: 'El atacante comprometió un equipo base y usó herramientas como Mimikatz para escalar privilegios (Pass-the-Hash) y moverse lateralmente.',
    difficulty: 'Profesional'
  },
  {
    id: 'caso_12',
    title: 'Caso: Exfiltración lenta',
    scenario: 'El Firewall detecta paquetes ICMP (ping) inusualmente grandes saliendo hacia una IP rusa, transportando fragmentos de código en Base64. No hay alertas del Antivirus.',
    clues: ['Tráfico de red inusual (ICMP)', 'Payload cifrado en Base64', 'Sin detección local'],
    correctThreatId: 'spyware', // Exfiltracion
    explanation: 'Es un ataque de tunelización (ICMP Tunneling) o Data Exfiltration avanzado, ocultando información en protocolos que usualmente no se bloquean.',
    difficulty: 'Hacker'
  },
  {
    id: 'caso_13',
    title: 'Caso: Errores DLL recurrentes',
    scenario: 'Al encender la computadora, aparecen múltiples ventanas que dicen "Falta MSVCP140.dll" y "El sistema no pudo iniciar el servicio vital". La computadora no está lenta, solo no deja abrir ciertos programas.',
    clues: ['Errores de archivos .dll', 'Fallo al abrir programas específicos', 'Ausencia de síntomas maliciosos'],
    correctThreatId: 'archivosCorruptos',
    explanation: 'Es una falla lógica. Los paquetes redistribuibles de C++ o archivos del sistema se dañaron por un cierre incorrecto o falla en el disco, solucionable con SFC/DISM.',
    difficulty: 'Principiante'
  },
  {
    id: 'caso_14',
    title: 'Caso: El pendrive de la calle',
    scenario: 'Un empleado encuentra un USB bonito en el estacionamiento. Al conectarlo, no aparece como disco, sino que durante 2 segundos el teclado se vuelve loco abriendo la terminal (PowerShell) e inyectando un script.',
    clues: ['Dispositivo físico misterioso', 'Comportamiento anómalo inmediato (inyección)', 'Simulación de teclado'],
    correctThreatId: 'virusComun',
    explanation: 'El dispositivo era un "Rubber Ducky" (BadUSB). El sistema lo reconoce como un teclado que teclea comandos a velocidad sobrehumana para infectar el equipo.',
    difficulty: 'Experto'
  },
  {
    id: 'caso_15',
    title: 'Caso: Ransomware sin rescate (Wiper)',
    scenario: 'Todos los discos duros de la empresa fueron sobreescritos con ceros lógicos (0x00) en su MBR. No hay nota pidiendo dinero, simplemente todo se borró permanentemente de un segundo a otro.',
    clues: ['Destrucción masiva de datos', 'Corrupción del MBR (Master Boot Record)', 'Ausencia de motivación económica'],
    correctThreatId: 'ransomware', // Se agrupa aquí, pero es Wiper
    explanation: 'Es un ataque de tipo Wiper (como NotPetya). El objetivo no es ganar dinero, sino el sabotaje absoluto y la interrupción operativa.',
    difficulty: 'Profesional'
  }
];
