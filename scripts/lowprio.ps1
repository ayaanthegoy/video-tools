Add-Type -TypeDefinition @"
using System; using System.Runtime.InteropServices;
public static class PS { [DllImport("ntdll.dll")] public static extern int NtSuspendProcess(IntPtr h);
                         [DllImport("ntdll.dll")] public static extern int NtResumeProcess(IntPtr h); }
"@
$names = 'ffmpeg','ffprobe','blender','python'
$work = 20*60; $rest = 3*60
$cycleStart = Get-Date
$log = 'C:\Users\ayaan\tools\cooling.log'
while ($true) {
  Get-Process $names -ErrorAction SilentlyContinue | ForEach-Object {
    try { if ($_.PriorityClass -ne 'Idle') { $_.PriorityClass = 'Idle' } } catch {}
    try { if ($_.ProcessorAffinity -ne 1) { $_.ProcessorAffinity = 1 } } catch {}
  }
  if (((Get-Date) - $cycleStart).TotalSeconds -ge $work) {
    "$(Get-Date -Format HH:mm:ss) cooling break start" | Add-Content $log
    $paused = @(Get-Process $names -ErrorAction SilentlyContinue)
    foreach ($p in $paused) { try { [void][PS]::NtSuspendProcess($p.Handle) } catch {} }
    $end = (Get-Date).AddSeconds($rest)
    while ((Get-Date) -lt $end) {
      # anything new that starts during the break is paused too
      Get-Process $names -ErrorAction SilentlyContinue | Where-Object { $paused.Id -notcontains $_.Id } | ForEach-Object {
        try { [void][PS]::NtSuspendProcess($_.Handle); $paused += $_ } catch {} }
      Start-Sleep -Seconds 5
    }
    foreach ($p in $paused) { try { [void][PS]::NtResumeProcess($p.Handle) } catch {} }
    "$(Get-Date -Format HH:mm:ss) cooling break end ($($paused.Count) processes resumed)" | Add-Content $log
    $cycleStart = Get-Date
  }
  Start-Sleep -Seconds 5
}
