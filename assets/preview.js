const captions = `WEBVTT

00:00:00.180 --> 00:00:00.900
[Soft synthesizer music]

00:00:00.900 --> 00:00:05.800
Beyond the skyline, there are
whole worlds to explore.

00:00:06.150 --> 00:00:10.000
Find the routes between them.

00:00:10.800 --> 00:00:15.100
Meet the people who call them home.

00:00:16.700 --> 00:00:18.550
[Funk music kicks in]
And take them places!

00:00:20.650 --> 00:00:23.050
In Meter Running, you’re Kit,

00:00:23.080 --> 00:00:26.950
a pilot with a secondhand cab
and a galaxy full of fares.

00:00:27.600 --> 00:00:28.650
Pick up riders.

00:00:29.020 --> 00:00:30.550
Thread city traffic.

00:00:30.850 --> 00:00:32.850
Take the next gate out.

00:00:34.350 --> 00:00:37.400
Put your fares back into the cab,

00:00:37.570 --> 00:00:39.950
and see how far one taxi can take you.

00:00:45.750 --> 00:00:47.250
Meter Running.
`;

if (location.protocol === 'file:') {
  const track = document.querySelector('.trailer-video track');
  track.src = URL.createObjectURL(new Blob([captions], { type: 'text/vtt' }));
} else if (['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) {
  // Prefer an adjacent ZIP when previewing through a local web server.
  const link = document.getElementById('windows-build');
  const zip = new URL(link.href).pathname.split('/').pop();
  fetch(zip, { method: 'HEAD' }).then(response => {
    if (!response.ok || response.headers.get('Content-Length') !== link.dataset.bytes) return;
    link.href = zip;
    link.download = zip;
  }).catch(() => { /* Keep the GitHub link when the local server is offline. */ });
}
