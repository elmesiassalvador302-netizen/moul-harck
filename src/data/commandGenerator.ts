export type ShellEnvironment = 'cmd_user' | 'ps_user' | 'cmd_admin' | 'ps_admin';

export interface CommandItem {
  name: string;
  command: string;
  description: string;
  warning?: string;
}

export function getCuratedCommandsForThreat(threatId: string, difficulty: string, shell: ShellEnvironment): CommandItem[] {
  const isPs = shell.startsWith('ps');
  const isAdmin = shell.endsWith('admin');
  
  // Base sets of commands depending on shell type and admin level
  const baseCmds = isPs ? [
    { name: 'Listar Procesos', command: 'Get-Process | Sort-Object CPU -Descending | Select-Object -First 10', description: 'Muestra los 10 procesos que mas CPU consumen.' },
    { name: 'Conexiones de Red', command: 'Get-NetTCPConnection | Where-Object State -eq "Established"', description: 'Muestra todas las conexiones TCP establecidas.' },
    { name: 'Historial DNS', command: 'Get-DnsClientCache', description: 'Muestra el historial de resoluciones DNS.' },
    { name: 'Eventos de Seguridad', command: 'Get-EventLog -LogName Security -Newest 20', description: 'Muestra los ultimos 20 eventos de seguridad.' },
    { name: 'Servicios en Ejecucion', command: 'Get-Service | Where-Object Status -eq "Running"', description: 'Lista los servicios activos.' },
    { name: 'Archivos Modificados', command: 'Get-ChildItem -Path C:\\ -Recurse | Where-Object { $_.LastWriteTime -gt (Get-Date).AddDays(-1) }', description: 'Busca archivos modificados en las ultimas 24 horas.' },
    { name: 'Tareas Programadas', command: 'Get-ScheduledTask | Where-Object State -eq "Ready"', description: 'Muestra tareas programadas activas.' },
    { name: 'Usuarios Locales', command: 'Get-LocalUser', description: 'Lista los usuarios del sistema.' },
    { name: 'Programas de Inicio', command: 'Get-CimInstance Win32_StartupCommand', description: 'Lista programas que inician con el sistema.' },
    { name: 'Estado del Firewall', command: 'Get-NetFirewallProfile', description: 'Muestra el estado de los perfiles de firewall.' }
  ] : [
    { name: 'Listar Procesos', command: 'tasklist /v', description: 'Muestra todos los procesos en ejecucion con detalle.' },
    { name: 'Conexiones de Red', command: 'netstat -ano', description: 'Muestra todas las conexiones de red y puertos de escucha.' },
    { name: 'Historial DNS', command: 'ipconfig /displaydns', description: 'Muestra el cache de resolucion DNS local.' },
    { name: 'Informacion del Sistema', command: 'systeminfo', description: 'Muestra informacion detallada del sistema y parches.' },
    { name: 'Servicios de Red', command: 'net start', description: 'Lista los servicios de red en ejecucion.' },
    { name: 'Usuarios Activos', command: 'query user', description: 'Muestra las sesiones de usuario activas.' },
    { name: 'Tabla de Enrutamiento', command: 'route print', description: 'Muestra la tabla de enrutamiento de red local.' },
    { name: 'Ping Continuo', command: 'ping 8.8.8.8 -t', description: 'Prueba la conectividad a internet.' },
    { name: 'Archivos Ocultos', command: 'dir /a:h', description: 'Muestra archivos ocultos en el directorio actual.' },
    { name: 'Traza de Red', command: 'tracert google.com', description: 'Rastrea la ruta a un dominio.' }
  ];

  const adminCmds = isPs ? [
    { name: 'Analisis Defender', command: 'Start-MpScan -ScanType QuickScan', description: 'Inicia un analisis rapido de Windows Defender.' },
    { name: 'Matar Proceso Sospechoso', command: 'Stop-Process -Name "malware" -Force', description: 'Fuerza el cierre de un proceso por nombre.', warning: 'Puede causar inestabilidad si se cierra un proceso critico.' },
    { name: 'Reparar Imagen', command: 'Repair-WindowsImage -Online -RestoreHealth', description: 'Repara la imagen de Windows con DISM.' },
    { name: 'Auditoria de Sistema', command: 'sfc /scannow', description: 'Verifica y repara archivos del sistema.' },
    { name: 'Bloquear IP en Firewall', command: 'New-NetFirewallRule -DisplayName "Bloqueo" -Direction Inbound -Action Block -RemoteAddress "1.2.3.4"', description: 'Bloquea una IP especifica en el firewall.' },
    { name: 'Deshabilitar Servicio', command: 'Set-Service -Name "Spooler" -StartupType Disabled', description: 'Deshabilita un servicio de Windows.' },
    { name: 'Exportar Registro', command: 'Export-Clixml -Path C:\\reg.xml', description: 'Exporta datos estructurados.' },
    { name: 'Modificar Hosts', command: 'Add-Content -Path "C:\\Windows\\System32\\drivers\\etc\\hosts" -Value "127.0.0.1 malicious.com"', description: 'Bloquea un dominio malicioso a nivel local.' },
    { name: 'Forzar Actualizacion', command: 'Update-MpSignature', description: 'Actualiza firmas de Windows Defender.' },
    { name: 'Volcado de Memoria', command: 'Out-File -FilePath C:\\dump.txt -InputObject (Get-Process)', description: 'Exporta estado de procesos a un archivo.' }
  ] : [
    { name: 'Auditoria de Sistema', command: 'sfc /scannow', description: 'Escanea y repara archivos criticos de Windows.', warning: 'Requiere reiniciar si hay reparaciones pendientes.' },
    { name: 'Reparacion DISM', command: 'DISM /Online /Cleanup-Image /RestoreHealth', description: 'Repara la imagen del sistema desde Windows Update.' },
    { name: 'Matar Proceso por PID', command: 'taskkill /F /PID 1234', description: 'Fuerza el cierre de un proceso por su ID.' },
    { name: 'Limpiar DNS', command: 'ipconfig /flushdns', description: 'Limpia el cache de resolucion de DNS.' },
    { name: 'Permisos de Carpeta', command: 'icacls "C:\\Carpeta" /reset /T', description: 'Restaura permisos predeterminados de una carpeta.' },
    { name: 'Habilitar Administrador', command: 'net user administrador /active:yes', description: 'Activa la cuenta oculta de Administrador.' },
    { name: 'Desactivar Firewall', command: 'netsh advfirewall set allprofiles state off', description: 'Desactiva temporalmente el firewall.', warning: 'Deja el sistema expuesto.' },
    { name: 'Apagar Sistema', command: 'shutdown /s /f /t 0', description: 'Fuerza el apagado inmediato del sistema.' },
    { name: 'Verificar Disco', command: 'chkdsk C: /f /r /x', description: 'Comprueba y repara errores en el disco duro.', warning: 'Requiere reiniciar y puede tardar varias horas.' },
    { name: 'Políticas de Grupo', command: 'gpupdate /force', description: 'Fuerza la actualizacion de politicas locales.' }
  ];

  return isAdmin ? adminCmds : baseCmds;
}
