import { ThreatSolution } from '../types';

export const THREAT_SOLUTIONS: Record<string, ThreatSolution> = {
  ransomware: {
    id: 'ransomware',
    titulo: 'Secuestro de Datos (Ransomware / Cryptolocker)',
    subtitulo: 'Cifrado malicioso extorsivo de archivos personales o corporativos',
    categoria: 'Malware',
    severidad: 'Crítico',
    icono: 'LockKeyhole',
    descripcion: 'Un virus extorsivo ha cifrado tus documentos, fotos y bases de datos con un algoritmo criptográfico asimétrico fuerte (AES-256 / RSA), dejando notas de rescate (ej: README_RESTORE.txt) y exigiendo pagos en criptomonedas (Bitcoin/Monero).',
    sintomasClave: [
      'Extensiones añadidas a los archivos (.locked, .crypto, .blackcat, .phobos, .lockbit)',
      'Fondos de pantalla cambiados por advertencias con instrucciones de pago',
      'Notas de texto dejadas en todas las carpetas con direcciones Tor o correos',
      'Puntos de restauración de Windows (Shadow Copies) borrados'
    ],
    vectorInfeccion: 'Correos de phishing con adjuntos maliciosos (.docm, .iso, .zip), puertos RDP (3389) expuestos a internet o vulnerabilidades en software no parchado (ej. VPNs).',
    facil: [
      {
        id: 'r_f1',
        title: 'Desconexión física inmediata de la red',
        description: 'Desconecta el cable Ethernet y apaga el Wi-Fi inmediatamente. El ransomware se propaga a carpetas compartidas y otros equipos en la misma red en segundos.',
        tip: 'Si tienes discos duros externos o memorias USB conectadas, desconéctalas de inmediato.'
      },
      {
        id: 'r_f2',
        title: 'NO pagues el rescate económico',
        description: 'Pagar no garantiza que te envíen la clave de descifrado válida y financia directamente a grupos cibercriminales, convirtiéndote en objetivo recurrente.'
      },
      {
        id: 'r_f3',
        title: 'Aislar y tomar fotos de la nota de rescate',
        description: 'Toma una foto con tu teléfono a la pantalla y al archivo de rescate (contiene identificadores únicos útiles para buscar llaves gratuitas).'
      }
    ],
    intermedio: [
      {
        id: 'r_i1',
        title: 'Arranque en Modo Seguro con funciones de red desactivadas',
        description: 'Reinicia Windows manteniendo presionada la tecla Shift mientras haces clic en "Reiniciar" en el menú Inicio > Solucionar problemas > Opciones avanzadas > Configuración de inicio > Modo seguro.'
      },
      {
        id: 'r_i2',
        title: 'Desinfectar con unidad de rescate USB limpia',
        description: 'Desde otra computadora no infectada, descarga y crea una unidad USB de rescate con Kaspersky Rescue Disk o Bitdefender Live CD para limpiar el cargador de arranque.'
      },
      {
        id: 'r_i3',
        title: 'Consultar el proyecto internacional "No More Ransom"',
        description: 'Visita nomoreransom.org y sube dos archivos cifrados junto a la nota de rescate mediante "Crypto Sheriff" para verificar si la policía cibernética ya descubrió la clave de descifrado.'
      }
    ],
    dificil: [
      {
        id: 'r_d1',
        title: 'Auditar y detener el proceso ejecutable malicioso',
        description: 'Inspecciona procesos con alta actividad de escritura en disco antes de que termine de cifrar todo el volumen.',
        command: 'Get-Process | Sort-Object -Property CPU, WorkingSet -Descending | Select-Object -First 15',
        shell: 'powershell'
      },
      {
        id: 'r_d2',
        title: 'Verificar estado de Shadow Copies (Instantáneas de volumen)',
        description: 'Comprueba si las copias de seguridad locales del sistema fueron purgadas por el comando vssadmin.',
        command: 'vssadmin list shadows',
        shell: 'cmd'
      },
      {
        id: 'r_d3',
        title: 'Comprobar conexiones C2 (Comando y Control) activas',
        description: 'Identifica IPs externas a las que el ransomware envió la clave simétrica generada.',
        command: 'netstat -ano | findstr /i "ESTABLISHED"',
        shell: 'cmd'
      }
    ],
    experto: [
      {
        id: 'r_e1',
        title: 'Extracción de muestras y análisis de cabeceras hexadecimales',
        description: 'Abre un archivo cifrado en HxD o 010 Editor. Compara el Magic Number original (ej. 89 50 4E 47 para PNG) con el offset modificado para clasificar la variante criptográfica.',
        command: 'xxd -l 64 archivo_cifrado.bin',
        shell: 'bash'
      },
      {
        id: 'r_e2',
        title: 'Adquisición de volcado de memoria RAM para recuperación de llaves en plano',
        description: 'Si el equipo no se ha apagado, vuelca la RAM física con WinPmem o FTK Imager; algunas familias de ransomware (como WannaCry en Win7/XP) dejan los números primos RSA temporalmente en memoria.',
        command: 'winpmem_mini_x64.exe -o mem_ransom.raw',
        shell: 'cmd'
      },
      {
        id: 'r_e3',
        title: 'Ingeniería inversa de strings en entorno Sandbox aislado',
        description: 'Ejecuta strings o Flare-FLOSS contra el binario capturado para extraer dominios de balizado C2, mutexes y claves codificadas en Base64/XOR.',
        command: 'floss.exe --no-static-strings ransomware_sample.exe',
        shell: 'cmd'
      }
    ],
    medidasPreventivas: [
      'Implementar la regla de respaldo 3-2-1 (3 copias, 2 soportes diferentes, 1 copia off-site o desconectada/cold storage).',
      'Deshabilitar macros por defecto en la suite de ofimática (Word / Excel).',
      'Cerrar y proteger con VPN/2FA el puerto RDP (3389) en routers e interfaces públicas.',
      'Activar la protección contra ransomware integrada en Windows Defender ("Control de acceso a carpetas").'
    ],
    mitreRef: {
      tactic: 'Impact (TA0040)',
      techniqueId: 'T1486',
      techniqueName: 'Data Encrypted for Impact',
      url: 'https://attack.mitre.org/techniques/T1486/'
    }
  },

  virusComun: {
    id: 'virusComun',
    titulo: 'Infección por Malware / Troyano / Adware Publicitario',
    subtitulo: 'Presencia de software malicioso no deseado alterando el rendimiento y navegadores',
    categoria: 'Malware',
    severidad: 'Medio',
    icono: 'Bug',
    descripcion: 'Tu computadora o dispositivo móvil ha sido infectado por un programa dañino común (troyano, adware inyector de banners, malware de descargas secundarias o secuestrador de motor de búsqueda).',
    sintomasClave: [
      'Páginas de inicio del navegador cambiadas a buscadores extraños sin tu permiso',
      'Aparición constante de banners, ventanas emergentes (pop-ups) y notificaciones publicitarias',
      'El sistema tarda minutos en arrancar y las aplicaciones se cierran solas',
      'Archivos y accesos directos sospechosos en el escritorio o la carpeta Descargas'
    ],
    vectorInfeccion: 'Descarga de programas piratas (cracks, keygens, activadores), extensiones no verificadas del navegador o descargas directas engañosas en webs de películas/juegos.',
    facil: [
      {
        id: 'v_f1',
        title: 'Análisis completo con software antimalware dedicado',
        description: 'Descarga Malwarebytes (versión gratuita) o ejecuta un examen completo con Seguridad de Windows (Windows Defender). Elimina y pon en cuarentena todas las amenazas halladas.'
      },
      {
        id: 'v_f2',
        title: 'Limpieza de extensiones y notificaciones del navegador',
        description: 'Ve a la configuración de Chrome/Edge/Firefox > Extensiones y elimina cualquier complemento que no reconozcas. Ve a Configuración de Sitios > Notificaciones y revoca permisos a páginas dudosas.'
      },
      {
        id: 'v_f3',
        title: 'Desinstalar programas desconocidos recientes',
        description: 'Abre el Panel de Control > "Programas y características", ordena por fecha de instalación y desinstala utilidades extrañas o "optimizadores" instalados recientemente.'
      }
    ],
    intermedio: [
      {
        id: 'v_i1',
        title: 'Purga de directorios temporales del sistema',
        description: 'Muchos virus se alojan en las carpetas Temp y AppData del usuario para evadir inspecciones superficiales.',
        command: 'rmdir /s /q %temp% & del /s /q /f C:\\Windows\\Temp\\*.*',
        shell: 'cmd'
      },
      {
        id: 'v_i2',
        title: 'Desactivar aplicaciones de inicio no autorizadas',
        description: 'Abre el Administrador de Tareas (Ctrl+Shift+Esc), ve a la pestaña "Inicio" (Startup Apps) y deshabilita procesos con nombres genéricos o editores desconocidos.'
      },
      {
        id: 'v_i3',
        title: 'Comprobación del archivo de resolución local hosts',
        description: 'Verifica que el malware no haya alterado tu archivo hosts para redirigirte al navegar.',
        command: 'type C:\\Windows\\System32\\drivers\\etc\\hosts',
        shell: 'cmd'
      }
    ],
    dificil: [
      {
        id: 'v_d1',
        title: 'Auditoría avanzada de persistencia con Sysinternals Autoruns',
        description: 'Descarga Autoruns de Microsoft Sysinternals. Revisa las pestañas Logon, Scheduled Tasks y Services buscando entradas sin firma digital o apuntando a scripts .vbs/.bat en carpetas AppData.'
      },
      {
        id: 'v_d2',
        title: 'Escanear firmas y definiciones de Windows Defender por PowerShell',
        description: 'Actualiza firmas y lanza un examen exhaustivo directamente desde la consola con privilegios de administrador.',
        command: 'Update-MpSignature; Start-MpScan -ScanType FullScan',
        shell: 'powershell'
      },
      {
        id: 'v_d3',
        title: 'Listar servicios en ejecución asociados a procesos anómalos',
        description: 'Mapea qué DLLs y ejecutables están enlazados a procesos del sistema.',
        command: 'tasklist /svc /fi "status eq running"',
        shell: 'cmd'
      }
    ],
    experto: [
      {
        id: 'v_e1',
        title: 'Auditoría de inyección de código en memoria con Process Hacker',
        description: 'Examina la sección Memory de svchost.exe o explorer.exe buscando permisos PAGE_EXECUTE_READWRITE (RWX) no mapeados a imágenes de disco legítimas (indicador de Hollow Process Injection).'
      },
      {
        id: 'v_e2',
        title: 'Inspección de llaves de registro de arranque ocultas (IFEO)',
        description: 'Verifica si el malware instaló un depurador malicioso en Image File Execution Options para secuestrar ejecutables legítimos como taskmgr.exe.',
        command: 'reg query "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Image File Execution Options" /s',
        shell: 'cmd'
      }
    ],
    medidasPreventivas: [
      'No utilizar activadores de software ilegales (KMSPico, parches de juegos).',
      'Mantener el navegador y el sistema operativo con las últimas actualizaciones de seguridad.',
      'Usar bloqueadores de contenido basados en listas reputadas (como uBlock Origin).'
    ],
    mitreRef: {
      tactic: 'Execution (TA0002)',
      techniqueId: 'T1204.002',
      techniqueName: 'User Execution: Malicious File',
      url: 'https://attack.mitre.org/techniques/T1204/002/'
    }
  },

  spyware: {
    id: 'spyware',
    titulo: 'Software Espía / Troyano de Acceso Remoto (RAT / Keylogger)',
    subtitulo: 'Infiltración sigilosa para robo de credenciales, monitoreo de cámara y teclado',
    categoria: 'Espionaje',
    severidad: 'Crítico',
    icono: 'Eye',
    descripcion: 'Un atacante o software malicioso de vigilancia (Spyware / Remote Access Trojan / Keylogger) tiene acceso no autorizado a tu dispositivo, registrando pulsaciones de teclado, capturando pantalla, activando micrófono/cámara o robando tokens de sesión de navegadores.',
    sintomasClave: [
      'El LED indicador de la cámara web se enciende momentáneamente sin usar videollamadas',
      'Cierres de sesión espontáneos o notificaciones de "Nuevo inicio de sesión desde otra ubicación"',
      'Mensajes en WhatsApp/Telegram/Discord enviados desde tu cuenta que tú no escribiste',
      'Procesos desconocidos generando tráfico de subida continuo cuando el equipo está inactivo'
    ],
    vectorInfeccion: 'Phishing dirigido (Spear Phishing), instalación física por terceros (Stalkerware), software troyanizado o descarga de clientes modificados de mensajería.',
    facil: [
      {
        id: 's_f1',
        title: 'Bloqueo físico de cámara y desconexión de micrófono',
        description: 'Tapa físicamente el lente de la cámara web con un cobertor o cinta y desconecta micrófonos externos.'
      },
      {
        id: 's_f2',
        title: 'Cambio de contraseñas críticas desde OTRO dispositivo limpio',
        description: 'Desde tu teléfono seguro (con datos móviles, no la misma Wi-Fi), cambia las contraseñas de tu correo principal, bancos y redes sociales. Si el atacante tiene un keylogger en la PC, escribirlas en ella le enviará las nuevas claves.'
      },
      {
        id: 's_f3',
        title: 'Activar Autenticación en Dos Pasos (2FA) con App',
        description: 'Habilita 2FA usando Google Authenticator o Aegis (evita SMS cuando sea posible) y fuerza el "Cierre de todas las sesiones activas" en Google, Microsoft, Meta y Apple ID.'
      }
    ],
    intermedio: [
      {
        id: 's_i1',
        title: 'Escanear con herramientas anti-rootkit dedicadas',
        description: 'Ejecuta Malwarebytes Anti-Rootkit (MBAR) o TDSSKiller de Kaspersky para detectar ganchos (hooks) en controladores del kernel.'
      },
      {
        id: 's_i2',
        title: 'Inspeccionar permisos de cámara y micrófono en el sistema',
        description: 'En Windows: Configuración > Privacidad y seguridad > Cámara / Micrófono. Revisa el historial de qué aplicaciones accedieron recientemente al hardware.'
      },
      {
        id: 's_i3',
        title: 'Revisar tareas programadas anómalas',
        description: 'Examina qué tareas están programadas para ejecutarse periódicamente o al iniciar sesión.',
        command: 'Get-ScheduledTask | Where-Object {$_.State -ne "Disabled" -and $_.TaskPath -notlike "\\Microsoft*"} | Select-Object TaskName, TaskPath',
        shell: 'powershell'
      }
    ],
    dificil: [
      {
        id: 's_d1',
        title: 'Monitorear conexiones salientes sospechosas y PID asociado',
        description: 'Rastrea qué ejecutable está enviando datos a direcciones IP externas no reconocidas.',
        command: 'Get-NetTCPConnection -State Established | Select-Object LocalAddress, LocalPort, RemoteAddress, RemotePort, OwningProcess | Format-Table',
        shell: 'powershell'
      },
      {
        id: 's_d2',
        title: 'Identificar el proceso por su número PID',
        description: 'Reemplaza el número [PID] obtenido en el paso anterior para localizar la ruta exacta del ejecutable.',
        command: 'tasklist /fi "PID eq 1234"',
        shell: 'cmd'
      },
      {
        id: 's_d3',
        title: 'Auditar reglas salientes en el Firewall de Windows',
        description: 'Bloquea el tráfico saliente no autorizado y genera un reporte de reglas activas.',
        command: 'netsh advfirewall firewall show rule name=all dir=out',
        shell: 'cmd'
      }
    ],
    experto: [
      {
        id: 's_e1',
        title: 'Captura y análisis de paquetes C2 con Wireshark / TShark',
        description: 'Filtra tráfico TCP/DNS en busca de balizas periódicas (Beacons), consultas DNS con túneles base64 o tráfico TLS a IPs no asociadas a dominios CDN conocidos.',
        command: 'tshark -i 1 -Y "dns.flags.response == 0 and dns.qry.name.len > 30"',
        shell: 'bash'
      },
      {
        id: 's_e2',
        title: 'Análisis de API Hooking con Volatility en volcado de memoria',
        description: 'Usa el plugin `windows.malfind` o `windows.apihooks` para detectar ganchos en llamadas clave de captura de teclado (ej. SetWindowsHookEx, GetAsyncKeyState).',
        command: 'vol -f memory.dmp windows.malfind',
        shell: 'bash'
      }
    ],
    medidasPreventivas: [
      'Utilizar llaves de seguridad FIDO2 (YubiKey) para blindar cuentas críticas contra robo de credenciales.',
      'No dejar el equipo desatendido sin bloquear (Windows + L).',
      'Desconfiar de clientes de chat no oficiales o extensiones de terceros que soliciten permisos de lectura en todas las páginas.'
    ],
    mitreRef: {
      tactic: 'Collection (TA0009)',
      techniqueId: 'T1056.001',
      techniqueName: 'Input Capture: Keylogging',
      url: 'https://attack.mitre.org/techniques/T1056/001/'
    }
  },

  criptomineria: {
    id: 'criptomineria',
    titulo: 'Minería Oculta de Criptomonedas (Cryptojacking)',
    subtitulo: 'Uso no autorizado de tu CPU y GPU para minar criptoactivos en segundo plano',
    categoria: 'Malware',
    severidad: 'Alto',
    icono: 'Cpu',
    descripcion: 'Un malware minero (XMRig, SilentCryptoMiner, CoinHive script) está utilizando la potencia de procesamiento de tu procesador o tarjeta gráfica al 100%, provocando calentamiento extremo, ventiladores al máximo y degradación del equipo.',
    sintomasClave: [
      'Ventiladores de la computadora funcionando al máximo incluso cuando no hay juegos ni programas abiertos',
      'Uso de CPU o GPU congelado entre 80% y 100% en el Administrador de Tareas',
      'El uso de CPU disminuye mágicamente al abrir el Administrador de Tareas (técnica de evasión anti-análisis)',
      'La batería de laptops se agota en menos de una hora y el chasis quema al tacto'
    ],
    vectorInfeccion: 'Instaladores de juegos piratas con mineros empaquetados, scripts WebAssembly en sitios de streaming pirata o scripts PowerShell en carpetas temporales.',
    facil: [
      {
        id: 'c_f1',
        title: 'Identificar consumo anormal en el Administrador de Tareas',
        description: 'Presiona Ctrl + Shift + Esc. Ordena la pestaña "Procesos" por la columna "% CPU" o "% GPU" y busca nombres inusuales o procesos sin icono.'
      },
      {
        id: 'c_f2',
        title: 'Cerrar pestañas sospechosas del navegador',
        description: 'Si el minero es basado en navegador (JavaScript/WASM), cerrar las pestañas de sitios piratas o de descargas detendrá el consumo inmediatamente.'
      },
      {
        id: 'c_f3',
        title: 'Instalar bloqueador de minería en navegadores',
        description: 'Instala extensiones como uBlock Origin que bloquean listas de servidores de minería (Mining Protection).'
      }
    ],
    intermedio: [
      {
        id: 'c_i1',
        title: 'Localizar procesos mineros con PowerShell (evadiendo cierre automático)',
        description: 'Dado que muchos mineros se ocultan al abrir el Administrador de Tareas visual, consulta los procesos por consola.',
        command: 'Get-Process | Sort-Object CPU -Descending | Select-Object -First 10 ProcessName, Id, CPU, Path',
        shell: 'powershell'
      },
      {
        id: 'c_i2',
        title: 'Matar el proceso minero persistente',
        description: 'Termina el proceso forzadamente por su nombre o PID (reemplaza nombre_proceso con el hallado).',
        command: 'Stop-Process -Name "xmrig" -Force -ErrorAction SilentlyContinue',
        shell: 'powershell'
      },
      {
        id: 'c_i3',
        title: 'Revisar la carpeta Startup y carpetas AppData\\Roaming',
        description: 'Abre el explorador y navega a `%appdata%` y `%localappdata%`. Busca carpetas con cadenas aleatorias (ej: `d8f4e2`) que contengan ejecutables `.exe` o scripts `.ps1` y bórralas.'
      }
    ],
    dificil: [
      {
        id: 'c_d1',
        title: 'Bloquear dominios de pools de minería en el archivo hosts',
        description: 'Impide que el minero se comunique con servidores como minexmr, nanopool, supportxmr.',
        command: 'echo 127.0.0.1 pool.minexmr.com >> C:\\Windows\\System32\\drivers\\etc\\hosts',
        shell: 'cmd'
      },
      {
        id: 'c_d2',
        title: 'Inspeccionar servicios creados con permisos de SYSTEM',
        description: 'Detecta servicios con nombres engañosos como "Windows Audio Enhancer" o "GoogleUpdateHelper" que apuntan a carpetas de usuario.',
        command: 'Get-WmiObject win32_service | Where-Object {$_.PathName -like "*AppData*" -or $_.PathName -like "*Temp*"} | Select-Object Name, PathName',
        shell: 'powershell'
      }
    ],
    experto: [
      {
        id: 'c_e1',
        title: 'Análisis de puertos de conexión a Pools (Stratum Protocol)',
        description: 'Identifica conexiones salientes a puertos típicos de minería (3333, 4444, 5555, 7777, 8888, 14444) y protocolo Stratum en paquetes JSON-RPC.',
        command: 'netstat -ano | findstr /R ":3333 :4444 :5555 :7777 :8888 :14444"',
        shell: 'cmd'
      },
      {
        id: 'c_e2',
        title: 'Forense de eventos WMI Persistence (Event Consumer)',
        description: 'Muchos mineros modernos se reactivan usando suscripciones a eventos WMI que no aparecen en el programador de tareas convencional.',
        command: 'Get-CimInstance -Namespace root\\subscription -ClassName __EventConsumer',
        shell: 'powershell'
      }
    ],
    medidasPreventivas: [
      'Configurar alertas de temperatura en la BIOS/UEFI o mediante MSI Afterburner.',
      'No descargar "repacks" de videojuegos de fuentes no verificadas.',
      'Mantener los controladores de la GPU (Nvidia / AMD / Intel) actualizados desde sus sitios oficiales.'
    ],
    mitreRef: {
      tactic: 'Impact (TA0040)',
      techniqueId: 'T1496',
      techniqueName: 'Resource Hijacking: Cryptomining',
      url: 'https://attack.mitre.org/techniques/T1496/'
    }
  },

  phishing: {
    id: 'phishing',
    titulo: 'Suplantación de Identidad (Phishing / Robo de Credenciales)',
    subtitulo: 'Ataque de ingeniería social para engañar y sustraer contraseñas o datos bancarios',
    categoria: 'Ingeniería Social',
    severidad: 'Alto',
    icono: 'ShieldAlert',
    descripcion: 'Has interactuado o sospechas haber caído en un anzuelo digital (correo falso, SMS smishing, sitio web clonado de banco o red social) diseñado para robar tus nombres de usuario, contraseñas, números de tarjeta o códigos 2FA.',
    sintomasClave: [
      'Correos con tono de urgencia extrema ("Tu cuenta será cerrada en 24h", "Pago retenido")',
      'URLs con dominios sospechosos o typosquatting (ej: `banco-santander-seguridad.com` en vez de `santander.com`)',
      'Formularios que solicitan información confidencial que la entidad nunca pide por correo',
      'Remitentes con direcciones de correo gratuitas (@gmail, @outlook) haciéndose pasar por empresas formales'
    ],
    vectorInfeccion: 'Ingeniería social mediante correo electrónico (Phishing), SMS (Smishing), llamadas (Vishing) o anuncios patrocinados maliciosos en motores de búsqueda.',
    facil: [
      {
        id: 'p_f1',
        title: 'Si ingresaste credenciales: Cambia la contraseña INMEDIATAMENTE',
        description: 'Entra al sitio oficial escribiendo la URL directamente en el navegador (nunca haciendo clic en el enlace del correo) y cambia tu contraseña.'
      },
      {
        id: 'p_f2',
        title: 'Si ingresaste datos bancarios: Congela/bloquea tus tarjetas',
        description: 'Entra a la app oficial de tu banco en tu teléfono y apaga temporalmente tus tarjetas de débito/crédito, o llama a la línea de emergencia de la institución.'
      },
      {
        id: 'p_f3',
        title: 'Revisar sesiones activas en tus cuentas',
        description: 'Ingresa a la configuración de seguridad de Google, Microsoft o redes sociales y selecciona "Cerrar sesión en todos los demás dispositivos".'
      }
    ],
    intermedio: [
      {
        id: 'p_i1',
        title: 'Inspeccionar cabeceras de correo (Email Headers)',
        description: 'Abre las opciones del correo en Gmail/Outlook > "Mostrar original" o "Ver encabezados". Comprueba los campos SPF, DKIM y DMARC para validar si el remitente fue falsificado (Spoofing).'
      },
      {
        id: 'p_i2',
        title: 'Verificar la URL sospechosa en VirusTotal y URLScan.io',
        description: 'Copia el enlace dudoso (sin abrirlo) y pégalo en virustotal.com o urlscan.io para ver qué servidores aloja y si está clasificado como malicioso.'
      },
      {
        id: 'p_i3',
        title: 'Reportar el sitio fraudulento a Google Safe Browsing',
        description: 'Envía la URL a safebrowsing.google.com/safebrowsing/report_phish/ para que sea bloqueada en todos los navegadores a nivel mundial.'
      }
    ],
    dificil: [
      {
        id: 'p_d1',
        title: 'Auditar reglas de reenvío automático en tu bandeja de correo',
        description: 'Los atacantes configuran reglas ocultas para reenviar copias de tus correos a su bandeja. En Outlook/Gmail, revisa "Reglas y filtros" para verificar que no haya reenvíos automáticos.'
      },
      {
        id: 'p_d2',
        title: 'Revisar aplicaciones con acceso OAuth a tu cuenta',
        description: 'Ve a la sección de "Apps de terceros con acceso a la cuenta" en tu perfil de Google/Microsoft y revoca permisos a aplicaciones dudosas.'
      }
    ],
    experto: [
      {
        id: 'p_e1',
        title: 'Análisis forense de dominios e infraestructura del atacante',
        description: 'Realiza consultas WHOIS, registros DNS MX/TXT y reverse IP lookup para mapear el ASN y hosting utilizado por el kit de phishing (ej: Evilginx2 / Modlishka).',
        command: 'dig +nocmd domain-sospechoso.com any +multiline +noall +answer',
        shell: 'bash'
      },
      {
        id: 'p_e2',
        title: 'Detección de Reverse Proxies Phishing Man-in-the-Middle (AiTM)',
        description: 'Analiza si el kit capturó cookies de sesión (Session Hijacking) intermediando el protocolo TLS para eludir autenticación 2FA tradicional.',
        tip: 'Fuerza la revocación de tokens de actualización (OAuth Refresh Tokens) y migra a claves de paso WebAuthn / Passkeys resistentes al phishing.'
      }
    ],
    medidasPreventivas: [
      'Implementar llaves de seguridad físicas (FIDO2) o Passkeys que validan el dominio criptográficamente impidiendo phishing.',
      'Nunca acceder a portales bancarios desde enlaces en mensajes o correos.',
      'Habilitar filtros antiphishing y DMARC a nivel de dominio si administras un negocio.'
    ],
    mitreRef: {
      tactic: 'Initial Access (TA0001)',
      techniqueId: 'T1566.002',
      techniqueName: 'Phishing: Spearphishing Link',
      url: 'https://attack.mitre.org/techniques/T1566/002/'
    }
  },

  soporteFalso: {
    id: 'soporteFalso',
    titulo: 'Estafa de Falso Soporte Técnico (Tech Support Scam)',
    subtitulo: 'Bloqueo visual del navegador con alertas sonoras y números fraudulentos',
    categoria: 'Ingeniería Social',
    severidad: 'Medio',
    icono: 'PhoneCall',
    descripcion: 'Apareció una pantalla roja o azul bloqueando el navegador diciendo "¡Tu equipo ha sido bloqueado por Microsoft / Apple / Policía!", reproduciendo audios alarmantes y exigiéndote llamar a un número 01-800 o número local para pagar por "asistencia técnica".',
    sintomasClave: [
      'Página web en pantalla completa que no deja mover el ratón fácilmente ni cerrar la ventana',
      'Mensaje de voz en bucle diciendo "Alerta de seguridad, no apague su equipo"',
      'Falsos logotipos de Windows Defender, Microsoft o Apple',
      'Si llamas, te piden descargar AnyDesk, TeamViewer o UltraViewer para controlar tu PC'
    ],
    vectorInfeccion: 'Redirección maliciosa desde sitios web vulnerados o publicidad engañosa (Malvertising). No es un virus real en el disco, sino un script HTML/JavaScript bloqueando la interfaz del navegador.',
    facil: [
      {
        id: 'sf_f1',
        title: 'Cerrar el navegador a la fuerza (NO llames al número)',
        description: 'Presiona la combinación de teclas Alt + F4 o presiona Esc varias veces para salir del modo pantalla completa y cierra la pestaña.'
      },
      {
        id: 'sf_f2',
        title: 'NO permitas acceso remoto si llegaste a comunicarte',
        description: 'Si una persona te pide instalar TeamViewer, AnyDesk o ingresar a un sitio web para "conectarse a tu PC", cuelga de inmediato.'
      },
      {
        id: 'sf_f3',
        title: 'Si diste acceso remoto: Apaga el equipo inmediatamente',
        description: 'Desconecta el cable de internet o la corriente del equipo para cortar la sesión remota del estafador.'
      }
    ],
    intermedio: [
      {
        id: 'sf_i1',
        title: 'Forzar cierre de procesos del navegador mediante Administrador de Tareas',
        description: 'Presiona Ctrl + Shift + Esc. En la lista de procesos, selecciona Chrome, Edge o Firefox y haz clic en "Finalizar tarea".'
      },
      {
        id: 'sf_i2',
        title: 'Evitar restaurar pestañas al reabrir el navegador',
        description: 'Al abrir el navegador de nuevo, NO hagas clic en "Restaurar páginas anteriores", o abrirá la estafa otra vez.'
      },
      {
        id: 'sf_i3',
        title: 'Borrar historial y cookies recientes',
        description: 'Presiona Ctrl + Shift + Supr en tu navegador y elimina cookies y archivos temporales de las últimas 24 horas.'
      }
    ],
    dificil: [
      {
        id: 'sf_d1',
        title: 'Revisar y desinstalar software de control remoto no autorizado',
        description: 'Si el estafador tuvo acceso temporal, verifica si dejó AnyDesk, TeamViewer, Supremo o ScreenConnect configurados como servicio persistente.',
        command: 'Get-Service | Where-Object {$_.Name -like "*AnyDesk*" -or $_.Name -like "*TeamViewer*" -or $_.Name -like "*ScreenConnect*"}',
        shell: 'powershell'
      },
      {
        id: 'sf_d2',
        title: 'Comprobar llaves de arranque que vuelvan a lanzar la URL al iniciar',
        description: 'Verifica si añadieron accesos directos al navegador con parámetros de URL maliciosos.',
        command: 'dir "$env:APPDATA\\Microsoft\\Windows\\Start Menu\\Programs\\Startup"',
        shell: 'cmd'
      }
    ],
    experto: [
      {
        id: 'sf_e1',
        title: 'Forense de eventos de conexión en logs de AnyDesk / TeamViewer',
        description: 'Revisa `connection_trace.txt` en `%appdata%\\AnyDesk` para obtener la ID del estafador, dirección IP remota y transferencias de archivos realizadas durante la sesión para denuncia penal.'
      },
      {
        id: 'sf_e2',
        title: 'Auditoría de comandos ejecutados en consola (PowerShell History)',
        description: 'Examina qué comandos ejecutó el atacante en segundo plano mientras distraía a la víctima con la llamada.',
        command: 'Get-Content (Get-PSReadLineOption).HistorySavePath',
        shell: 'powershell'
      }
    ],
    medidasPreventivas: [
      'Recordar que Microsoft, Google y Apple NUNCA ponen números de teléfono en pantallas emergentes para que llames.',
      'Instalar bloqueador de publicidad uBlock Origin para evitar redirecciones maliciosas.',
      'Capacitar a adultos mayores y familiares sobre esta modalidad recurrente de estafa.'
    ],
    mitreRef: {
      tactic: 'Initial Access (TA0001)',
      techniqueId: 'T1204.001',
      techniqueName: 'User Execution: Malicious Link',
      url: 'https://attack.mitre.org/techniques/T1204/001/'
    }
  },

  mitmRed: {
    id: 'mitmRed',
    titulo: 'Ataque Man-in-the-Middle / Red Wi-Fi Vulnerada (DNS Poisoning / Spoofing)',
    subtitulo: 'Intercepción de tráfico de red, redirecciones forzadas o suplantación de router',
    categoria: 'Red & Web',
    severidad: 'Alto',
    icono: 'WifiOff',
    descripcion: 'El tráfico de tu red local está siendo interceptado, manipulado o redirigido a través de servidores DNS maliciosos, envenenamiento ARP (ARP Spoofing) o una red Wi-Fi pública manipulada (Rogue AP / Evil Twin).',
    sintomasClave: [
      'Advertencias continuas de "Certificado SSL / HTTPS no válido" o "Tu conexión no es privada" en sitios reconocidos (Google, bancos)',
      'La configuración DNS de tu router cambió a direcciones IP desconocidas',
      'Páginas web legítimas se muestran rotas o cargan versiones falsas sin candado de seguridad',
      'Otros dispositivos en la misma red Wi-Fi experimentan las mismas anomalías de navegación'
    ],
    vectorInfeccion: 'Router Wi-Fi doméstico con contraseña por defecto vulnerado vía web, conexión a redes Wi-Fi abiertas no seguras o malware local con servidor proxy configurado.',
    facil: [
      {
        id: 'm_f1',
        title: 'Desconectarse de redes Wi-Fi públicas o dudosas',
        description: 'Usa la conexión de datos móviles (Hotspot de tu celular) para verificar si el problema desaparece. Si se arregla, el problema es la red Wi-Fi.'
      },
      {
        id: 'm_f2',
        title: 'NUNCA ignores las advertencias de certificado SSL',
        description: 'Si el navegador muestra "La conexión no es privada", NO hagas clic en "Avanzado > Continuar al sitio". Alguien podría estar descifrando tus datos.'
      },
      {
        id: 'm_f3',
        title: 'Activar una VPN confiable',
        description: 'Una VPN cifra todo el tráfico entre tu dispositivo y el servidor de salida, neutralizando intentos de espionaje en redes locales.'
      }
    ],
    intermedio: [
      {
        id: 'm_i1',
        title: 'Restablecer servidores DNS del sistema a servidores seguros',
        description: 'Configura servidores DNS públicos confiables como Cloudflare (1.1.1.1) o Google (8.8.8.8) con DNS sobre HTTPS (DoH).',
        command: 'netsh interface ip set dns name="Wi-Fi" static 1.1.1.1',
        shell: 'cmd'
      },
      {
        id: 'm_i2',
        title: 'Vaciar la caché de resolución DNS local',
        description: 'Limpia los registros DNS almacenados en la memoria del sistema operativo.',
        command: 'ipconfig /flushdns',
        shell: 'cmd'
      },
      {
        id: 'm_i3',
        title: 'Restablecer y cambiar contraseñas de administración del Router',
        description: 'Accede al panel de control de tu router (habitualmente 192.168.1.1 o 192.168.0.1), cambia la contraseña de administrador (evita admin/admin) y actualiza el firmware del fabricante.'
      }
    ],
    dificil: [
      {
        id: 'm_d1',
        title: 'Comprobar tablas ARP en busca de duplicados (ARP Spoofing)',
        description: 'Verifica si la dirección IP de tu Gateway (puerta de enlace) comparte la misma dirección MAC física con otra IP en la red local.',
        command: 'arp -a',
        shell: 'cmd'
      },
      {
        id: 'm_d2',
        title: 'Restablecer la pila TCP/IP y Winsock por completo',
        description: 'Reconstruye las capas de red de Windows en caso de que un malware haya inyectado un proveedor LSP.',
        command: 'netsh winsock reset & netsh int ip reset',
        shell: 'cmd'
      }
    ],
    experto: [
      {
        id: 'm_e1',
        title: 'Detección de Rogue DHCP y ataques ARP con Wireshark',
        description: 'Aplica el filtro `arp.duplicate-address-frame or bootp.option.dhcp == 2` para interceptar respuestas DHCP ilegítimas o anuncios ARP gratuitos maliciosos.',
        command: 'tshark -i 1 -Y "arp.duplicate-address-frame"',
        shell: 'bash'
      },
      {
        id: 'm_e2',
        title: 'Inspección de certificados raíz agregados al almacén de confianza (SSL Bumping)',
        description: 'Comprueba si un atacante instaló una Autoridad Certificadora (CA) falsa en tu almacén de Windows para descifrar tráfico HTTPS.',
        command: 'Get-ChildItem Cert:\\LocalMachine\\Root | Where-Object {$_.Issuer -notlike "*Microsoft*" -and $_.Issuer -notlike "*DigiCert*"} | Format-List Subject, Thumbprint',
        shell: 'powershell'
      }
    ],
    medidasPreventivas: [
      'Usar siempre DNS over HTTPS (DoH) en el navegador y sistema operativo.',
      'Desactivar WPS (Wi-Fi Protected Setup) y administración remota WAN en el router.',
      'Utilizar WPA3 o WPA2-AES con contraseña robusta en la red inalámbrica.'
    ],
    mitreRef: {
      tactic: 'Credential Access (TA0006)',
      techniqueId: 'T1557.002',
      techniqueName: 'Adversary-in-the-Middle: ARP Poisoning',
      url: 'https://attack.mitre.org/techniques/T1557/002/'
    }
  },

  archivosCorruptos: {
    id: 'archivosCorruptos',
    titulo: 'Archivos Corruptos o Falla de Integridad del Sistema Operativo',
    subtitulo: 'Daño en registros lógicos del sistema por apagones bruscos, malware previo o sectores defectuosos',
    categoria: 'Falla de Sistema',
    severidad: 'Medio',
    icono: 'FileX',
    descripcion: 'Los síntomas no provienen de un virus activo en este momento, sino de archivos críticos del sistema operativo dañados, corrupción en el registro de Windows, librerías DLL faltantes o sectores lógicos defectuosos en el disco.',
    sintomasClave: [
      'Pantallazos azules de la muerte (BSOD) con códigos como `CRITICAL_PROCESS_DIED` o `SYSTEM_SERVICE_EXCEPTION`',
      'Errores de "Falta el archivo .dll" al intentar abrir aplicaciones cotidianas',
      'El Explorador de archivos se bloquea o el menú de inicio no responde',
      'Ocurrió después de un corte imprevisto de energía o actualización interrumpida'
    ],
    vectorInfeccion: 'Corte súbito de energía eléctrica, apagado forzado con el botón de encendido, sectores dañados en el disco duro (HDD/SSD) o desinstalación incorrecta de programas.',
    facil: [
      {
        id: 'ac_f1',
        title: 'Reinicio completo del equipo',
        description: 'En Windows 10/11, la opción "Apagar" usa Inicio Rápido. Selecciona "Reiniciar" para recargar el kernel y drivers desde cero.'
      },
      {
        id: 'ac_f2',
        title: 'Verificar espacio libre en el disco principal (C:)',
        description: 'Asegúrate de tener al menos 15-20 GB libres en la unidad C:. La falta de espacio impide crear archivos de paginación y temporales provocando fallos.'
      },
      {
        id: 'ac_f3',
        title: 'Instalar actualizaciones pendientes de Windows Update',
        description: 'Ve a Configuración > Actualización y seguridad > Windows Update y descarga todos los parches acumulativos disponibles.'
      }
    ],
    intermedio: [
      {
        id: 'ac_i1',
        title: 'Ejecutar el Comprobador de Archivos de Sistema (SFC)',
        description: 'Abre CMD como Administrador y repara automáticamente archivos de sistema dañados con el almacén oficial.',
        command: 'sfc /scannow',
        shell: 'cmd'
      },
      {
        id: 'ac_i2',
        title: 'Reparar la imagen de Windows con la herramienta DISM',
        description: 'Si SFC indica que no pudo reparar los archivos, repara el almacén de componentes en línea usando los servidores de Microsoft.',
        command: 'DISM /Online /Cleanup-Image /RestoreHealth',
        shell: 'cmd'
      },
      {
        id: 'ac_i3',
        title: 'Verificar la salud del disco con CrystalDiskInfo',
        description: 'Descarga CrystalDiskInfo para revisar los atributos SMART del disco (sectores reasignados, temperatura, vida útil restante).'
      }
    ],
    dificil: [
      {
        id: 'ac_d1',
        title: 'Comprobación y reparación de sectores de disco con CHKDSK',
        description: 'Escanea la unidad en busca de sectores defectuosos y recupera información legible (requiere reiniciar el equipo).',
        command: 'chkdsk C: /f /r',
        shell: 'cmd'
      },
      {
        id: 'ac_d2',
        title: 'Diagnosticar problemas de memoria RAM',
        description: 'Lanza la herramienta de diagnóstico de memoria de Windows para detectar módulos de RAM dañados que causan corrupción de datos.',
        command: 'mdsched.exe',
        shell: 'cmd'
      },
      {
        id: 'ac_d3',
        title: 'Auditar los registros de errores en el Visor de Eventos',
        description: 'Abre la consola de administración de eventos para ver qué error crítico exacto provoca los cuelgues.',
        command: 'eventvwr.msc',
        shell: 'cmd'
      }
    ],
    experto: [
      {
        id: 'ac_e1',
        title: 'Análisis de volcados de memoria por BSOD con WinDbg',
        description: 'Abre el archivo `C:\\Windows\\Minidump\\*.dmp` con WinDbg Preview de Microsoft y ejecuta el comando `!analyze -v` para identificar el driver o módulo exacto que causa el Kernel Panic / Crash.',
        command: 'windbgx.exe -z C:\\Windows\\MEMORY.DMP',
        shell: 'cmd'
      },
      {
        id: 'ac_e2',
        title: 'Reparación in-place del sistema operativo conservando archivos',
        description: 'Monta una ISO oficial de Windows descargada desde Microsoft y ejecuta `setup.exe` seleccionando "Conservar archivos personales y aplicaciones".'
      }
    ],
    medidasPreventivas: [
      'Contar con un sistema de alimentación ininterrumpida (UPS / No-Break) para proteger el equipo contra cortes de energía.',
      'No forzar el apagado manteniendo presionado el botón salvo emergencias.',
      'Realizar mantenimientos preventivos mensuales con `sfc /scannow`.'
    ]
  },

  fallaHardware: {
    id: 'fallaHardware',
    titulo: 'Falla Física de Hardware / Sobrecalentamiento / Fuente de Poder',
    subtitulo: 'Problema físico en componentes electrónicos, disipación térmica o fuente de poder',
    categoria: 'Hardware',
    severidad: 'Alto',
    icono: 'HardDrive',
    descripcion: 'El comportamiento anómalo no es de software ni virus, sino un fallo físico en los componentes de hardware (pasta térmica seca, ventilador trabado, fuente de poder inestable, condensadores hinchados o falla en módulo RAM).',
    sintomasClave: [
      'La computadora se apaga de golpe como si se desconectara el cable de electricidad',
      'La placa madre emite pitidos acústicos (Beep codes) al presionar el botón de encendido',
      'Ruidos mecánicos extraños (clic-clic metálico) provenientes del disco duro mecánico',
      'Artefactos visuales (líneas de colores, cuadrados distorsionados) en la pantalla'
    ],
    vectorInfeccion: 'Degradación natural de componentes, acumulación excesiva de polvo, sobretensión eléctrica o temperaturas superiores a 90°C.',
    facil: [
      {
        id: 'h_f1',
        title: 'Limpieza de polvo en salidas de aire y ventiladores',
        description: 'Usa una lata de aire comprimido para limpiar las rejillas de ventilación de la computadora o laptop (asegúrate de que esté apagada y desconectada).'
      },
      {
        id: 'h_f2',
        title: 'Verificar que el equipo esté sobre una superficie plana y rígida',
        description: 'Nunca uses una laptop sobre la cama, cobijas o tus piernas; esto bloquea la succión de aire y causa apagados por protección térmica en minutos.'
      },
      {
        id: 'h_f3',
        title: 'Probar en otra toma de corriente eléctrica directa',
        description: 'Conecta el cargador o la torre directamente a la pared, sin pasar por regletas sobrecargadas o adaptadores flojos.'
      }
    ],
    intermedio: [
      {
        id: 'h_i1',
        title: 'Monitorear temperaturas de CPU y GPU con HWMonitor',
        description: 'Descarga HWMonitor o Core Temp. Si la temperatura en reposo supera los 60°C o bajo uso supera los 95°C, el sistema requiere cambio de pasta térmica.'
      },
      {
        id: 'h_i2',
        title: 'Prueba de descarte de módulos de memoria RAM',
        description: 'Si tienes 2 módulos de memoria RAM, retira uno y prueba encender el equipo con un solo módulo en diferentes ranuras (slots) para aislar el módulo dañado.'
      }
    ],
    dificil: [
      {
        id: 'h_d1',
        title: 'Prueba de estrés de componentes para provocar el fallo',
        description: 'Usa herramientas como FurMark (GPU) y Prime95 (CPU) para probar estabilidad térmica y descartar fuente de poder defectuosa.'
      },
      {
        id: 'h_d2',
        title: 'Revisión visual de condensadores en tarjeta madre y fuente',
        description: 'Abre el gabinete e inspecciona condensadores electrolíticos en busca de tapas abombadas o fugas de electrolito.'
      }
    ],
    experto: [
      {
        id: 'h_e1',
        title: 'Medición de rieles de voltaje con multímetro digital',
        description: 'Mide las líneas de +12V (amarillo), +5V (rojo) y +3.3V (naranja) del conector ATX de 24 pines de la fuente bajo carga; una caída de más del 5% indica fallo en la etapa de regulación.'
      },
      {
        id: 'h_e2',
        title: 'Lectura de códigos POST con tarjeta de diagnóstico PCIe / LPC',
        description: 'Conecta una tarjeta POST para leer el código hexadecimal de depuración en la secuencia de inicialización del BIOS (ej: código 55 = memoria no detectada).'
      }
    ],
    medidasPreventivas: [
      'Cambiar la pasta térmica del procesador y GPU cada 18-24 meses.',
      'Utilizar reguladores de voltaje o UPS para filtrar picos de tensión de la red eléctrica.',
      'Mantener el interior del equipo libre de polvo y pelos de mascotas.'
    ]
  }
};
