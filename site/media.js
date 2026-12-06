/* Add local MP4/WebM paths or hosted video URLs when the clips are ready.
   Video controls appear only when a source is provided. No autoplay or audio is
   started automatically. Posters remain visible until then.
   Optional `captions` is the URL of an English WebVTT file. */
window.PHYSQUANT_MEDIA = {
  overview: { src: '', type: 'video/mp4', poster: 'assets/teaser.webp', label: 'PhysQuant project overview', captions: '' },
  understanding: { src: '', type: 'video/mp4', poster: 'assets/measurement.webp', label: 'Spatial Understanding rollout', captions: '' },
  control: { src: '', type: 'video/mp4', poster: 'assets/st_illustration.webp', label: 'Spatial Control rollout', captions: '' },
  planning: { src: '', type: 'video/mp4', poster: 'assets/cp_illustration.webp', label: 'Long-Horizon Planning rollout', captions: '' },
  geometry: { src: '', type: 'video/mp4', poster: 'assets/cp1_pointcloud.webp', label: 'Point-cloud and scene-graph demonstration', captions: '' }
};
